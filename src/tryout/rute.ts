// Rute dan layar tryout. Tamu memakai cookie perangkat; wali yang masuk menyimpan hasil per anak di database. Tanpa JavaScript pun jalan; skrip hanya menghitung mundur.
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { bolehBaca } from "../akun/repo";
import { appPage, icon } from "../app/layout";
import { esc } from "../util";
import { atur, bolehPaket, rupiah, sampai } from "../bayar/inti";
import { ambilTamu, kirimTamu, mulaiTamu, riwayatTamu, simpanTamu } from "./tamu";
import { DURASI, KELONGGARAN, PAKET, ambil, bacaJawab, benar, butirUntuk, kirim, mulai, namaPaket, nilai, riwayat, simpanJawab, terisi, type Butir, type Jawab, type Percobaan } from "./inti";

type C = Context<{ Bindings: Env }>;
export const WAKTU_JS = 'const e=document.getElementById("sisa");if(e){const t=Date.now()+Number(e.dataset.ms);const f=()=>{const s=Math.max(0,Math.round((t-Date.now())/1000));e.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");if(!s){clearInterval(i);const k=document.getElementById("habis");if(k)k.hidden=false}};const i=setInterval(f,1000);f()}';

const CSS = `<style>.soal svg{max-width:100%;height:auto}.soal figure{margin:12px 0}.soal table{border-collapse:collapse;max-width:100%}.soal td,.soal th{border:1px solid var(--rule);padding:4px 8px}.soal{overflow-wrap:anywhere}.waktu{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;gap:12px;align-items:center}.waktu b{font-size:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.soal details{padding-bottom:1px}.soal details .nomor{padding:0 14px 14px}main .soal .nomor .btn{width:48px;min-height:48px;padding:0}.nomor{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}main .nomor{padding:0}.nomor a{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--surface);box-shadow:var(--sh);text-decoration:none;font-weight:800}.nomor a.isi{background:var(--pri);color:var(--pri-ink)}</style>`;
const layar = (title: string, body: string, nav = true) => appPage({ title, active: "tryout", nav, body: CSS + body });
const teks = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const tgl = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(t));
const info = (judul: string, isi: string, tautan: string, label: string) => layar("Tryout", `<h1>Tryout</h1><section class="card"><p class="status mut">${icon("info")} ${judul}</p><p>${isi}</p><a class="btn pri block" href="${tautan}">${label}</a></section>`);
const L = "ABCDE";

// stim dan gambar adalah HTML buatan sendiri dari seed, bukan masukan pengguna.
const soalHtml = (b: Butir) => `${b.stimulus ? `<blockquote class="stim">${b.stimulus}</blockquote>` : ""}${b.gambar ?? ""}<p>${teks(b.pertanyaan)}</p>`;
function isian(b: Butir, j: Jawab | undefined): string {
  const opsi = (tipe: string, nama: string, nilaiOpsi: string, cek: boolean, k: string, isi: string) => `<label class="opt"><input type="${tipe}" name="${nama}" value="${nilaiOpsi}"${cek ? " checked" : ""}><span class="k" aria-hidden="true">${k}</span><span>${isi}</span></label>`;
  if (b.tipe === "PGK_KATEGORI") return b.pilihan.map((p, i) => `<fieldset class="opts"><legend>${teks(p)}</legend>${b.label!.map((l, v) => opsi("radio", `k${i}`, String(v), Array.isArray(j) && j[i] === v, l[0], esc(l))).join("")}</fieldset>`).join("");
  const ganda = b.tipe === "PGK_MCMA";
  return `<fieldset class="opts"><legend>${ganda ? "Pilih semua jawaban yang benar" : "Pilih satu jawaban"}</legend>${b.pilihan.map((p, i) => opsi(ganda ? "checkbox" : "radio", ganda ? `p${i}` : "pilih", String(i), ganda ? Array.isArray(j) && j.includes(i) : j === i, L[i], teks(p))).join("")}</fieldset>`;
}
const teksJawab = (b: Butir, j: Jawab | undefined) => {
  if (!terisi(b, j)) return "Belum dijawab";
  if (b.tipe === "PGK_KATEGORI") return (j as number[]).map((v, i) => `${i + 1}. ${b.label![v]}`).join(", ");
  return ([] as number[]).concat(j as Jawab).map((i) => L[i]).join(", ");
};

export function pasangTryout(app: Hono<{ Bindings: Env }>) {
  // Semua rute tryout: wali masuk, anak dipakai dan miliknya.
  async function siapa(c: C) {
    if (!c.env.DB) return { gagal: info("Belum aktif", "Tryout perlu akun, dan akun belum aktif di versi ini.", "/app/peta", "Buka peta petualangan") };
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB, token, Date.now());
    if (!user || !token) return { db: c.env.DB, anak: "", uid: "", csrf: "tamu", tamu: true };
    const anak = (getCookie(c, "anak") ?? "").split(".")[0];
    if (!(await bolehBaca(c.env.DB, user.id, anak))) return { gagal: info("Pilih profil anak", "Buat atau pilih dulu profil anak yang akan mengerjakan.", "/app/profil", "Buka Profil") };
    return { db: c.env.DB, anak, uid: user.id, csrf: await csrfDari(token), tamu: false };
  }
  type Siap = { db: D1Database; anak: string; uid: string; csrf: string; tamu: boolean };
  const sah = (c: C, csrf: string, f: Record<string, unknown>) => { const o = c.req.header("origin"); return (!o || o === new URL(c.req.url).origin) && f.csrf === csrf; };
  // Percobaan milik anak ini; bila waktunya habis, langsung dinilai.
  async function percobaan(c: C, s: Siap, id: string): Promise<Percobaan | undefined> {
    if (s.tamu) return ambilTamu(c, id);
    const p = await ambil(s.db, id, s.anak);
    if (!p || !PAKET.has(p.paket)) return undefined;
    if (p.selesai === null && Date.now() > p.tenggat + KELONGGARAN) { await kirim(s.db, p, Date.now()); return ambil(s.db, id, s.anak); }
    return p;
  }

  app.get("/app/tryout", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const r = s.tamu ? await riwayatTamu(c) : await riwayat(s.db, s.anak), now = Date.now();
    const jumlah = new Map<string, number>();
    for (const k of PAKET.keys()) jumlah.set(k, (await butirUntuk(s.db, k, now)).length);
    const a = await atur(s.db), akses = !a.aktif || (await sampai(s.db, s.uid)) > now;
    const kartu = [...PAKET.keys()].map((k) => {
      const jalan = r.find((p) => p.paket === k && p.selesai === null && p.tenggat > now);
      return `<li><div><b>${esc(namaPaket(k))}</b><br><span class="muted small">${jumlah.get(k)} soal · ${DURASI / 60000} menit</span></div>${jalan ? `<a class="btn pri" href="/app/tryout/sesi/${jalan.id}/1">Lanjutkan</a>` : !akses && !a.bebas.includes(k) ? `<a class="btn" href="/app/paket" aria-label="Buka akses ${esc(namaPaket(k))}">${icon("kunci")} Buka</a>` : `<a class="btn pri" href="/app/tryout/${k}" aria-label="Pilih ${esc(namaPaket(k))}">Pilih</a>`}</li>`;
    }).join("");
    const lalu = r.filter((p) => p.selesai !== null || p.tenggat <= now);
    return c.html(layar("Tryout", `<h1>Tryout</h1><p class="callout">Soal latihan, bukan TKA resmi.${s.tamu ? ` Kamu bisa langsung mengerjakan tanpa daftar. <a href="/masuk">Masuk</a> kalau ingin hasilnya tersimpan di akun.` : ""}</p><section class="card"><ul class="sw">${kartu}</ul></section>${lalu.length ? `<section class="card"><h2>Riwayat</h2><ul class="sw">${lalu.map((p) => `<li><div><b>${esc(namaPaket(p.paket))}</b><br><span class="muted small">${tgl(p.mulai)}${p.skor === null ? "" : ` · skor latihan ${p.skor}`}</span></div><a class="btn" href="/app/tryout/sesi/${p.id}/hasil">Lihat</a></li>`).join("")}</ul></section>` : ""}`));
  });

  // Halaman sebelum mulai: tujuan tautan dari halaman depan. Waktu baru berjalan setelah tombol ditekan.
  app.get("/app/tryout/:paket", async (c) => {
    const paket = c.req.param("paket"); if (!PAKET.has(paket)) return c.redirect("/app/tryout", 302);
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    if (!(await bolehPaket(s.db, s.uid, paket, Date.now()))) return c.redirect("/app/paket", 302);
    const jalan = (s.tamu ? await riwayatTamu(c) : await riwayat(s.db, s.anak)).find((p) => p.paket === paket && p.selesai === null && p.tenggat > Date.now());
    const n = (await butirUntuk(s.db, paket, Date.now())).length;
    return c.html(layar(namaPaket(paket), `<h1>Tryout ${esc(namaPaket(paket))}</h1><section class="card"><ul><li><b>${n} soal</b> dalam <b>${DURASI / 60000} menit</b> (acuan latihan).</li><li>Jawaban tersimpan setiap kamu pindah soal.</li><li>Waktu tetap berjalan walau halaman ditutup.</li><li>Nilai dan pembahasan muncul setelah dikirim.</li></ul>${s.tamu ? `<p class="small muted">Tanpa daftar, hasil hanya ada di perangkat ini.</p>` : ""}${jalan ? `<a class="btn pri block" href="/app/tryout/sesi/${jalan.id}/1">Lanjutkan</a>` : `<form method="post" action="/app/tryout/${paket}/mulai"><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn pri block" type="submit">Mulai sekarang</button></form>`}<a class="btn block" href="/app/tryout">Pilih paket lain</a></section>`));
  });
  app.post("/app/tryout/:paket/mulai", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    const paket = c.req.param("paket");
    if (!sah(c, s.csrf, await c.req.parseBody()) || !PAKET.has(paket)) return c.text("Ditolak", 403);
    if (!(await bolehPaket(s.db, s.uid, paket, Date.now()))) return c.redirect("/app/paket", 302);
    if (s.tamu) return c.redirect(`/app/tryout/sesi/${await mulaiTamu(c, paket)}/1`, 302);
    // Percobaan lama yang waktunya habis dinilai dulu supaya bisa mulai baru.
    for (const p of await riwayat(s.db, s.anak)) if (p.selesai === null && p.paket === paket) await percobaan(c, s, p.id);
    return c.redirect(`/app/tryout/sesi/${await mulai(s.db, s.anak, paket, Date.now())}/1`, 302);
  });

  // Penjelasan Pro. Anak dan tamu diarahkan ke pendamping; tidak ada pembayaran di halaman ini.
  app.get("/app/paket", async (c) => {
    const db = c.env.DB, a = db ? await atur(db) : null, user = db ? await bacaSesi(db, getCookie(c, "sesi"), Date.now()) : null;
    const tampil = (isi: string) => c.html(layar("Akses Pro", `<h1>Akses Pro</h1><section class="card">${isi}</section><a class="btn block" href="/app/tryout">Ke daftar tryout</a>`));
    if (!db || !a?.aktif) return tampil(`<p class="status mut">${icon("info")} Belum dijual</p><p>Pro adalah akses berbayar. Saat ini belum dijual, jadi semua misi yang sudah terbuka dan semua paket tryout bisa dipakai tanpa membayar.</p>`);
    const isi = `<p>Pro membuka semua paket tryout selama ${a.hari} hari: <b>${rupiah(a.harga)}</b>.</p>`;
    if (!user) return tampil(`${isi}<h2>Minta bantuan orang tua atau guru</h2><p>Akses Pro diurus orang tua atau guru lewat akunnya. Anak tidak perlu membayar apa pun di sini.</p><a class="btn pri block" href="/masuk?ke=paket">Masuk sebagai orang tua atau guru</a>`);
    const s2 = await sampai(db, user.id);
    return tampil(s2 > Date.now() ? `<p class="status ok">${icon("cek")} Aktif sampai ${tgl(s2)}</p>` : `${isi}<p class="callout">Bagian ini untuk orang tua atau guru.</p><h2>Cara bayar</h2><p>${teks(a.cara)}</p><p class="small muted">Setelah membayar, akses diaktifkan oleh admin, tidak otomatis.</p>`);
  });

  app.get("/app/tryout/sesi/:id/hasil", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai === null) return c.redirect(`/app/tryout/sesi/${p.id}/selesai`, 302);
    const butir = await butirUntuk(s.db, p.paket, p.mulai), j = JSON.parse(p.jawaban) as Record<string, Jawab>, h = nilai(butir, j);
    const ulang = h.elemen.filter((e) => e.benar / e.total < 0.6);
    return c.html(layar("Hasil tryout", `<h1>Hasil ${esc(namaPaket(p.paket))}</h1>
<section class="card"><h2>Skor latihan</h2><div class="skor"><b>${p.skor}</b><span>dari 100</span></div><p class="small muted">${p.benar} dari ${butir.length} soal benar. Ini skor latihan, bukan skor TKA resmi.</p></section>
<section class="card"><h2>Nilai per materi</h2><ul class="sw">${h.elemen.map((e) => `<li><div>${esc(e.elemen)}</div><b>${e.benar} dari ${e.total}</b></li>`).join("")}</ul></section>
<section class="card"><h2>${ulang.length ? "Perlu dipelajari lagi" : "Sudah bagus"}</h2><p>${ulang.length ? esc(ulang.map((e) => e.elemen).join(", ")) : "Semua materi bernilai 60% ke atas."}</p><p class="small muted">Materi dengan nilai di bawah 60% muncul di sini.</p></section>
<section class="card"><h2>Pembahasan</h2>${butir.map((b, i) => { const jw = j[`n${b.nomor}`]; return `<details><summary>${i + 1}. ${benar(b, jw) ? "Benar" : "Belum tepat"}</summary><div class="soal">${soalHtml(b)}<p><b>Jawabanmu:</b> ${esc(teksJawab(b, jw))}<br><b>Kunci:</b> ${esc(teksJawab(b, b.kunci))}</p>${b.tipe === "PGK_KATEGORI" ? "" : `<ol type="A">${b.pilihan.map((o) => `<li>${teks(o)}</li>`).join("")}</ol>`}<p>${teks(b.pembahasan)}</p>${s.tamu ? "" : `<a class="btn" href="/app/lapor?butir=${b.id}">Laporkan soal ini</a>`}</div></details>`; }).join("")}</section>
${s.tamu ? `<section class="card soft"><h2>Simpan hasil berikutnya</h2><p>Hasil ini hanya ada di perangkat ini. Dengan akun orang tua, hasil berikutnya tersimpan, bisa dicetak, dan dapat sertifikat.</p><a class="btn block" href="/masuk">Masuk</a></section>` : `<div class="row"><a class="btn" href="/app/sertifikat/${p.id}">Sertifikat</a><a class="btn" href="/app/cetak/${p.id}">Cetak PDF</a></div>`}<a class="btn pri block" href="/app/tryout">Kembali ke daftar tryout</a>`));
  });

  app.get("/app/tryout/sesi/:id/selesai", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai !== null) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const j = JSON.parse(p.jawaban) as Record<string, Jawab>, butir = await butirUntuk(s.db, p.paket, p.mulai);
    const kosong = butir.filter((b) => !terisi(b, j[`n${b.nomor}`])).length;
    return c.html(layar("Kirim tryout", `<h1>Kirim jawaban?</h1><section class="card"><p>${kosong ? `Masih ada <b>${kosong} soal</b> belum lengkap.` : "Semua soal sudah diisi."} Setelah dikirim, jawaban tidak bisa diubah.</p><form method="post" action="/app/tryout/sesi/${p.id}/kirim"><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn pri block" type="submit">Ya, kirim</button></form><a class="btn block" href="/app/tryout/sesi/${p.id}/1">Periksa lagi</a></section>`));
  });
  app.post("/app/tryout/sesi/:id/kirim", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    if (!sah(c, s.csrf, await c.req.parseBody())) return c.text("Ditolak", 403);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai === null) { if (s.tamu) kirimTamu(c, p); else await kirim(s.db, p, Date.now()); }
    return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
  });

  app.get("/app/tryout/sesi/:id/:n", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai !== null) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const butir = await butirUntuk(s.db, p.paket, p.mulai), i = butir.findIndex((x) => String(x.nomor) === c.req.param("n")), b = butir[i];
    if (!b) return butir[0] ? c.redirect(`/app/tryout/sesi/${p.id}/${butir[0].nomor}`, 302) : c.redirect("/app/tryout", 302);
    const j = JSON.parse(p.jawaban) as Record<string, Jawab>, sisa = Math.max(0, p.tenggat - Date.now());
    const tombol = (ke: string, label: string, kelas = "btn") => `<button class="${kelas}" type="submit" name="ke" value="${ke}">${label}</button>`;
    return c.html(layar(`Soal ${i + 1}`, `<p class="callout waktu"><span>${esc(namaPaket(p.paket))}<span class="sr">, sisa waktu</span></span><b id="sisa" data-ms="${sisa}">${Math.ceil(sisa / 60000)} menit</b></p><h1>Soal ${i + 1} dari ${butir.length}</h1><p class="callout" id="habis" role="alert" hidden>Waktu habis. <a href="/app/tryout/sesi/${p.id}/hasil">Lihat hasil</a></p>
<form method="post" action="/app/tryout/sesi/${p.id}/${b.nomor}" class="card soal"><input type="hidden" name="csrf" value="${s.csrf}">${soalHtml(b)}${isian(b, j[`n${b.nomor}`])}<div class="row">${i > 0 ? tombol(String(butir[i - 1].nomor), "Sebelumnya") : ""}${i < butir.length - 1 ? tombol(String(butir[i + 1].nomor), "Simpan dan lanjut", "btn pri") : tombol("selesai", "Simpan dan selesai", "btn pri")}</div>
<details><summary>Daftar soal: ${butir.filter((x) => terisi(x, j[`n${x.nomor}`])).length} dari ${butir.length} terisi</summary><p class="small muted">Menekan nomor juga menyimpan jawaban. Yang berwarna sudah diisi.</p><ul class="nomor">${butir.map((x, urut) => `<li><button class="btn${terisi(x, j[`n${x.nomor}`]) ? " pri" : ""}" type="submit" name="ke" value="${x.nomor}" aria-label="Soal ${urut + 1}${terisi(x, j[`n${x.nomor}`]) ? ", sudah diisi" : ""}">${urut + 1}</button></li>`).join("")}</ul></details><div class="row">${tombol("keluar", "Simpan dan keluar")}${i < butir.length - 1 ? tombol("selesai", "Selesai dan kirim") : ""}</div></form>${s.tamu ? "" : `<a class="btn block" href="/app/lapor?butir=${b.id}">Laporkan soal ini</a>`}<script src="/js/waktu.js" defer></script>`, false));
  });
  app.post("/app/tryout/sesi/:id/:n", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    const f = await c.req.parseBody(); if (!sah(c, s.csrf, f)) return c.text("Ditolak", 403);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    const b = (await butirUntuk(s.db, p.paket, p.mulai)).find((x) => String(x.nomor) === c.req.param("n"));
    if (p.selesai !== null || !b) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const jw = bacaJawab(b, f); if (jw !== null) { if (s.tamu) simpanTamu(c, p, b.nomor, jw); else await simpanJawab(s.db, p.id, b.nomor, jw, Date.now()); }
    const ke = String(f.ke ?? "");
    if (ke === "keluar") return c.redirect("/app/tryout", 302);
    return c.redirect(`/app/tryout/sesi/${p.id}/${/^\d{1,2}$/.test(ke) ? ke : "selesai"}`, 302);
  });
}

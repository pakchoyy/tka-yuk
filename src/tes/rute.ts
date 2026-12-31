// Tes di kelas. Sisi guru: /app/guru/tes. Sisi murid: /app/tes/KODE, tanpa akun.
import type { Context, Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import qrcode from "qrcode-generator";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { appPage, icon } from "../app/layout";
import { bolehPaket } from "../bayar/inti";
import { esc } from "../util";
import { DURASI, PAKET, TINGKAT, bacaJawab, butirUntuk, namaPaket, pembaca, tingkatPaket, type Jawab } from "../tryout/inti";
import { halamanSoal, isiHasil, layar as layarTryout } from "../tryout/rute";
import { KEMAMPUAN_CSS, kemampuan } from "../tryout/kemampuan";
import { tambahMateri, type PerMateri } from "../tryout/analisis";
import { MAKS_MURID, MAKS_TES, SIMPAN, aturBuka, bacaNama, buatTes, dijawab, hapusTes, kirimMurid, lepasMurid, muridDari, muridTes, pakaiNama, perMateri, rapikan, simpanMurid, tesGuru, tesKode, tesMilik, tutupYangHabis, type Murid, type Tes } from "./inti";

type C = Context<{ Bindings: Env }>;
const tgl = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }).format(new Date(t));
const CSS = `<style>${KEMAMPUAN_CSS}.tform{display:grid;gap:16px}main .tform>*{margin:0}.tform label.j{display:block;font-weight:800;margin-bottom:6px}.tform input[type=text],.tform select,.tform textarea{width:100%;min-height:50px;border-radius:14px;border:2px solid var(--rule);padding:10px 14px;font:inherit;font-size:16px;background:var(--surface);color:var(--fg)}.tform textarea{min-height:190px;line-height:1.6;resize:vertical}.tform small{display:block;margin-top:6px;font-size:14px;color:var(--mut)}.izin{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:16px;background:var(--pri-soft);font-size:15px;line-height:1.45}.izin input{flex:none;width:24px;height:24px;margin:0;accent-color:var(--pri)}
.tkod{text-align:center}.tkod b{display:block;font-size:clamp(34px,12vw,52px);line-height:1.15;letter-spacing:.12em;color:var(--pri);font-weight:900;user-select:all;-webkit-user-select:all}.taksi{display:grid;gap:10px;margin-top:14px}main .taksi>*{margin:0}.bwa{background:#1F8F52!important;color:#fff!important;box-shadow:0 4px 0 #14633A!important}.qr{max-width:320px;margin:0 auto 14px;padding:14px;border-radius:18px;background:#fff}.qr svg{display:block;width:100%;height:auto}
.tang{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}.tang div{display:flex;flex-direction:column-reverse;padding:14px 4px;border-radius:18px;background:var(--surface);box-shadow:var(--sh);text-align:center}.tang dt{font-size:13px;font-weight:700;color:var(--mut)}.tang dd{margin:0;font-size:26px;line-height:1.2;font-weight:900}
.tsis{display:grid;gap:10px}main .tsis>*{margin:0}.tsis summary{display:flex;align-items:center;gap:10px;min-height:60px;padding:10px 16px}.tsis summary b{flex:1;min-width:0;font-size:17px;line-height:1.3;overflow-wrap:anywhere}.tsis summary em{flex:none;font-style:normal;font-weight:800;font-size:14px;padding:5px 11px;border-radius:999px;background:#E3E6EC;color:#28303D}.tsis summary em.j{background:#FFE7A8;color:#3B2A05}.tsis summary em.s{background:#C5EBD3;color:#0C3B22}.tisi{display:grid;gap:12px;padding:2px 16px 16px}main .tisi>*{margin:0}main .tisi p{padding:0;color:inherit}.tisi form{margin:0}
.tdaf{list-style:none;display:grid;gap:12px}main .tdaf{padding:0;margin:0 0 18px}.tdaf a{display:flex;align-items:center;gap:12px;min-height:80px;padding:14px 16px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);text-decoration:none}.tdaf a:active{transform:scale(.98)}.tdaf span{flex:1;min-width:0}.tdaf b{display:block;font-size:18px;line-height:1.3;overflow-wrap:anywhere}.tdaf small{display:block;margin-top:2px;font-size:14.5px;color:var(--mut)}</style>`;
const lg = (title: string, body: string) => appPage({ title, active: "profil", body: CSS + body });
const lm = (title: string, body: string) => layarTryout(title, CSS + body, false);
const hid = (n: string, v: string) => `<input type="hidden" name="${n}" value="${esc(v)}">`;
const kembali = (ke: string, label: string) => `<a class="kbl" href="${ke}">${icon("kembali")}${label}</a>`;
const persen = (x: number) => `${Math.round(100 * x)}%`;

/** Laporan untuk orang tua, disusun dari nilai (tanpa AI). */
export function laporanMurid(t: Tes, m: Murid, h: ReturnType<typeof perMateri>, total: number, asal: string): string {
  return [`Hasil tes ${m.nama}`, `${t.judul} (${namaPaket(t.paket)})`, "", `Benar ${m.benar} dari ${total} soal, skor latihan ${m.skor}.`,
    ...(h.baik.length ? [`Sudah baik: ${h.baik.map((x) => x.judul).join(", ")}.`] : []), ...(h.ulang.length ? [`Perlu diulang: ${h.ulang.map((x) => x.judul).join(", ")}.`] : []),
    "", "Lanjut belajar di rumah, tanpa biaya:", asal, "", "Ini skor latihan, bukan skor TKA resmi."].join("\n");
}

export function pasangTes(app: Hono<{ Bindings: Env }>) {
  // ---- guru ----
  const siapa = async (c: C) => { const token = getCookie(c, "sesi"), user = c.env.DB ? await bacaSesi(c.env.DB, token, Date.now()) : null; return user && token ? { db: c.env.DB!, user, csrf: await csrfDari(token) } : null; };
  const asalSah = (c: C) => { const o = c.req.header("origin"); return !o || o === new URL(c.req.url).origin; };
  const tulis = async (c: C) => { const s = await siapa(c), f = await c.req.parseBody(); return s && asalSah(c) && f.csrf === s.csrf ? { ...s, f } : null; };
  const masuk = (c: C) => c.redirect("/masuk?ke=guru", 302), tiada = (c: C) => c.text("Tidak ditemukan", 404), tolak = (c: C) => c.text("Ditolak", 403);
  const formulir = (csrf: string, v: Record<string, unknown> = {}, salah = "") => { const isi = (k: string) => esc(typeof v[k] === "string" ? (v[k] as string).slice(0, 4000) : ""); return lg("Buat tes", `${kembali("/app/guru/tes", "Tes di kelas")}<h1>Buat tes</h1>${salah ? `<p class="callout" role="alert">${salah}</p>` : ""}
<form method="post" action="/app/guru/tes" class="card tform">${hid("csrf", csrf)}<div><label class="j" for="tj">Nama tes</label><input id="tj" type="text" name="judul" maxlength="40" required placeholder="Contoh: Tes awal kelas 6A" value="${isi("judul")}"></div>
<div><label class="j" for="tp">Paket soal</label><select id="tp" name="paket" required>${["matematika", "bahasa-indonesia"].map((m) => TINGKAT.map((t) => `<optgroup label="${m === "matematika" ? "Matematika" : "Bahasa Indonesia"}, ${t.nama}">${[...PAKET.keys()].filter((k) => k.startsWith(m) && tingkatPaket(k) === t).map((k) => `<option value="${k}"${(v.paket ?? "matematika-4") === k ? " selected" : ""}>${esc(namaPaket(k))}</option>`).join("")}</optgroup>`).join("")).join("")}</select><small>30 soal, ${DURASI / 60000} menit untuk tiap murid.</small></div>
<div><label class="j" for="tn">Nama panggilan murid</label><textarea id="tn" name="nama" required placeholder="Alya&#10;Bagas&#10;Citra">${isi("nama")}</textarea><small>Satu nama per baris, paling banyak ${MAKS_MURID} murid. Bisa ditempel dari daftar absen. Jangan menulis NISN atau nomor telepon.</small></div>
<label class="izin"><input type="checkbox" name="izin" value="1" required><span>Saya guru murid-murid ini, dan sekolah atau orang tua sudah mengizinkan nama panggilan serta hasil tesnya disimpan di TKA Yuk selama 90 hari.</span></label>
<button class="btn pri block" type="submit">Buat tes</button></form>`); };

  app.get("/app/guru/tes", async (c) => {
    const s = await siapa(c); if (!s) return masuk(c);
    const l = await tesGuru(s.db, s.user.id);
    return c.html(lg("Tes di kelas", `${kembali("/app/guru", "Kelas saya")}<h1>Tes di kelas</h1><p>Murid memilih namanya lalu langsung mengerjakan, tanpa akun. Nilainya masuk ke halaman ini.</p>
${l.length < MAKS_TES ? `<a class="btn pri block" href="/app/guru/tes/baru">Buat tes</a>` : `<p class="callout">Sudah ${MAKS_TES} tes. Hapus tes lama untuk membuat yang baru.</p>`}
${l.length ? `<h2>Tes saya</h2><ul class="tdaf">${l.map((t) => `<li><a href="/app/guru/tes/${t.id}"><span><b>${esc(t.judul)}</b><small>${esc(namaPaket(t.paket))} · ${t.sel} dari ${t.n} selesai${t.dibuka ? "" : " · ditutup"}</small></span>${icon("panah")}</a></li>`).join("")}</ul>` : `<section class="card"><h2>Caranya</h2><ol><li>Tulis nama panggilan murid dan pilih paket soal.</li><li>Kirim tautannya ke grup WhatsApp, atau tampilkan kode QR di kelas.</li><li>Lihat siapa yang sudah selesai, lalu kirim laporannya ke orang tua.</li></ol></section>`}`));
  });
  app.get("/app/guru/tes/baru", async (c) => { const s = await siapa(c); return s ? c.html(formulir(s.csrf)) : masuk(c); });
  app.post("/app/guru/tes", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const judul = String(s.f.judul ?? "").normalize("NFC").replace(/\s+/g, " ").trim(), paket = String(s.f.paket ?? ""), nama = bacaNama(String(s.f.nama ?? ""));
    const salah = !judul || judul.length > 40 || /[<>]/.test(judul) ? "Isi nama tes, paling panjang 40 huruf." : !PAKET.has(paket) ? "Pilih paket soal." : !nama ? `Periksa daftar namanya: satu nama per baris, paling banyak ${MAKS_MURID} murid, tiap nama paling panjang 26 huruf, tanpa NISN atau nomor telepon.` : s.f.izin !== "1" ? "Centang pernyataan izin dulu." : "";
    if (salah) return c.html(formulir(s.csrf, s.f, salah), 400);
    if (!(await bolehPaket(s.db, s.user.id, paket, Date.now()))) return c.redirect("/app/paket", 302);
    const id = await buatTes(s.db, s.user.id, judul, paket, nama!, Date.now());
    return c.redirect(id ? `/app/guru/tes/${id}` : "/app/guru/tes", 302);
  });
  app.get("/app/guru/tes/:id", async (c) => {
    const s = await siapa(c); if (!s) return masuk(c);
    const t = await tesMilik(s.db, c.req.param("id"), s.user.id); if (!t) return tiada(c);
    const l = await tutupYangHabis(s.db, t, await muridTes(s.db, t.id), Date.now()), baca = await pembaca(s.db), kelas: PerMateri = new Map();
    const sel = l.filter((m) => m.selesai !== null), jalan = l.filter((m) => m.mulai !== null && m.selesai === null).length;
    for (const m of sel) tambahMateri(baca, { paket: t.paket, mulai: m.mulai!, jawaban: m.jawaban }, kelas);
    const asal = new URL(c.req.url).origin, url = `${asal}/app/tes/${t.kode}`, q = qrcode(0, "M"); q.addData(url); q.make();
    const pesan = `${t.judul}\nAnak-anak, silakan kerjakan tes ${namaPaket(t.paket)} di TKA Yuk.\n1. Buka ${url}\n2. Pilih namamu\n3. Tekan Mulai mengerjakan\nTidak perlu daftar. Waktunya ${DURASI / 60000} menit sejak mulai.`;
    const aksi = (a: string, isi: string, label: string, kelasBtn = "btn block") => `<form method="post" action="/app/guru/tes/${t.id}/${a}">${hid("csrf", s.csrf)}${isi}<button class="${kelasBtn}" type="submit">${label}</button></form>`;
    const baris = l.map((m) => {
      const butir = m.mulai === null ? [] : baca(t.paket, m.mulai), selesai = m.selesai !== null, h = selesai ? perMateri(m, butir) : null, lap = h ? laporanMurid(t, m, h, butir.length, asal) : "";
      const st = selesai ? `<em class="s">Skor ${m.skor}</em>` : m.mulai !== null ? `<em class="j">${dijawab(m, butir)} dari ${butir.length}</em>` : "<em>Belum</em>";
      const daf = (x: Array<{ judul: string; b: number; t: number; p: number }>) => x.map((y) => `${esc(y.judul)} (${persen(y.p)})`).join(", ");
      return `<details><summary><b>${esc(m.nama)}</b>${st}</summary><div class="tisi">${h ? `<p>Benar ${m.benar} dari ${butir.length} soal.</p>${h.ulang.length ? `<p><b>Perlu diulang:</b> ${daf(h.ulang)}</p>` : ""}${h.baik.length ? `<p><b>Sudah baik:</b> ${daf(h.baik)}</p>` : ""}<a class="btn bwa block" href="https://wa.me/?text=${encodeURIComponent(lap)}" target="_blank" rel="noopener">${icon("wa")}Kirim laporan lewat WhatsApp</a><button class="btn block" type="button" data-salin="${esc(lap)}">${icon("salin")}Salin laporan</button><a class="btn block" href="/app/guru/tes/${t.id}/murid/${m.id}">Lihat jawabannya</a>`
        : m.mulai !== null ? `<p>Sedang mengerjakan. Tekan Muat ulang untuk melihat kemajuannya.</p>` : `<p>Belum membuka tes ini.</p>`}
${m.kunci ? aksi("hp", hid("murid", m.id), "Izinkan pindah HP") + `<p class="small muted">Pakai ini kalau HP murid berganti atau namanya terpilih teman. Jawaban dan sisa waktunya tetap.</p>` : ""}${m.mulai !== null ? `<details><summary>Ulang dari awal</summary><div class="tisi"><p>Jawaban dan nilai ${esc(m.nama)} di tes ini akan dihapus.</p>${aksi("ulang", hid("murid", m.id), "Ya, ulang dari awal")}</div></details>` : ""}</div></details>`;
    }).join("");
    return c.html(lg(t.judul, `${kembali("/app/guru/tes", "Tes di kelas")}<h1>${esc(t.judul)}</h1><p>${esc(namaPaket(t.paket))}, ${tingkatPaket(t.paket).nama}. ${t.dibuka ? "Tes sedang dibuka." : "<b>Tes sudah ditutup.</b>"}</p>
${t.dibuka ? `<section class="card"><div class="tkod"><small>Kode tes</small><b>${t.kode}</b></div><div class="taksi"><a class="btn bwa block" href="https://wa.me/?text=${encodeURIComponent(pesan)}" target="_blank" rel="noopener">${icon("wa")}Kirim lewat WhatsApp</a><button class="btn block" type="button" data-salin="${url}">${icon("tautan")}Salin tautan</button><details><summary>Tampilkan kode QR</summary><div class="tisi"><div class="qr" role="img" aria-label="Kode QR menuju tes ini">${q.createSvgTag({ scalable: true })}</div></div></details></div></section>` : ""}
<dl class="tang"><div><dt>belum mulai</dt><dd>${l.length - sel.length - jalan}</dd></div><div><dt>mengerjakan</dt><dd>${jalan}</dd></div><div><dt>selesai</dt><dd>${sel.length}</dd></div></dl>
<a class="btn block" href="/app/guru/tes/${t.id}">Muat ulang</a>
<h2>Murid</h2><p class="small muted">Tekan nama untuk melihat hasil dan mengirim laporan.</p><div class="tsis">${baris}</div>
${sel.length ? `<section class="card"><h2>Kemampuan sekelas</h2><p class="small muted">Rata-rata skor ${Math.round(sel.reduce((x, m) => x + m.skor!, 0) / sel.length)} dari ${sel.length} murid. Ini skor latihan, bukan skor TKA resmi.</p>${kemampuan(kelas).replace(/<div><h4>[^<]*<\/h4><p>Belum ada[^<]*<\/p><\/div>/, "")}</section>` : ""}
<h2>Atur tes</h2>${t.dibuka ? `<details><summary>Tutup tes</summary><div class="tisi"><p>Murid yang masih mengerjakan langsung dinilai, dan murid lain tidak bisa mulai. Setelah ditutup, murid bisa membaca pembahasan.</p>${aksi("tutup", "", "Ya, tutup tes")}</div></details>` : `<details><summary>Buka lagi tes</summary><div class="tisi"><p>Murid yang belum mulai bisa mengerjakan. Pembahasan disembunyikan lagi.</p>${aksi("buka", "", "Ya, buka lagi")}</div></details>`}
<details><summary>Hapus tes</summary><div class="tisi"><p>Nama murid, jawaban, dan nilainya di tes ini langsung dihapus permanen.</p>${aksi("hapus", "", "Ya, hapus tes")}</div></details>
<p class="small muted">Tes ini terhapus otomatis pada ${tgl(t.dibuat_pada + SIMPAN)}.</p>`));
  });
  app.get("/app/guru/tes/:id/murid/:m", async (c) => {
    const s = await siapa(c); if (!s) return masuk(c);
    const t = await tesMilik(s.db, c.req.param("id"), s.user.id), m = t && (await muridTes(s.db, t.id)).find((x) => x.id === c.req.param("m"));
    if (!t || !m || m.selesai === null) return tiada(c);
    return c.html(layarTryout(`Jawaban ${m.nama}`, `${CSS}${kembali(`/app/guru/tes/${t.id}`, esc(t.judul))}<h1>Jawaban ${esc(m.nama)}</h1>${isiHasil(m, await butirUntuk(s.db, t.paket, m.mulai!), true).replaceAll("Jawabanmu", "Jawaban murid")}`));
  });
  app.post("/app/guru/tes/:id/:aksi", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const t = await tesMilik(s.db, c.req.param("id"), s.user.id); if (!t) return tiada(c);
    const a = c.req.param("aksi"), m = String(s.f.murid ?? "");
    if (a === "hapus") { await hapusTes(s.db, t.id); return c.redirect("/app/guru/tes", 302); }
    if (a === "hp" || a === "ulang") await lepasMurid(s.db, t.id, m, a);
    else if (a === "buka") await aturBuka(s.db, t.id, true);
    else if (a === "tutup") { await aturBuka(s.db, t.id, false); await tutupYangHabis(s.db, t, await muridTes(s.db, t.id), Date.now(), true); }
    else return tiada(c);
    return c.redirect(`/app/guru/tes/${t.id}`, 302);
  });

  // ---- murid ----
  const isiKode = (salah = "") => lm("Tes di kelas", `<h1>Tes di kelas</h1>${salah ? `<p class="callout" role="alert">${salah}</p>` : ""}<form method="get" action="/app/tes" class="card tform"><div><label class="j" for="kd">Kode tes dari guru</label><input id="kd" type="text" name="kode" required maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="6 huruf atau angka" style="letter-spacing:.1em;font-weight:800"></div><button class="btn pri block" type="submit">Lanjut</button></form><a class="btn block" href="/">Halaman depan</a>`);
  // Tebakan kode yang salah dibatasi; satu kelas dengan internet yang sama tidak kena karena kodenya benar.
  const cari = async (c: C) => {
    if (!c.env.DB) return null;
    const t = await tesKode(c.env.DB, rapikan(c.req.param("kode") ?? "")); if (t && PAKET.has(t.paket)) return { db: c.env.DB, t, m: await muridDari(c.env.DB, t, getCookie(c, `tes-${t.kode}`), Date.now()) };
    await c.env.BATAS_MASUK?.limit({ key: `tes:${c.req.header("cf-connecting-ip") ?? ""}` }).then((r) => { if (!r.success) throw new Error("batas"); });
    return null;
  };
  const dengan = (f: (c: C, x: NonNullable<Awaited<ReturnType<typeof cari>>>) => Promise<Response>) => async (c: C) => {
    let x; try { x = await cari(c); } catch { return c.html(isiKode("Terlalu banyak kode yang salah. Tunggu satu menit, lalu coba lagi."), 429); }
    return x ? f(c, x) : c.html(isiKode("Kode tidak ditemukan. Periksa lagi hurufnya, atau tanyakan ke guru."), 404);
  };
  const awal = (t: Tes) => `/app/tes/${t.kode}`;
  app.get("/app/tes", (c) => { const k = rapikan(c.req.query("kode") ?? ""); return k ? c.redirect(`/app/tes/${k}`, 302) : c.html(isiKode()); });
  app.get("/app/tes/:kode", dengan(async (c, { db, t, m }) => {
    const kepala = `<h1>${esc(t.judul)}</h1><p>Dari ${esc(t.guru)}. ${esc(namaPaket(t.paket))}, 30 soal, ${DURASI / 60000} menit.</p>`;
    if (m?.selesai != null) return c.redirect(`${awal(t)}/soal/hasil`, 302);
    if (m) return c.html(lm(t.judul, `${kepala}<section class="card"><h2>Halo, ${esc(m.nama)}</h2><p>Jawabanmu tersimpan. Waktu tetap berjalan.</p><a class="btn pri block" data-ujian href="${awal(t)}/soal/1">Lanjutkan mengerjakan</a></section><script src="/js/waktu.js?v=4" defer></script>`));
    if (!t.dibuka) return c.html(lm(t.judul, `${kepala}<section class="card"><h2>Tes sudah ditutup</h2><p>Tanyakan ke guru kalau kamu belum sempat mengerjakan.</p><a class="btn block" href="/">Halaman depan</a></section>`));
    const l = await muridTes(db, t.id), bebas = l.filter((x) => !x.kunci);
    return c.html(lm(t.judul, `${kepala}${c.req.query("p") === "dipakai" ? `<p class="callout" role="alert">Nama itu sudah dipakai di HP lain. Kalau itu namamu, minta guru menekan "Izinkan pindah HP".</p>` : ""}
${bebas.length ? `<form method="post" action="${awal(t)}/mulai" class="card tform" data-ujian><div><label class="j" for="sn">Pilih namamu</label><select id="sn" name="murid" required><option value="">Pilih nama</option>${l.map((x) => `<option value="${x.id}"${x.kunci ? " disabled" : ""}>${esc(x.nama)}${x.kunci ? " (sudah masuk)" : ""}</option>`).join("")}</select><small>Pastikan namanya benar. Waktu berjalan setelah kamu menekan Mulai.</small></div><button class="btn pri block" type="submit">Mulai mengerjakan</button></form><script src="/js/waktu.js?v=4" defer></script>` : `<section class="card"><p>Semua nama sudah masuk. Kalau kamu belum mengerjakan, beri tahu guru.</p></section>`}<p class="small muted">Nama dan hasil tes ini dilihat gurumu, lalu terhapus otomatis setelah 90 hari. <a href="/privasi">Kebijakan privasi</a></p>`));
  }));
  app.post("/app/tes/:kode/mulai", dengan(async (c, { db, t, m }) => {
    if (!asalSah(c)) return tolak(c);
    if (m) return c.redirect(`${awal(t)}/soal/1`, 302);
    const k = await pakaiNama(db, t, String((await c.req.parseBody()).murid ?? ""), Date.now());
    if (!k) return c.redirect(`${awal(t)}?p=dipakai`, 302);
    setCookie(c, `tes-${t.kode}`, k, { path: "/app/tes", httpOnly: true, sameSite: "Lax", maxAge: SIMPAN / 1000, secure: new URL(c.req.url).protocol === "https:" });
    return c.redirect(`${awal(t)}/soal/1`, 302);
  }));
  app.get("/app/tes/:kode/soal/hasil", dengan(async (c, { db, t, m }) => {
    if (!m) return c.redirect(awal(t), 302);
    if (m.selesai === null) return c.redirect(`${awal(t)}/soal/selesai`, 302);
    const butir = await butirUntuk(db, t.paket, m.mulai!), h = perMateri(m, butir);
    // Pembahasan baru dibuka setelah guru menutup tes, supaya kunci tidak beredar di kelas.
    const isi = t.dibuka ? `<section class="card"><h2>Skor latihan</h2><div class="skor"><b>${m.skor}</b><span>dari 100</span></div><p class="small muted">${m.benar} dari ${butir.length} soal benar. Ini skor latihan, bukan skor TKA resmi.</p></section>${h.ulang.length ? `<section class="card"><h2>Pelajari lagi</h2><ul>${h.ulang.map((x) => `<li>${esc(x.judul)}</li>`).join("")}</ul></section>` : ""}<p class="callout">Pembahasan bisa dibaca di halaman ini setelah guru menutup tes.</p>` : isiHasil(m, butir, false);
    return c.html(lm("Hasil tes", `<h1>Hasil ${esc(m.nama)}</h1><p>${esc(t.judul)}, ${esc(namaPaket(t.paket))}</p>${isi}<section class="card soft"><h2>Lanjut belajar di rumah</h2><p>Ajak orang tuamu membuka TKA Yuk. Ada misi belajar dan tryout lain, tanpa biaya.</p><a class="btn pri block" href="/">Buka TKA Yuk</a></section>`));
  }));
  app.get("/app/tes/:kode/soal/selesai", dengan(async (c, { db, t, m }) => {
    if (!m) return c.redirect(awal(t), 302);
    if (m.selesai !== null) return c.redirect(`${awal(t)}/soal/hasil`, 302);
    const butir = await butirUntuk(db, t.paket, m.mulai!), kosong = butir.length - dijawab(m, butir);
    return c.html(lm("Kirim tes", `<h1>Kirim jawaban?</h1><section class="card"><p>${kosong ? `Masih ada <b>${kosong} soal</b> belum lengkap.` : "Semua soal sudah diisi."} Setelah dikirim, jawaban tidak bisa diubah.</p><form method="post" action="${awal(t)}/soal/kirim"><button class="btn pri block" type="submit">Ya, kirim</button></form><a class="btn block" href="${awal(t)}/soal/1">Periksa lagi</a></section>`));
  }));
  app.post("/app/tes/:kode/soal/kirim", dengan(async (c, { db, t, m }) => {
    if (!asalSah(c)) return tolak(c);
    if (m && m.selesai === null) await kirimMurid(db, t, m, Date.now());
    return c.redirect(m ? `${awal(t)}/soal/hasil` : awal(t), 302);
  }));
  app.get("/app/tes/:kode/soal/:n", dengan(async (c, { db, t, m }) => {
    if (!m) return c.redirect(awal(t), 302);
    if (m.selesai !== null) return c.redirect(`${awal(t)}/soal/hasil`, 302);
    const butir = await butirUntuk(db, t.paket, m.mulai!), i = butir.findIndex((b) => String(b.nomor) === c.req.param("n"));
    if (i < 0) return c.redirect(`${awal(t)}/soal/${butir[0].nomor}`, 302);
    return c.html(halamanSoal({ id: m.id, tenggat: m.tenggat!, jawaban: m.jawaban }, butir, i, { dasar: `${awal(t)}/soal`, judul: namaPaket(t.paket), csrf: "", lapor: false }));
  }));
  app.post("/app/tes/:kode/soal/:n", dengan(async (c, { db, t, m }) => {
    if (!asalSah(c)) return tolak(c);
    if (!m) return c.redirect(awal(t), 302);
    const f = await c.req.parseBody(), b = (await butirUntuk(db, t.paket, m.mulai!)).find((x) => String(x.nomor) === c.req.param("n"));
    if (m.selesai !== null || !b) return c.redirect(`${awal(t)}/soal/hasil`, 302);
    const j: Jawab | null = bacaJawab(b, f); if (j !== null) await simpanMurid(db, m.id, b.nomor, j, Date.now());
    const ke = String(f.ke ?? "");
    return c.redirect(ke === "keluar" ? awal(t) : `${awal(t)}/soal/${/^\d{1,2}$/.test(ke) ? ke : "selesai"}`, 302);
  }));
}

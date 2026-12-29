// Laporan soal (pengguna) dan panel admin. Admin = peran "admin" di user_roles (hanya diisi langsung di database) atau email di secret ADMIN_EMAILS; diperiksa di server pada setiap permintaan.
import type { Context, Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, cabutSemua, csrfDari, idBaru } from "../auth/sesi";
import { adminPage, appPage } from "../app/layout";
import { esc } from "../util";
import { PAKET, SEMUA, butirUntuk, namaPaket, type Butir } from "../tryout/inti";

import { HAL, csvOrang, daftarOrang, hitungOrang, isiPengguna, type Tab } from "./pengguna";
import { JUDUL_AKT, isiAktivitas } from "./aktivitas";
import { rekapKlik } from "../klik";
import { pasangVideoAdmin } from "../materi/video";
import { pasangSlide } from "../slide/rute";
import { atur, beri, cabut, sampai, simpanAtur } from "../bayar/inti";

type C = Context<{ Bindings: Env }>;
const layar = (title: string, body: string) => appPage({ title, active: "profil", body });
const ADM_CSS = `
.adm-ring{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 18px}.adm-ring a{position:relative;color:var(--fg);text-decoration:none;touch-action:manipulation;padding:12px 14px;border-radius:18px;background:var(--surface);box-shadow:var(--sh)}.adm-ring a:active{background:var(--pri-soft)}.adm-ring a>svg{position:absolute;right:10px;top:14px;width:20px;height:20px;color:var(--mut)}.adm-ring em{display:block;margin-top:4px;font-style:normal;font-size:13px;font-weight:800;color:var(--ok)}.adm-ring em.nol{color:var(--mut);font-weight:600}.adm-ring b{display:block;font-size:26px;line-height:1.1;font-variant-numeric:tabular-nums}.adm-ring small{display:block;color:var(--mut);font-size:13px;font-weight:700}
@media(min-width:600px){.adm-ring{grid-template-columns:repeat(4,minmax(0,1fr))}}
.adm-g{margin:0 0 18px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);overflow:hidden}.adm-g>h2{margin:0;padding:14px 16px 4px;font-size:15px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}
.adm-r{display:flex;align-items:center;gap:12px;min-height:64px;padding:10px 16px;color:var(--fg);text-decoration:none;border-top:1px solid var(--rule);touch-action:manipulation}.adm-g>h2+.adm-r{border-top:0}a.adm-r:active{background:var(--pri-soft)}
.adm-i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--pri-soft);color:var(--pri)}.adm-t{flex:1;min-width:0}.adm-t b{display:block;font-size:16px}.adm-t small{display:block;color:var(--mut);font-size:13px;line-height:1.35}
.adm-n{flex:none;min-width:28px;padding:2px 8px;border-radius:999px;background:var(--rule);font-weight:800;text-align:center;font-variant-numeric:tabular-nums}.adm-n.ada{background:var(--acc);color:var(--on-acc)}.adm-p{flex:none;color:var(--mut)}
.adm-m{margin:0;padding:0 16px 4px;font-size:16px}.adm-paket{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:4px 16px 14px}.adm-paket a{display:flex;align-items:center;justify-content:center;min-height:48px;padding:6px;border-radius:14px;background:var(--pri-soft);color:var(--fg);font-weight:800;text-align:center;text-decoration:none;touch-action:manipulation}
.adm-lap{list-style:none;margin:0;padding:0 16px 8px}.adm-lap li{padding:10px 0;border-top:1px solid var(--rule)}.adm-lap li:first-child{border-top:0}.adm-lap .row{margin-top:8px}
.adm-kopi{width:100%;border-collapse:collapse;font-size:14px}.adm-kopi th,.adm-kopi td{padding:9px 6px;border-top:1px solid var(--rule);text-align:right;font-variant-numeric:tabular-nums}.adm-kopi thead th{border-top:0;color:var(--mut);font-size:12px}.adm-kopi th:first-child{text-align:left;padding-left:16px}.adm-kopi td{font-weight:800;font-size:16px}.adm-kopi tr>*:last-child{padding-right:16px}
.adm-cari{padding:4px 16px 16px}.adm-cari .btn{margin-top:8px}
`;
const gaya = 'style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:10px 14px;font:inherit;background:var(--surface);color:var(--fg)"';
const hidden = (n: string, v: string) => `<input type="hidden" name="${n}" value="${esc(v)}">`;
const area = (id: string, label: string, isi: string, baris = 4) => `<label for="${id}"><b>${label}</b></label><textarea id="${id}" name="${id}" rows="${baris}" required ${gaya}>${esc(isi)}</textarea>`;
const L = "ABCDE";
const tabDari = (t: string | undefined): Tab => (t === "guru" || t === "belum" || t === "ortu" ? t : "semua");
// Untuk bukan admin: halaman biasa tanpa menyebut panel, supaya keberadaannya tidak ketahuan. Tombolnya menolong pemilik yang salah akun.
const layarKosong = (email: string, csrf: string) => appPage({ title: "Halaman tidak ada", active: "profil", body: `<h1>Halaman tidak ada</h1><p>Sekarang masuk sebagai <b style="overflow-wrap:anywhere">${esc(email)}</b>.</p><a class="btn pri block" href="/app">Kembali ke Beranda</a><form method="post" action="/keluar">${hidden("csrf", csrf)}${hidden("ke", "info")}<button class="btn block" type="submit">Ganti akun</button></form>` });
export const adalahAdmin = (env: Env, email: string) => (env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean).includes(email.toLowerCase());

// Kunci ditulis: PG "B"; pilihan ganda kompleks "A,C"; kategori satu label per pernyataan, mis. "Salah,Benar".
export const tulisKunci = (b: Butir) => b.tipe === "PG" ? L[b.kunci as number] : (b.kunci as number[]).map((v) => (b.tipe === "PGK_MCMA" ? L[v] : b.label![v])).join(",");
export function bacaKunci(b: Butir, s: string): number | number[] | null {
  const bagian = s.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const pilihan = (b.tipe === "PGK_KATEGORI" ? b.label! : L.slice(0, b.pilihan.length).split("")).map((x) => x.toLowerCase());
  const n = bagian.map((x) => pilihan.indexOf(x));
  if (!n.length || n.includes(-1)) return null;
  if (b.tipe === "PG") return n.length === 1 ? n[0] : null;
  if (b.tipe === "PGK_MCMA") return [...new Set(n)].sort((x, y) => x - y);
  return n.length === b.pilihan.length ? n : null;
}

export function pasangAdmin(app: Hono<{ Bindings: Env }>) {
  async function siapa(c: C) {
    if (!c.env.DB) return null;
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB, token, Date.now());
    return user && token ? { db: c.env.DB, user, csrf: await csrfDari(token), admin: user.peran.includes("admin") || adalahAdmin(c.env, user.email) } : null;
  }
  async function tulis(c: C) {
    const s = await siapa(c); if (!s) return null;
    const f = await c.req.parseBody(); const o = c.req.header("origin");
    return (!o || o === new URL(c.req.url).origin) && f.csrf === s.csrf ? { ...s, f: f as Record<string, string> } : null;
  }
  const catat = (db: D1Database, userId: string, aksi: string, detail: string) => db.prepare("INSERT INTO audit_logs (id, user_id, aksi, detail, waktu) VALUES (?,?,?,?,?)").bind(idBaru(), userId, aksi, detail, Date.now()).all();

  app.get("/app/lapor", async (c) => {
    const s = await siapa(c); if (!s) return c.redirect("/masuk", 302);
    const id = c.req.query("butir") ?? "";
    if (c.req.query("ok")) return c.html(layar("Laporan terkirim", `<h1>Terima kasih</h1><section class="card"><p>Laporanmu sudah dikirim ke pengembang.</p><a class="btn pri block" href="${getCookie(c, "ruang") === "guru" ? "/app/guru/soal" : "/app/tryout"}">Kembali ke daftar soal</a></section>`));
    if (!SEMUA.has(id)) return c.text("Tidak ditemukan", 404);
    return c.html(layar("Laporkan soal", `<h1>Laporkan soal</h1><p>${esc(namaPaket(SEMUA.get(id)!.paket))}, soal ${SEMUA.get(id)!.nomor}</p><form method="post" action="/app/lapor" class="card">${hidden("csrf", s.csrf)}${hidden("butir", id)}<label for="ket"><b>Apa yang keliru?</b></label><textarea id="ket" name="isi" rows="4" minlength="5" maxlength="500" required ${gaya}></textarea><button class="btn pri block" type="submit">Kirim laporan</button></form>`));
  });
  app.post("/app/lapor", async (c) => {
    const s = await tulis(c); if (!s) return c.text("Ditolak", 403);
    const b = c.env.BATAS_MASUK;
    if (b && !(await b.limit({ key: "lapor:" + s.user.id })).success) return c.text("Terlalu banyak laporan. Tunggu sebentar.", 429);
    const isi = String(s.f.isi ?? "").trim().slice(0, 500);
    if (!SEMUA.has(s.f.butir) || isi.length < 5) return c.text("Isi laporan belum lengkap", 400);
    await s.db.prepare("INSERT INTO reports (id, user_id, butir, isi, dibuat_pada) VALUES (?,?,?,?,?)").bind(idBaru(), s.user.id, s.f.butir, isi, Date.now()).all();
    return c.redirect("/app/lapor?ok=1", 302);
  });

  pasangVideoAdmin(app, { siapa, layar: (t, b) => adminPage(t, "video", b), catat });
  pasangSlide(app, { siapa, tulis, layar: (t, b) => adminPage(t, "slide", b), gaya, catat });

  // Selain admin: halaman admin dianggap tidak ada.
  const bukanAdmin = (c: C) => c.text("Tidak ditemukan", 404);
  // "Kembali ke aplikasi": satu-satunya cara admin keluar dari panel. Berakhir saat panel dibuka lagi, masuk ulang, atau aplikasi dibuka dari ikon.
  app.get("/app/admin/tutup", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    setCookie(c, "lihat", "app", { path: "/", maxAge: 43200, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
    return c.redirect("/app", 302);
  });
  // Tujuan ketuk logo 5 kali.
  app.get("/app/info", async (c) => {
    if (!c.env.DB) return bukanAdmin(c);
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=info", 302);
    return s.admin ? c.redirect("/app/admin", 302) : c.html(layarKosong(s.user.email, s.csrf), 404);
  });
  app.get("/app/admin/pengguna", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    const t = tabDari(c.req.query("t")), cari = (c.req.query("cari") ?? "").trim().slice(0, 80), hal = Math.max(1, Math.min(10000, Math.trunc(Number(c.req.query("hal"))) || 1));
    const [o, n] = await Promise.all([daftarOrang(s.db, t, (hal - 1) * HAL, HAL, cari), hitungOrang(s.db)]);
    return c.html(adminPage("Pengguna", "pengguna", isiPengguna(t, o, n, hal, { cari, csrf: s.csrf, aku: s.user.id })));
  });
  app.get("/app/admin/aktivitas", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    const q = c.req.query("t"), t = q === "tryout" || q === "misi" ? q : "anak", hal = Math.max(1, Math.min(10000, Math.trunc(Number(c.req.query("hal"))) || 1));
    return c.html(adminPage(JUDUL_AKT[t], "", await isiAktivitas(s.db, t, hal)));
  });
  app.get("/app/admin/pengguna.csv", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    const t = tabDari(c.req.query("t")); await catat(s.db, s.user.id, "unduh_pengguna", t);
    return c.body(csvOrang(await daftarOrang(s.db, t, 0, 10000)), 200, { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="tka-yuk-${t}.csv"`, "Cache-Control": "private, no-store" });
  });
  app.get("/app/admin", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    deleteCookie(c, "lihat", { path: "/" });
    const lap = (await s.db.prepare("SELECT id, butir, isi, dibuat_pada FROM reports WHERE selesai_pada IS NULL ORDER BY dibuat_pada DESC LIMIT 50").all()).results as Array<{ id: string; butir: string; isi: string }>;
    const angka = async (sql: string) => Number(((await s.db.prepare(sql).all()).results[0] as { n: number } | undefined)?.n ?? 0);
    const seminggu = Date.now() - 7 * 86400000;
    const hariIni = Math.floor((Date.now() + 7 * 3600_000) / 86400_000) * 86400_000 - 7 * 3600_000; // pukul 00.00 WIB
    const [bUser, bAnak, bTryout, bMisi] = await Promise.all([angka(`SELECT COUNT(*) n FROM users WHERE dibuat_pada >= ${hariIni}`), angka(`SELECT COUNT(*) n FROM learner_profiles WHERE dihapus_pada IS NULL AND dibuat_pada >= ${hariIni}`), angka(`SELECT COUNT(*) n FROM attempts WHERE selesai >= ${hariIni}`), angka(`SELECT COUNT(*) n FROM mission_progress WHERE langkah = 'selesai' AND diperbarui >= ${hariIni}`)]);
    const [nOrtu, nAnak, nTryout, nMisi, nLaporPost, nKendala] = await Promise.all([
      angka("SELECT COUNT(*) n FROM users"), angka("SELECT COUNT(*) n FROM learner_profiles WHERE dihapus_pada IS NULL"),
      angka("SELECT COUNT(*) n FROM attempts WHERE selesai IS NOT NULL"), angka("SELECT COUNT(*) n FROM mission_progress WHERE langkah = 'selesai'"),
      angka("SELECT COUNT(*) n FROM posts WHERE dilaporkan_pada IS NOT NULL AND disembunyikan_pada IS NULL"),
      angka(`SELECT COUNT(*) n FROM posts WHERE ruang = 'kendala' AND induk IS NULL AND disembunyikan_pada IS NULL AND dibuat_pada > ${seminggu}`)]);
    const klik = await rekapKlik(s.db, Date.now());
    const ik = (d: string) => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
    const org = await hitungOrang(s.db), IK = { orang: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 7M18 14a7 7 0 0 1 4 7", soal: "M6 4h12v16H6zM9 9h6M9 13h4", bendera: "M5 21V4M5 4h11l-2 4 2 4H5", obrol: "M4 5h16v11H9l-5 4z", panah: "M9 5l7 7-7 7" };
    const baris = (href: string, i: string, judul: string, ket: string, n?: number, sorot = true) => `<a class="adm-r" href="${href}"><span class="adm-i">${ik(i)}</span><span class="adm-t"><b>${judul}</b><small>${ket}</small></span>${n !== undefined ? `<span class="adm-n${n && sorot ? " ada" : ""}">${n}</span>` : ""}<span class="adm-p">${ik(IK.panah)}</span></a>`;
    return c.html(adminPage("Panel admin", "", `<style>${ADM_CSS}</style><h1>Panel admin</h1>
<div class="adm-ring">${([["/app/admin/pengguna", nOrtu, "Akun terdaftar", bUser], ["/app/admin/aktivitas?t=anak", nAnak, "Profil anak", bAnak], ["/app/admin/aktivitas?t=tryout", nTryout, "Tryout selesai", bTryout], ["/app/admin/aktivitas?t=misi", nMisi, "Misi selesai", bMisi]] as const).map(([h, n, l, b]) => `<a href="${h}"><b>${n}</b><small>${l}</small><em${b ? "" : ' class="nol"'}>${b ? `+${b} hari ini` : "Belum ada hari ini"}</em>${ik(IK.panah)}</a>`).join("")}</div>
<section class="adm-g" aria-labelledby="h-org"><h2 id="h-org">Pengguna</h2>
${baris("/app/admin/pengguna?t=ortu", IK.orang, "Orang tua", "Nama, email, dan WhatsApp", org.ortu, false)}
${baris("/app/admin/pengguna?t=guru", IK.orang, "Guru", "Nama, email, dan WhatsApp", org.guru, false)}
${org.belum ? baris("/app/admin/pengguna?t=belum", IK.orang, "Belum isi WA", "Diminta saat membuka aplikasi lagi", org.belum) : ""}
</section>
<section class="adm-g" aria-labelledby="h-cek"><h2 id="h-cek">Perlu dicek</h2>
${lap.length ? baris("#laporan", IK.soal, "Laporan soal", "Soal yang dilaporkan keliru oleh pengguna", lap.length) : `<div class="adm-r"><span class="adm-i">${ik(IK.soal)}</span><span class="adm-t"><b>Laporan soal</b><small>Belum ada laporan</small></span><span class="adm-n">0</span></div>`}
${baris("/app/admin/diskusi", IK.obrol, "Tulisan dilaporkan", "Tulisan diskusi yang dilaporkan pengguna", nLaporPost)}
${baris("/app/admin/ulasan", IK.obrol, "Ulasan", "Tampil di halaman depan")}
${baris("/app/diskusi?ruang=kendala", IK.bendera, "Lapor kendala", "Kendala baru 7 hari terakhir. Dibuka di aplikasi.", nKendala)}
</section>
${lap.length ? `<section class="adm-g" id="laporan" aria-labelledby="h-lap"><h2 id="h-lap">Laporan soal</h2><ul class="adm-lap">${lap.map((l) => `<li><b>${esc(l.butir)}</b><br>${esc(l.isi)}<div class="row"><a class="btn" href="/app/admin/soal/${esc(l.butir)}">Perbaiki soal</a><form method="post" action="/app/admin/laporan/${l.id}">${hidden("csrf", s.csrf)}<button class="btn" type="submit">Tandai selesai</button></form></div></li>`).join("")}</ul></section>` : ""}
<section class="adm-g" aria-labelledby="h-kopi"><h2 id="h-kopi">Traktir kopi</h2><table class="adm-kopi"><thead><tr><th scope="col">Klik</th><th scope="col">Hari ini</th><th scope="col">7 hari</th><th scope="col">Semua</th></tr></thead><tbody>${([["traktir", "Tombol Traktir kopi"], ["qris", "Simpan gambar QRIS"]] as const).map(([k, l]) => { const x = klik.find((y) => y.nama === k); return `<tr><th scope="row">${l}</th><td>${x?.ini ?? 0}</td><td>${x?.pekan ?? 0}</td><td>${x?.semua ?? 0}</td></tr>`; }).join("")}</tbody></table><p class="small muted" style="margin:0;padding:0 16px 14px">Ini jumlah klik, bukan jumlah yang membayar. Uang masuk dicek di aplikasi QRIS.</p></section>
<form method="post" action="/keluar">${hidden("csrf", s.csrf)}<button class="btn block" type="submit">Keluar dari akun ini</button></form>`));
  });
  app.get("/app/admin/bayar", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    const a = await atur(s.db), email = c.req.query("email")?.trim() ?? "", p = c.req.query("p");
    const u = email ? (await s.db.prepare("SELECT id, nama, email FROM users WHERE email = ? COLLATE NOCASE").bind(email).all()).results[0] as { id: string; nama: string; email: string } | undefined : undefined;
    const habis = u ? await sampai(s.db, u.id) : 0;
    const cek = (n: string, on: boolean, label: string) => `<label class="opt"><input type="checkbox" name="${n}"${on ? " checked" : ""}><span class="k" aria-hidden="true">✓</span><span>${label}</span></label>`;
    const angka = (n: string, label: string, v: number) => `<label for="${n}"><b>${label}</b></label><input id="${n}" name="${n}" type="number" min="1" required value="${v}" ${gaya}>`;
    return c.html(adminPage("Pembayaran", "bayar", `<h1>Pembayaran dan akses</h1><p class="callout">Pembayaran sekarang <b>${a.aktif ? "MENYALA" : "MATI"}</b>.${p === "kurang" ? " Belum tersimpan: untuk menyalakan, isi cara bayar." : p === "ok" ? " Tersimpan." : ""}</p>
<form method="post" action="/app/admin/bayar" class="card">${hidden("csrf", s.csrf)}${cek("aktif", a.aktif, "Nyalakan pembayaran")}${angka("harga", "Harga (rupiah)", a.harga)}${angka("hari", "Lama aktif (hari)", a.hari)}<label for="cara"><b>Cara bayar (tampil ke orang tua)</b></label><textarea id="cara" name="cara" rows="4" maxlength="600" ${gaya}>${esc(a.cara)}</textarea><fieldset class="opts"><legend>Paket yang terbuka tanpa bayar</legend>${[...PAKET.keys()].map((k) => cek(`b_${k}`, a.bebas.includes(k), esc(namaPaket(k)))).join("")}</fieldset><button class="btn pri block" type="submit">Simpan</button></form>
<form method="get" action="/app/admin/bayar" class="card"><h2>Aktifkan akses orang tua</h2><label for="em"><b>Email akun</b></label><input id="em" name="email" type="email" required value="${esc(email)}" ${gaya}><button class="btn block" type="submit">Cari</button>${email && !u ? "<p>Tidak ditemukan. Orang tua harus sudah pernah masuk.</p>" : ""}</form>
${u ? `<form method="post" action="/app/admin/akses/${u.id}" class="card"><p><b>${esc(u.nama)}</b><br>${esc(u.email)}<br>${habis > Date.now() ? `Aktif sampai ${new Date(habis).toISOString().slice(0, 10)}` : "Belum aktif"}</p>${hidden("csrf", s.csrf)}<button class="btn pri block" type="submit" name="aksi" value="beri">Sudah bayar: tambah ${a.hari} hari</button>${habis > Date.now() ? `<button class="btn block" type="submit" name="aksi" value="cabut">Cabut akses</button>` : ""}</form>` : ""}`));
  });
  app.post("/app/admin/bayar", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const bulat = (v: string, maks: number) => (/^\d{1,9}$/.test(v ?? "") && Number(v) >= 1 && Number(v) <= maks ? Number(v) : null);
    const harga = bulat(s.f.harga, 10_000_000), hari = bulat(s.f.hari, 1000), cara = String(s.f.cara ?? "").replace(/\r/g, "").trim().slice(0, 600), aktif = s.f.aktif !== undefined;
    if (harga === null || hari === null || (aktif && !cara)) return c.redirect("/app/admin/bayar?p=kurang", 302);
    await simpanAtur(s.db, { aktif, harga, hari, cara, bebas: [...PAKET.keys()].filter((k) => s.f[`b_${k}`] !== undefined) });
    await catat(s.db, s.user.id, "atur_bayar", `aktif=${aktif} harga=${harga} hari=${hari}`);
    return c.redirect("/app/admin/bayar?p=ok", 302);
  });
  app.post("/app/admin/akses/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const u = (await s.db.prepare("SELECT id, email FROM users WHERE id = ?").bind(c.req.param("id")).all()).results[0] as { id: string; email: string } | undefined;
    if (!u || (s.f.aksi !== "beri" && s.f.aksi !== "cabut")) return bukanAdmin(c);
    if (s.f.aksi === "beri") await beri(s.db, u.id, (await atur(s.db)).hari, s.user.id, Date.now()); else await cabut(s.db, u.id);
    await catat(s.db, s.user.id, `akses_${s.f.aksi}`, u.id);
    return c.redirect(`/app/admin/bayar?email=${encodeURIComponent(u.email)}`, 302);
  });
  app.get("/app/admin/soal", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    return c.html(adminPage("Soal tryout", "soal", `<style>${ADM_CSS}</style><h1 style="margin-bottom:14px">Soal tryout</h1><section class="adm-g" aria-labelledby="h-soal"><h2 id="h-soal">Pilih paket</h2><p class="small muted" style="margin:0;padding:0 16px 8px">Pilih paket untuk mengubah atau menyembunyikan soal.</p>${["Matematika", "Bahasa Indonesia"].map((m) => `<h3 class="adm-m">${m}</h3><div class="adm-paket">${[...PAKET.keys()].filter((k) => namaPaket(k).startsWith(m)).map((k) => `<a href="/app/admin/paket/${k}" aria-label="${esc(namaPaket(k))}">Paket ${esc(namaPaket(k).slice(m.length).trim())}</a>`).join("")}</div>`).join("")}</section>`));
  });
  app.get("/app/admin/paket/:paket", async (c) => {
    const s = await siapa(c); const paket = c.req.param("paket"); if (!s?.admin || !PAKET.has(paket)) return bukanAdmin(c);
    const tampil = new Set((await butirUntuk(s.db, paket, Date.now())).map((b) => b.id));
    return c.html(adminPage(namaPaket(paket), "soal", `<h1>${esc(namaPaket(paket))}</h1><section class="card"><ul class="sw">${PAKET.get(paket)!.map((b) => `<li><div>${b.nomor}. ${esc(b.pertanyaan.slice(0, 80))}${tampil.has(b.id) ? "" : " <b>(disembunyikan)</b>"}</div><a class="btn" href="/app/admin/soal/${b.id}" aria-label="Ubah soal ${b.nomor}">Ubah</a></li>`).join("")}</ul></section><a class="btn block" href="/app/admin/soal">Semua paket</a>`));
  });
  const terkini = async (db: D1Database, id: string): Promise<Butir> => {
    const v = (await db.prepare("SELECT data FROM item_versions WHERE butir = ? ORDER BY dibuat_pada DESC LIMIT 1").bind(id).all()).results[0] as { data: string } | undefined;
    return { ...SEMUA.get(id)!, ...(v ? (JSON.parse(v.data) as Partial<Butir>) : {}) };
  };
  app.get("/app/admin/soal/:id", async (c) => {
    const s = await siapa(c); const id = c.req.param("id"); if (!s?.admin || !SEMUA.has(id)) return bukanAdmin(c);
    const b = await terkini(s.db, id);
    return c.html(adminPage("Ubah soal", "soal", `<h1>Ubah soal</h1><p class="callout">${esc(id)}. Perubahan berlaku untuk tryout yang dimulai sesudahnya.${c.req.query("p") === "salah" ? " <b>Belum tersimpan: periksa jumlah pilihan dan format kunci.</b>" : c.req.query("p") === "ok" ? " <b>Tersimpan.</b>" : ""}</p>
<form method="post" action="/app/admin/soal/${id}" class="card">${hidden("csrf", s.csrf)}${area("pertanyaan", "Pertanyaan", b.pertanyaan)}${area("pilihan", `${b.pilihan.length} pilihan, satu per baris`, b.pilihan.join("\n"), b.pilihan.length + 1)}<label for="kunci"><b>Kunci</b> (${b.tipe === "PG" ? "satu huruf" : b.tipe === "PGK_MCMA" ? "huruf dipisah koma" : `${b.label!.join(" atau ")}, dipisah koma`})</label><input id="kunci" name="kunci" required value="${esc(tulisKunci(b))}" ${gaya}>${area("pembahasan", "Pembahasan", b.pembahasan)}<label class="opt"><input type="checkbox" name="tersembunyi"${b.tersembunyi ? " checked" : ""}><span class="k" aria-hidden="true">!</span><span>Sembunyikan soal ini</span></label><button class="btn pri block" type="submit">Simpan</button></form><a class="btn block" href="/app/admin/paket/${b.paket}">Kembali ke ${esc(namaPaket(b.paket))}</a>`));
  });
  app.post("/app/admin/soal/:id", async (c) => {
    const s = await tulis(c); const id = c.req.param("id"); if (!s?.admin || !SEMUA.has(id)) return bukanAdmin(c);
    const b = SEMUA.get(id)!;
    const teks = (k: string) => String(s.f[k] ?? "").replace(/\r/g, "").trim().slice(0, 4000);
    const pilihan = teks("pilihan").split("\n").map((x) => x.trim()).filter(Boolean), kunci = bacaKunci(b, teks("kunci"));
    if (!teks("pertanyaan") || !teks("pembahasan") || pilihan.length !== b.pilihan.length || kunci === null) return c.redirect(`/app/admin/soal/${id}?p=salah`, 302);
    const data = { pertanyaan: teks("pertanyaan"), pilihan, kunci, pembahasan: teks("pembahasan"), tersembunyi: s.f.tersembunyi !== undefined };
    await s.db.prepare("INSERT OR REPLACE INTO item_versions (butir, dibuat_pada, oleh, data) VALUES (?,?,?,?)").bind(id, Date.now(), s.user.id, JSON.stringify(data)).all();
    await catat(s.db, s.user.id, "ubah_soal", id);
    return c.redirect(`/app/admin/soal/${id}?p=ok`, 302);
  });
  app.post("/app/admin/laporan/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    await s.db.prepare("UPDATE reports SET selesai_pada = ? WHERE id = ?").bind(Date.now(), c.req.param("id")).all();
    return c.redirect("/app/admin", 302);
  });
  app.post("/app/admin/akun/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const id = c.req.param("id"), status = s.f.status;
    if (id === s.user.id || (status !== "aktif" && status !== "ditangguhkan")) return c.text("Ditolak", 403);
    await s.db.prepare("UPDATE users SET status = ? WHERE id = ? AND status != 'dihapus'").bind(status, id).all();
    if (status === "ditangguhkan") await cabutSemua(s.db, id);
    await catat(s.db, s.user.id, "status_akun", `${id} ${status}`);
    return c.redirect(s.f.cari ? `/app/admin/pengguna?t=semua&cari=${encodeURIComponent(s.f.cari)}` : "/app/admin/pengguna", 302);
  });
}

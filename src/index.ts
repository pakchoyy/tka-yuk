// tka-yuk.web.id: Worker terpisah dari CBT Yuk (cbt-yuk.web.id).
// Halaman depan (landing) + aplikasi belajar di /app/* (noindex).
// Gambar ada di public/img (Workers Static Assets), bukan di dalam kode.
import { Hono, type Context, type MiddlewareHandler } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { TEMA } from "./tokens";
import type { Env } from "./env";
import { berandaKeluarga, pasangAkun } from "./akun/rute";
import { pasangLatihanSoal, pasangTryout, UJIAN_JS, WAKTU_JS } from "./tryout/rute";
import { pasangTes } from "./tes/rute";
import { bersihkanTes } from "./tes/inti";
import { pasangGuru } from "./guru/rute";
import { tampilan } from "./slide/inti";
import { pasangKampung } from "./kampung/rute";
import { pasangAdmin } from "./admin/rute";
import { kontakDari, pasangKontak } from "./akun/kontak";
import { menuAplikasi } from "./kepala";
import { pasangKomunitas } from "./komunitas/rute";
import { pasangKlik } from "./klik";
import { pasangUlasan, ulasanTampil } from "./ulasan";
import { adaRuang, pakaiKulit, ruangDari } from "./ruang/kulit";
import { pasangMateri } from "./materi/rute";
import { ketentuan, privasi, tentang, traktir } from "./privasi";
import qris from "./img/qris.jpg";
import { SINKRON_JS } from "./akun/sinkron-klien";
import { AJAKAN_MASUK, AJAKAN_TAMU, landingPage } from "./landing";
import { ikon } from "./ikon";
import tempat from "./img/tempat.webp";
import petaMtk from "./img/peta-mtk.webp";
import petaBi from "./img/peta-bi.webp";
import baloo from "./font/baloo.woff2";
import pv1 from "./img/pv-1.webp";
import pv2 from "./img/pv-2.webp";
import pv3 from "./img/pv-3.webp";
import pv4 from "./img/pv-4.webp";
import pv5 from "./img/pv-5.webp";
import pv6 from "./img/pv-6.webp";
import pv7 from "./img/pv-7.webp";
import pv8 from "./img/pv-8.webp";
import pv9 from "./img/pv-9.webp";
import dunia from "./img/dunia.webp"; // ikut Worker (aturan Data di wrangler.toml), turunan peta tanpa tulisan
import { atur } from "./bayar/inti";
import { SITE, esc } from "./util";
import { AKUN_TAMU, MENU_AKUN, MENU_JS, PEMBUKA, SW_JS, akunMasuk, menuAkun } from "./kepala";
import { bacaSesi, csrfDari } from "./auth/sesi";
import { bolehBaca, bersihkanProfilTerhapus, daftarAnak, progresAnak } from "./akun/repo";
import { beranda, peta } from "./app/screens";
import { COOKIE_MIS, bacaMis, kunciMisi, misiSelesai, type Progres, MISI_TAMU, misiDariAlamat } from "./app/data";
import { riwayatTamu } from "./tryout/tamu";
import { misiByKode } from "./app/konten";
import { bukuUlanganku, hitungCek, misiAwal, misiCek, misiContoh, misiHasil, misiLatihan, misiMateri, misiPeriksa } from "./app/misi";
import { COOKIE_BUKU, bacaBuku, tambahCatatan, tulisBuku } from "./app/buku";

export const app = new Hono<{ Bindings: Env }>();

const canonicalHost = (e: Env) => new URL(e.SITE_URL ?? SITE).host;
const isPreview = (host: string, e: Env) => host !== canonicalHost(e);
const noindexIfPreview = (host: string, e: Env): Record<string, string> => (isPreview(host, e) ? { "X-Robots-Tag": "noindex" } : {});

// Semua halaman: tema pilihan (cookie) dan inisial akun disisipkan di server, jadi tidak ada kilatan tema.
app.use("*", async (c, next) => {
  await next();
  if (!(c.res.headers.get("content-type") ?? "").includes("text/html")) return;
  const pilihan = temaDipilih(c), gelap = getCookie(c, "mode") === "gelap", token = getCookie(c, "sesi"), db = c.env?.DB;
  const user = db && token ? await bacaSesi(db, token, Date.now()).catch(() => null) : null;
  // Peran akun menentukan menu. Tanpa data diri (belum diisi), dipakai ruang dari halaman seperti semula.
  const kontak = user && db ? await kontakDari(db, user.id).catch(() => undefined) : undefined;
  const { ruang, tetap } = kontak ? { ruang: kontak.peran === "guru" ? "guru" as const : "keluarga" as const, tetap: false } : user ? ruangDari(c.req.path, getCookie(c, "ruang")) : { ruang: "keluarga" as const, tetap: false };
  const tema = ruang === "guru" && !getCookie(c, "tema") ? "ungu" : pilihan;
  const app = c.req.path === "/app" || c.req.path === "/traktir" || (c.req.path.startsWith("/app/") && !c.req.path.startsWith("/app/admin"));
  const buka = c.req.method === "GET" && c.res.status === 200 && !getCookie(c, "buka") && (c.req.path === "/" || c.req.path === "/masuk" || app);
  if (tema === "teal" && !gelap && !user && !buka) return;
  let html = await c.res.text();
  const atribut = (tema !== "teal" && (ruang !== "guru" || app || getCookie(c, "tema")) ? ` data-tema="${tema}"` : "") + (gelap ? ' data-mode="gelap"' : "");
  if (atribut) html = html.replace('<html lang="id">', `<html lang="id"${atribut}>`);
  if (gelap) html = html.replace('name="theme-color" content="#FBF3E1"', 'name="theme-color" content="#141F1D"');
  if (user && token) {
    const guru = (app || kontak ? ruang : adaRuang(getCookie(c, "ruang"))) === "guru", csrf = await csrfDari(token);
    html = html.replace(AKUN_TAMU, () => akunMasuk(guru, app)).replace(MENU_AKUN, () => (guru ? menuAplikasi : "") + menuAkun(csrf)).replace(AJAKAN_TAMU[0], AJAKAN_MASUK[0]).replace(AJAKAN_TAMU[1], AJAKAN_MASUK[1]);
    if (app) html = pakaiKulit(html, ruang, c.req.path);
  }
  if (buka) html = html.replace(/<body[^>]*>/, (m) => m + PEMBUKA);
  c.res = new Response(html, c.res);
  if (buka) setCookie(c, "buka", "1", { path: "/", maxAge: 10800, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
  if (app && user && tetap && getCookie(c, "ruang") !== ruang) setCookie(c, "ruang", ruang, { path: "/", maxAge: 31536000, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
});
app.get("/sw.js", (c) => c.body(SW_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }));
app.get("/js/menu.js", (c) => c.body(MENU_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }));

app.get("/font/baloo.woff2", (c) => c.body(baloo, 200, { "Content-Type": "font/woff2", "Cache-Control": "public, max-age=31536000, immutable" }));
app.get("/img/tempat.webp", (c) => c.body(tempat, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/peta-mtk.webp", (c) => c.body(petaMtk, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/peta-bi.webp", (c) => c.body(petaBi, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
const PV: Record<string, ArrayBuffer> = { "pv-1.webp": pv1, "pv-2.webp": pv2, "pv-3.webp": pv3, "pv-4.webp": pv4, "pv-5.webp": pv5, "pv-6.webp": pv6, "pv-7.webp": pv7, "pv-8.webp": pv8, "pv-9.webp": pv9 };
app.get("/img/:pv{pv-[1-9]\\.webp}", (c) => c.body(PV[c.req.param("pv")], 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/dunia.webp", (c) => c.body(dunia, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/", async (c) => {
  const host = new URL(c.req.url).host;
  // Keterangan Gratis/Pro mengikuti pengaturan admin; bila database tidak terbaca, bagian harga tidak ditampilkan.
  const akses = c.env.DB ? await atur(c.env.DB).catch(() => null) : null;
  const slide = c.env.DB ? await tampilan(c.env.DB).catch(() => undefined) : undefined;
  const ulasan = c.env.DB ? await ulasanTampil(c.env.DB, 8).catch(() => []) : [];
  const masuk = c.env.DB ? !!(await bacaSesi(c.env.DB, getCookie(c, "sesi"), Date.now()).catch(() => null)) : false;
  return c.html(landingPage(c.env.SITE_URL ?? SITE, akses, slide, { now: Date.now(), ulasan, masuk }), 200, { "Cache-Control": "private, no-cache", ...noindexIfPreview(host, c.env) });
});

// Aplikasi: selalu noindex, tidak disimpan di cache bersama.
const gate: MiddlewareHandler<{ Bindings: Env }> = async (c, next) => {
  const env = c.env ?? {};
  await next();
  c.header("X-Robots-Tag", "noindex, nofollow");
  if (!c.res.headers.has("Cache-Control")) c.header("Cache-Control", "private, no-cache");
  // Skrip sinkron hanya untuk wali yang sudah memilih profil anak; tamu tetap tanpa JavaScript.
  const sinkron = !!env.DB && !!getCookie(c, "anak");
  if (sinkron && (c.res.headers.get("content-type") ?? "").includes("text/html")) {
    let html = await c.res.text();
    html = html.replace("</body>", '<script src="/js/sinkron.js" defer></script></body>');
    c.res = new Response(html, c.res);
  }
};
const temaDipilih = (c: { req: { raw: Request } }): string => {
  const v = getCookie(c as never, "tema");
  return v && Object.prototype.hasOwnProperty.call(TEMA, v) ? v : "teal";
};
// Pilihan tampilan disimpan di cookie, lalu kembali ke halaman asal (hanya jalur lokal).
const pilih = (c: Context, nama: string, nilai: string) => {
  setCookie(c, nama, nilai, { path: "/", maxAge: 31536000, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
  const k = c.req.query("kembali") ?? "/app/profil";
  return c.redirect(k.startsWith("/") && !k.startsWith("//") && !k.includes("\\") ? k : "/app/profil", 302);
};
app.get("/tema/:nama", (c) => {
  const n = c.req.param("nama");
  return Object.prototype.hasOwnProperty.call(TEMA, n) ? pilih(c, "tema", n) : c.text("Tema tidak dikenal", 404);
});
app.get("/mode/:nama", (c) => {
  const n = c.req.param("nama");
  return n === "terang" || n === "gelap" ? pilih(c, "mode", n) : c.text("Mode tidak dikenal", 404);
});
app.use("/app", gate);
app.use("/app/*", gate);
pasangKontak(app);
// Progres misi: dari akun anak yang dipakai (bila ada), ditambah catatan perangkat yang belum sempat terkirim.
async function progres(c: Context<{ Bindings: Env }>): Promise<{ p: Progres; nama?: string; tamu: boolean }> {
  const p: Progres = new Map(); let nama: string | undefined, sejak = 0;
  const db = c.env?.DB, user = db && await bacaSesi(db, getCookie(c, "sesi"), Date.now());
  const [id, t] = (getCookie(c, "anak") ?? "").split(".");
  if (db && user && id && await bolehBaca(db, user.id, id)) {
    nama = (await daftarAnak(db, user.id)).find((a) => a.id === id)?.nama_panggilan; sejak = Number(t) || 0;
    for (const m of await progresAnak(db, id)) p.set(m.misi, { selesai: m.langkah === "selesai", skor: m.skor_cek });
  }
  if (!user) for (const x of bacaMis(getCookie(c, COOKIE_MIS))) p.set(kunciMisi(x.materi, x.set), { selesai: true, skor: x.skor });
  for (const e of bacaBuku(getCookie(c, COOKIE_BUKU)).filter((x) => x.t >= sejak).reverse()) {
    const l = p.get(e.k); p.set(e.k, e.j === "C" ? { selesai: true, skor: e.v } : l ?? { selesai: false, skor: null });
  }
  return { p, nama, tamu: !!db && !user };
}
// Setelah masuk ulang, pilihan profil anak hilang: pilih otomatis profil pertama milik wali ini, lalu muat ulang halaman.
app.use("/app/*", async (c, next) => {
  const db = c.env?.DB;
  if (c.req.method === "GET" && /^\/app\/(peta|tempat|latihan|tryout|misi|kelas|buku)(\/|$)/.test(c.req.path) && db && getCookie(c, "sesi") && !getCookie(c, "anak")) {
    const user = await bacaSesi(db, getCookie(c, "sesi"), Date.now()), a = user && (await daftarAnak(db, user.id))[0];
    if (a) { setCookie(c, "anak", `${a.id}.${Date.now()}`, { path: "/", secure: new URL(c.req.url).protocol === "https:", sameSite: "Lax", maxAge: 30 * 86400 }); return c.redirect(c.req.url, 302); }
  }
  await next();
});
// Beranda: satu untuk keluarga (sudah masuk), atau ringkasan di perangkat ini bagi tamu.
app.get("/app", async (c) => {
  const k = await berandaKeluarga(c); if (k) return c.html(k);
  const { p } = await progres(c), sel = c.env?.DB ? (await riwayatTamu(c)).filter((x) => x.skor !== null) : [];
  return c.html(beranda(p, Date.now(), { misi: misiSelesai(p), tryout: sel.length, tinggi: sel.length ? Math.max(...sel.map((x) => x.skor!)) : null }));
});
app.get("/app/peta", async (c) => { const { p, nama } = await progres(c); return c.html(peta(p, c.req.query("lihat") === "daftar" ? "daftar" : c.req.query("mapel") === "bi" ? "bi" : "mtk", nama)); });
// Tamu hanya bisa mengerjakan misi di MISI_TAMU. Tanpa database tidak ada cara masuk, jadi semua terbuka.
app.use("/app/*", async (c, next) => {
  const db = c.env?.DB, k = misiDariAlamat(c.req.path);
  if (db && k && !MISI_TAMU.has(k) && !(await bacaSesi(db, getCookie(c, "sesi"), Date.now()))) return c.redirect("/masuk?ke=misi", 302);
  await next();
});
pasangLatihanSoal(app, progres);
pasangMateri(app);
pasangGuru(app);
pasangTes(app);
pasangKomunitas(app);
pasangUlasan(app);
pasangAdmin(app);

// ---- Tahap 2: alur belajar satu misi (tanpa JavaScript; kunci dipakai di server) ----
const int = (v: string | undefined, min: number, max: number): number | null => { if (v === undefined || !/^\d{1,3}$/.test(v)) return null; const n = Number(v); return n >= min && n <= max ? n : null; };
const simpan = (c: Context, e: Parameters<typeof tambahCatatan>[1]) => {
  const lama = bacaBuku(getCookie(c, COOKIE_BUKU));
  setCookie(c, COOKIE_BUKU, tulisBuku(tambahCatatan(lama, e)), { path: "/", maxAge: 31536000, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
};
pasangKampung(app, { simpan, baca: (c) => bacaBuku(getCookie(c, COOKIE_BUKU)) });
app.get("/app/misi/:kode", (c) => { const m = misiByKode(c.req.param("kode")); return m ? c.html(misiAwal(m)) : c.redirect("/app/peta", 302); });
app.get("/app/misi/:kode/materi", (c) => { const m = misiByKode(c.req.param("kode")); return m ? c.html(misiMateri(m)) : c.redirect("/app/peta", 302); });
app.get("/app/misi/:kode/contoh", (c) => { const m = misiByKode(c.req.param("kode")); return m ? c.html(misiContoh(m)) : c.redirect("/app/peta", 302); });
app.get("/app/misi/:kode/latihan/:n", (c) => {
  const m = misiByKode(c.req.param("kode")); if (!m) return c.redirect("/app/peta", 302);
  const n = int(c.req.param("n"), 1, m.latihan.length); if (n === null) return c.redirect(`/app/misi/${m.kode}/latihan/1`, 302);
  return c.html(misiLatihan(m, n, int(c.req.query("h"), 0, 3) ?? 0));
});
app.get("/app/misi/:kode/latihan/:n/periksa", (c) => {
  const m = misiByKode(c.req.param("kode")); if (!m) return c.redirect("/app/peta", 302);
  const n = int(c.req.param("n"), 1, m.latihan.length); if (n === null) return c.redirect(`/app/misi/${m.kode}/latihan/1`, 302);
  const b = m.latihan[n - 1], pilih = int(c.req.query("pilih"), 0, b.opts.length - 1), h = int(c.req.query("h"), 0, 3) ?? 0;
  if (pilih === null) return c.redirect(`/app/misi/${m.kode}/latihan/${n}?h=${h}`, 302);
  simpan(c, { t: Date.now(), k: m.kode, j: "L", i: b.id, v: pilih === b.ans ? 1 : 0, m: h === 0 ? "m" : "d" });
  return c.html(misiPeriksa(m, n, pilih, h));
});
app.get("/app/misi/:kode/cek", (c) => { const m = misiByKode(c.req.param("kode")); return m ? c.html(misiCek(m)) : c.redirect("/app/peta", 302); });
app.get("/app/misi/:kode/hasil", (c) => {
  const m = misiByKode(c.req.param("kode")); if (!m) return c.redirect("/app/peta", 302);
  const jawab = m.cek.map((b, i) => int(c.req.query(`a${i + 1}`), 0, b.opts.length - 1));
  if (jawab.some((x) => x === null)) return c.redirect(`/app/misi/${m.kode}/cek`, 302);
  const h = hitungCek(m, jawab as number[]);
  simpan(c, { t: Date.now(), k: m.kode, j: "C", i: `${m.kode}-C`, v: h.skor, m: "m" });
  return c.html(misiHasil(m, h));
});
app.get("/app/buku", (c) => c.html(bukuUlanganku(bacaBuku(getCookie(c, COOKIE_BUKU)))));
app.get("/app/buku/hapus", (c) => { deleteCookie(c, COOKIE_BUKU, { path: "/" }); return c.redirect("/app/buku", 302); });
pasangTryout(app);
pasangAkun(app);

app.route("/", ikon);
app.get("/js/waktu.js", (c) => c.body(UJIAN_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" }));
app.get("/privasi", (c) => c.html(privasi(), 200, noindexIfPreview(new URL(c.req.url).host, c.env)));
app.get("/tentang", (c) => c.html(tentang(), 200, noindexIfPreview(new URL(c.req.url).host, c.env)));
pasangKlik(app);
app.get("/traktir", (c) => c.html(traktir(), 200, noindexIfPreview(new URL(c.req.url).host, c.env)));
app.get("/img/qris.jpg", (c) => c.body(qris, 200, { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" }));
app.get("/ketentuan", (c) => c.html(ketentuan(), 200, noindexIfPreview(new URL(c.req.url).host, c.env)));
app.get("/js/sinkron.js", (c) => c.body(SINKRON_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" }));
app.get("/robots.txt", (c) => c.text(`User-agent: *\nAllow: /\nDisallow: /app\n\nSitemap: ${(c.env.SITE_URL ?? SITE).replace(/\/$/, "")}/sitemap.xml\n`));
app.get("/sitemap.xml", (c) => c.body(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${(c.env.SITE_URL ?? SITE).replace(/\/$/, "")}/</loc></url></urlset>`, 200, { "Content-Type": "application/xml; charset=utf-8" }));
// Gambar dilayani oleh Static Assets sebelum sampai ke sini; yang tidak ada di public/img jadi 404 sungguhan.
app.notFound((c) => (new URL(c.req.url).pathname.startsWith("/img/") ? c.text("Tidak ditemukan", 404) : c.redirect("/", 302)));

export default {
  fetch: app.fetch,
  // Cron harian: hapus Tes di kelas yang berumur 90 hari, dan hapus permanen profil anak yang sudah ditandai dihapus lebih dari 30 hari.
  async scheduled(_e: unknown, env: Env) { if (env.DB) { await bersihkanProfilTerhapus(env.DB, Date.now()); await bersihkanTes(env.DB, Date.now()); } },
};

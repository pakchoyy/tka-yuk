// tka-yuk.web.id: Worker terpisah dari CBT Yuk (cbt-yuk.web.id).
// Halaman depan (landing) + aplikasi belajar di /app/* (noindex).
// Gambar ada di public/img (Workers Static Assets), bukan di dalam kode.
import { Hono, type Context, type MiddlewareHandler } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { TEMA } from "./tokens";
import type { Env } from "./env";
import { pasangAkun } from "./akun/rute";
import { pasangLatihanSoal, pasangTryout, UJIAN_JS, WAKTU_JS } from "./tryout/rute";
import { pasangGuru } from "./guru/rute";
import { tampilan } from "./slide/inti";
import { pasangKampung } from "./kampung/rute";
import { pasangAdmin } from "./admin/rute";
import { pasangKomunitas } from "./komunitas/rute";
import { pasangKlik } from "./klik";
import { NAMA_RUANG, adaRuang, pakaiKulit, ruangDari, temaRuang } from "./ruang/kulit";
import { pasangMateri } from "./materi/rute";
import { ketentuan, privasi, tentang, traktir } from "./privasi";
import qris from "./img/qris.jpg";
import { SINKRON_JS } from "./akun/sinkron-klien";
import { AJAKAN_MASUK, AJAKAN_TAMU, landingPage } from "./landing";
import { ikon } from "./ikon";
import tempat from "./img/tempat.webp";
import petaMtk from "./img/peta-mtk.webp";
import petaBi from "./img/peta-bi.webp";
import dunia from "./img/dunia.webp"; // ikut Worker (aturan Data di wrangler.toml), turunan peta tanpa tulisan
import { atur } from "./bayar/inti";
import { SITE, esc } from "./util";
import { AKUN_TAMU, MENU_JS, PEMBUKA, akunMasuk } from "./kepala";
import { bacaSesi } from "./auth/sesi";
import { bolehBaca, bersihkanProfilTerhapus, daftarAnak, progresAnak } from "./akun/repo";
import { beranda, peta } from "./app/screens";
import { LOKASI, type Progres } from "./app/data";
import { riwayat, type Percobaan } from "./tryout/inti";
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
  const tema = temaDipilih(c), gelap = getCookie(c, "mode") === "gelap", token = getCookie(c, "sesi"), db = c.env?.DB;
  const user = db && token ? await bacaSesi(db, token, Date.now()).catch(() => null) : null;
  const { ruang, tetap } = user ? ruangDari(c.req.path, getCookie(c, "ruang")) : { ruang: "anak" as const, tetap: false };
  const app = c.req.path === "/app" || (c.req.path.startsWith("/app/") && !c.req.path.startsWith("/app/admin"));
  const buka = c.req.method === "GET" && c.res.status === 200 && !getCookie(c, "buka") && (c.req.path === "/" || c.req.path === "/masuk" || app);
  if (tema === "teal" && !gelap && !user && !buka) return;
  let html = await c.res.text();
  const warna = (app && user && c.req.path !== "/app/ruang" && temaRuang(ruang)) || tema;
  const atribut = (warna !== "teal" ? ` data-tema="${warna}"` : "") + (gelap ? ' data-mode="gelap"' : "");
  if (atribut) html = html.replace('<html lang="id">', `<html lang="id"${atribut}>`);
  if (gelap) html = html.replace('name="theme-color" content="#FBF3E1"', 'name="theme-color" content="#141F1D"');
  if (user) html = html.replace(AKUN_TAMU, () => akunMasuk(NAMA_RUANG[app ? ruang : adaRuang(getCookie(c, "ruang")) ?? "akun"])).replace(AJAKAN_TAMU[0], AJAKAN_MASUK[0]).replace(AJAKAN_TAMU[1], AJAKAN_MASUK[1]);
  if (app && user && c.req.path !== "/app/ruang") html = pakaiKulit(html, ruang, c.req.path);
  if (buka) html = html.replace(/<body[^>]*>/, (m) => m + PEMBUKA);
  c.res = new Response(html, c.res);
  if (buka) setCookie(c, "buka", "1", { path: "/", sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
  if (app && user && tetap && getCookie(c, "ruang") !== ruang) setCookie(c, "ruang", ruang, { path: "/", maxAge: 31536000, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
});
app.get("/js/menu.js", (c) => c.body(MENU_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }));

app.get("/img/tempat.webp", (c) => c.body(tempat, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/peta-mtk.webp", (c) => c.body(petaMtk, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/peta-bi.webp", (c) => c.body(petaBi, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/img/dunia.webp", (c) => c.body(dunia, 200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800" }));
app.get("/", async (c) => {
  const host = new URL(c.req.url).host;
  // Keterangan Gratis/Pro mengikuti pengaturan admin; bila database tidak terbaca, bagian harga tidak ditampilkan.
  const akses = c.env.DB ? await atur(c.env.DB).catch(() => null) : null;
  const slide = c.env.DB ? await tampilan(c.env.DB).catch(() => undefined) : undefined;
  return c.html(landingPage(c.env.SITE_URL ?? SITE, akses, slide), 200, { "Cache-Control": "private, no-cache", ...noindexIfPreview(host, c.env) });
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
// Progres misi: dari akun anak yang dipakai (bila ada), ditambah catatan perangkat yang belum sempat terkirim.
async function progres(c: Context<{ Bindings: Env }>): Promise<{ p: Progres; nama?: string }> {
  const p: Progres = new Map(); let nama: string | undefined, sejak = 0;
  const db = c.env?.DB, user = db && await bacaSesi(db, getCookie(c, "sesi"), Date.now());
  const [id, t] = (getCookie(c, "anak") ?? "").split(".");
  if (db && user && id && await bolehBaca(db, user.id, id)) {
    nama = (await daftarAnak(db, user.id)).find((a) => a.id === id)?.nama_panggilan; sejak = Number(t) || 0;
    for (const m of await progresAnak(db, id)) p.set(m.misi, { selesai: m.langkah === "selesai", skor: m.skor_cek });
  }
  for (const e of bacaBuku(getCookie(c, COOKIE_BUKU)).filter((x) => x.t >= sejak).reverse()) {
    const l = p.get(e.k); p.set(e.k, e.j === "C" ? { selesai: true, skor: e.v } : l ?? { selesai: false, skor: null });
  }
  return { p, nama };
}
// Setelah masuk ulang, pilihan profil anak hilang: pilih otomatis profil pertama milik wali ini, lalu muat ulang halaman.
app.use("/app/*", async (c, next) => {
  const db = c.env?.DB;
  if (c.req.method === "GET" && /^\/app(\/(peta|latihan|tryout|misi|kelas|buku)(\/|$)|$)/.test(c.req.path) && db && getCookie(c, "sesi") && !getCookie(c, "anak")) {
    const user = await bacaSesi(db, getCookie(c, "sesi"), Date.now()), a = user && (await daftarAnak(db, user.id))[0];
    if (a) { setCookie(c, "anak", `${a.id}.${Date.now()}`, { path: "/", secure: new URL(c.req.url).protocol === "https:", sameSite: "Lax", maxAge: 30 * 86400 }); return c.redirect(c.req.url, 302); }
  }
  await next();
});
// Ringkasan kemajuan di Dasbor: misi dan tryout dari akun anak yang dipakai, atau dari perangkat bagi tamu.
app.use("/app", async (c, next) => {
  await next();
  if (c.req.path !== "/app" || c.req.method !== "GET" || !c.res.headers.get("content-type")?.includes("text/html")) return;
  const h = await c.res.text(); if (!h.includes("<!--RINGKAS-->")) { c.res = new Response(h, c.res); return; }
  const { p, nama } = await progres(c), kode = LOKASI.filter((l) => l.kode).map((l) => l.kode!);
  const misi = kode.filter((k) => p.get(k)?.selesai).length;
  let r: Percobaan[] = [];
  const db = c.env?.DB, user = db && await bacaSesi(db, getCookie(c, "sesi"), Date.now()), id = (getCookie(c, "anak") ?? "").split(".")[0];
  if (db && user && id && await bolehBaca(db, user.id, id)) r = await riwayat(db, id); else if (!user) r = await riwayatTamu(c);
  const sel = r.filter((x) => x.skor !== null), maks = sel.length ? Math.max(...sel.map((x) => x.skor!)) : null, akhir = sel[0]?.skor ?? null;
  const ub = (n: string | number, l: string, w: string) => `<li style="--w:${w}"><b>${n}</b><span>${l}</span></li>`;
  const html = `<style>.ringkas{list-style:none;margin:0 0 16px;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.ringkas li{padding:14px;border-radius:18px;background:var(--w);color:#1F3B36}.ringkas b{display:block;font-size:28px;line-height:1.1;font-weight:900}.ringkas span{font-size:14px;font-weight:700}@media(min-width:640px){.ringkas{grid-template-columns:repeat(4,1fr)}}</style><h2>Kemajuan${nama ? ` ${esc(nama)}` : user ? "" : " di perangkat ini"}</h2><ul class="ringkas">${ub(`${misi}/${kode.length}`, "Misi selesai", "#CFEFE0")}${ub(sel.length, "Tryout selesai", "#FFE9A8")}${ub(maks ?? "–", "Skor tryout tertinggi", "#BFE0FF")}${ub(akhir ?? "–", "Skor tryout terakhir", "#FFC9D9")}</ul>${user && !nama ? `<p class="small muted" style="margin-top:-8px">Pilih profil anak untuk melihat kemajuannya.</p>` : ""}`;
  c.res = new Response(h.replace("<!--RINGKAS-->", html), c.res);
});
app.get("/app", async (c) => { const { p, nama } = await progres(c); return c.html(beranda(p, nama)); });
app.get("/app/peta", async (c) => c.html(peta((await progres(c)).p, c.req.query("lihat") === "daftar" ? "daftar" : c.req.query("mapel") === "bi" ? "bi" : "mtk")));
pasangLatihanSoal(app);
pasangMateri(app);
pasangGuru(app);
pasangKomunitas(app);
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
  // Cron harian: hapus permanen profil anak yang sudah ditandai dihapus lebih dari 30 hari.
  async scheduled(_e: unknown, env: Env) { if (env.DB) await bersihkanProfilTerhapus(env.DB, Date.now()); },
};

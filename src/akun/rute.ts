// Rute akun TKA Yuk. Semua rute menolak dengan ramah bila D1 belum terpasang (versi pratinjau saat ini).
import type { Context, Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, buatSesi, cabutSemua, cabutSesi, csrfDari, idBaru, upsertPengguna, type Pengguna } from "../auth/sesi";
import { bersihkanProfilTerhapus, buatAnak, bolehBaca, daftarAnak, hapusAnak, periksaKiriman, progresAnak, simpanKiriman, simpanMisi } from "./repo";
import { kontakDari, simpanKontak } from "./kontak";
import { mulaiGoogle, selesaiGoogle } from "../auth/google";
import { layarGoogleGagal, layarGoogleBelum, layarImpor, layarMasuk, layarProfil } from "./layar";
import { COOKIE_BUKU, bacaBuku } from "../app/buku";
import { hapusTamu, tryoutTamuSelesai } from "../tryout/tamu";
import { MASA_SESI } from "../auth/sesi";
import { COOKIE_MIS, bacaMis, kunciMisi } from "../app/data";
import { PAKET, namaPaket, riwayat, pembaca } from "../tryout/inti";
import { tambahMateri, type PerMateri } from "../tryout/analisis";
import { adaRuang, berandaRuang } from "../ruang/kulit";
import { layarOrtu, type RingkasAnak } from "../ruang/ortu";
import { sudahUlas } from "../ulasan";
import { kelasAnak } from "../guru/repo";
import { LOKASI, statusLokasi, type Progres } from "../app/data";

const PESAN: Record<string, string> = { penuh: "Sudah 5 profil. Hapus satu untuk menambah.", nama: "Nama panggilan belum sesuai (1 sampai 30 huruf).", impor: "Hasil belajar berhasil dipindahkan." };

type C = Context<{ Bindings: Env }>;
const COOKIE_SESI = "sesi";
const COOKIE_OAUTH = "oauth";
// Profil anak yang dipakai di perangkat ini: "<id>.<sejak>". Bisa dibaca skrip sinkron; hak tetap diperiksa di server.
const COOKIE_ANAK = "anak";
const pakaiAnak = (c: C, id: string) => setCookie(c, COOKIE_ANAK, `${id}.${Date.now()}`, { path: "/", secure: aman(c), sameSite: "Lax", maxAge: MASA_SESI / 1000 });
const anakDipakai = (c: C) => (getCookie(c, COOKIE_ANAK) ?? "").split(".")[0];
const aman = (c: C) => new URL(c.req.url).protocol === "https:";
export const temaCookie = (c: C) => getCookie(c, "tema") ?? "teal";

async function muat(c: C): Promise<{ db: D1Database; user: Pengguna | null; token?: string; csrf: string }> {
  const db = c.env.DB!; const token = getCookie(c, COOKIE_SESI);
  const user = await bacaSesi(db, token, Date.now());
  return { db, user, token, csrf: user && token ? await csrfDari(token) : "" };
}
// Tolak permintaan lintas asal dan token CSRF yang salah.
function asalSama(c: C): boolean { const o = c.req.header("origin"); return !o || o === new URL(c.req.url).origin; }
const tanpaDb = (c: C) => c.text("Akun belum diaktifkan", 503);
const ke = (c: C, url: string) => c.redirect(url, 302);

// Tujuan setelah masuk: daftar tetap, jadi tidak bisa dipakai mengalihkan ke situs lain.
const TUJUAN: Record<string, string> = { ortu: "/app", guru: "/app/guru", kelas: "/app/kelas", info: "/app/info", diskusi: "/app/diskusi", kendala: "/app/diskusi?ruang=kendala", paket: "/app/paket", tryout: "/app/tryout", ulasan: "/app/ulasan", peta: "/app/peta", misi: "/app/peta" };
const tujuan = (c: C, k: string | undefined) => (k && Object.hasOwn(TUJUAN, k) ? TUJUAN[k] : berandaRuang(adaRuang(getCookie(c, "ruang")) ?? "keluarga"));
const setelahMasuk = (c: C) => { const t = tujuan(c, getCookie(c, "ke")); deleteCookie(c, "ke", { path: "/" }); return t; };
async function masukkan(c: C, userId: string, now: number) {
  const token = await buatSesi(c.env.DB!, userId, c.req.header("user-agent") ?? "", now);
  deleteCookie(c, "lihat", { path: "/" });
  setCookie(c, COOKIE_SESI, token, { path: "/", httpOnly: true, secure: aman(c), sameSite: "Lax", maxAge: MASA_SESI / 1000 });
}

// Beranda keluarga: hasil setiap anak, mulai belajar, dan kelasnya. null bila belum masuk.
export async function berandaKeluarga(c: C): Promise<string | null> {
  if (!c.env?.DB) return null;
  const m = await muat(c); if (!m.user) return null;
  const baca = await pembaca(m.db);
  const anak: RingkasAnak[] = await Promise.all((await daftarAnak(m.db, m.user.id)).map(async (a) => {
    const [misi, r, kls] = await Promise.all([progresAnak(m.db, a.id), riwayat(m.db, a.id), kelasAnak(m.db, a.id)]), sel = r.filter((x) => x.skor !== null), materi: PerMateri = new Map();
    for (const t of sel.slice(0, 10)) tambahMateri(baca, t, materi);
    const p: Progres = new Map(misi.map((x) => [x.misi, { selesai: x.langkah === "selesai", skor: x.skor_cek }]));
    return { ...a, kini: LOKASI.find((l) => statusLokasi(l, p) !== "selesai") ?? LOKASI[0], kelas: kls.map((k) => ({ nama: k.nama, guru: k.guru })), misi: misi.filter((x) => x.langkah === "selesai").length, tryout: sel.length, akhir: sel[0]?.skor ?? null, akhirNama: sel[0] && PAKET.has(sel[0].paket) ? namaPaket(sel[0].paket) : "", tinggi: sel.length ? Math.max(...sel.map((x) => x.skor!)) : null, materi };
  }));
  const p = c.req.query("p") ?? "";
  return layarOrtu({ now: Date.now(), pakai: (getCookie(c, COOKIE_ANAK) ?? "").split(".")[0], ulas: anak.some((a) => a.misi || a.tryout) && !(await sudahUlas(m.db, m.user.id)), anak, csrf: m.csrf, tamu: bacaBuku(getCookie(c, COOKIE_BUKU)).length + bacaMis(getCookie(c, COOKIE_MIS)).length + (await tryoutTamuSelesai(c)).length, pesan: Object.hasOwn(PESAN, p) ? PESAN[p] : "" });
}

export function pasangAkun(app: Hono<{ Bindings: Env }>) {
  // Pembatas percobaan login per alamat IP (binding BATAS_MASUK di wrangler.toml).
  app.use("/auth/*", async (c, next) => {
    const b = c.env?.BATAS_MASUK;
    if (b && !(await b.limit({ key: c.req.header("cf-connecting-ip") ?? "lokal" })).success) return c.text("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.", 429);
    await next();
  });
  app.get("/masuk", async (c) => {
    const k = c.req.query("ke") ?? "", ada = Object.hasOwn(TUJUAN, k);
    if (c.env.DB && (await muat(c)).user) return ke(c, tujuan(c, k));
    if (ada) setCookie(c, "ke", k, { path: "/", maxAge: 900, sameSite: "Lax", httpOnly: true, secure: new URL(c.req.url).protocol === "https:" }); else deleteCookie(c, "ke", { path: "/" });
    return c.html(layarMasuk(!!c.env.DB, c.env.DEV_LOGIN === "1", k), 200, { "X-Robots-Tag": "noindex" });
  });
  const noindex = { "X-Robots-Tag": "noindex" };
  const siapGoogle = (c: C) => !!(c.env.DB && c.env.GOOGLE_CLIENT_ID && c.env.GOOGLE_CLIENT_SECRET);
  const redirectUri = (c: C) => `${new URL(c.req.url).origin}/auth/google/callback`;
  app.get("/auth/google", async (c) => {
    if (!siapGoogle(c)) return c.html(layarGoogleBelum(), 501, noindex);
    const k = c.req.query("ke"); if (k && Object.hasOwn(TUJUAN, k)) setCookie(c, "ke", k, { path: "/", maxAge: 900, sameSite: "Lax", httpOnly: true, secure: aman(c) });
    const g = await mulaiGoogle(c.env.GOOGLE_CLIENT_ID!, redirectUri(c));
    setCookie(c, COOKIE_OAUTH, g.simpan, { path: "/auth", httpOnly: true, secure: aman(c), sameSite: "Lax", maxAge: 600 });
    return ke(c, g.url);
  });
  app.get("/auth/google/callback", async (c) => {
    if (!siapGoogle(c)) return c.html(layarGoogleBelum(), 501, noindex);
    const simpan = getCookie(c, COOKIE_OAUTH) ?? "";
    deleteCookie(c, COOKIE_OAUTH, { path: "/auth" }); // sekali pakai
    const now = Date.now(); let id: string;
    try {
      const i = await selesaiGoogle({ clientId: c.env.GOOGLE_CLIENT_ID!, clientSecret: c.env.GOOGLE_CLIENT_SECRET!, redirectUri: redirectUri(c), code: c.req.query("code") ?? "", state: c.req.query("state") ?? "", simpan, now });
      id = await upsertPengguna(c.env.DB!, i, now);
    } catch (e) {
      const tidakAktif = e instanceof Error && e.message === "akun-tidak-aktif";
      return c.html(layarGoogleGagal(tidakAktif), tidakAktif ? 403 : 400, noindex);
    }
    await masukkan(c, id, now);
    return ke(c, setelahMasuk(c));
  });
  // Masuk uji coba: hanya bila DEV_LOGIN=1 (tidak pernah diatur di produksi); dipakai tes dan pengembangan lokal.
  app.post("/auth/dev", async (c) => {
    if (c.env.DEV_LOGIN !== "1" || !c.env.DB) return c.text("Tidak ditemukan", 404);
    if (!asalSama(c)) return c.text("Ditolak", 403);
    const f = await c.req.parseBody(); const nama = String(f.nama ?? "").trim().slice(0, 40) || "Wali uji";
    const now = Date.now(); let id: string;
    try { id = await upsertPengguna(c.env.DB, { sub: `dev:${nama.toLowerCase()}`, email: "dev@example.invalid", nama }, now); }
    catch (e) { if (e instanceof Error && e.message === "akun-tidak-aktif") return c.text("Akun ini sedang tidak aktif. Hubungi admin.", 403); throw e; }
    // "baru=1" meniru akun baru yang belum mengisi data diri.
    if (f.baru !== "1" && !(await kontakDari(c.env.DB, id))) await simpanKontak(c.env.DB, id, { peran: /guru/i.test(nama) || getCookie(c, "ke") === "guru" ? "guru" : "ortu", wa: "6281200000000", promo: 0 }, now);
    await masukkan(c, id, now);
    return ke(c, setelahMasuk(c));
  });
  const keluar = (semua: boolean) => async (c: C) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const f = await c.req.parseBody();
    if (!asalSama(c) || !m.user || !m.token || f.csrf !== m.csrf) return c.text("Ditolak", 403);
    if (semua) await cabutSemua(m.db, m.user.id); else await cabutSesi(m.db, m.token);
    deleteCookie(c, COOKIE_SESI, { path: "/" });
    deleteCookie(c, COOKIE_ANAK, { path: "/" });
    return ke(c, f.ke === "info" ? "/masuk?ke=info" : "/app/profil");
  };
  app.post("/keluar", keluar(false));
  app.post("/keluar/semua", keluar(true));

  app.get("/app/profil", async (c) => {
    const tema = getCookie(c, "tema") ?? (getCookie(c, "ruang") === "guru" ? "ungu" : "teal"), gelap = getCookie(c, "mode") === "gelap"; 
    if (!c.env.DB) return c.html(layarProfil({ dbAktif: false, devLogin: false, pengguna: null, csrf: "", tema, gelap }));
    const m = await muat(c), kontak = m.user ? await kontakDari(m.db, m.user.id) : undefined;
    return c.html(layarProfil({ dbAktif: true, devLogin: c.env.DEV_LOGIN === "1", pengguna: m.user, csrf: m.csrf, ruang: kontak ? (kontak.peran === "guru" ? "guru" : "keluarga") : adaRuang(getCookie(c, "ruang")) ?? "keluarga", wa: kontak?.wa, tema, gelap }));
  });
  // Alamat lama: dulu ada pilihan ruang dan beranda orang tua tersendiri.
  app.get("/app/ruang", (c) => ke(c, berandaRuang(adaRuang(getCookie(c, "ruang")) ?? "keluarga")));
  app.get("/app/ortu", (c) => ke(c, "/app"));
  app.post("/app/anak", async (c) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const f = await c.req.parseBody();
    if (!asalSama(c) || !m.user || f.csrf !== m.csrf) return c.text("Ditolak", 403);
    const r = await buatAnak(m.db, m.user.id, String(f.nama ?? ""), String(f.avatar ?? "a1"), Date.now());
    if (r.ok && !(await bolehBaca(m.db, m.user.id, anakDipakai(c)))) pakaiAnak(c, r.id);
    return ke(c, r.ok ? (getCookie(c, "kode") ? "/app/kelas" : "/app") : `/app?p=${r.alasan}`);
  });
  app.post("/app/anak/:id/hapus", async (c) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const f = await c.req.parseBody();
    if (!asalSama(c) || !m.user || f.csrf !== m.csrf) return c.text("Ditolak", 403);
    const id = c.req.param("id") ?? "";
    if (!(await hapusAnak(m.db, m.user.id, id, Date.now()))) return c.text("Tidak ditemukan", 404);
    if (anakDipakai(c) === id) deleteCookie(c, COOKIE_ANAK, { path: "/" });
    return ke(c, "/app");
  });
  app.post("/app/anak/:id/pakai", async (c) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const f = await c.req.parseBody();
    if (!asalSama(c) || !m.user || f.csrf !== m.csrf) return c.text("Ditolak", 403);
    const id = c.req.param("id") ?? "";
    if (!(await bolehBaca(m.db, m.user.id, id))) return c.text("Tidak ditemukan", 404);
    pakaiAnak(c, id);
    return ke(c, f.ke === "belajar" ? "/app/peta" : f.ke === "tryout" ? "/app/tryout" : f.ke === "kelas" ? "/app/kelas" : "/app");
  });
  // Data yang dibutuhkan skrip sinkron sebelum mengirim.
  app.get("/app/sinkron", async (c) => {
    c.header("Cache-Control", "no-store");
    if (!c.env.DB || c.env.SYNC_ENABLED === "0") return c.json({ aktif: false });
    const m = await muat(c); const anak = anakDipakai(c);
    if (!m.user || !(await bolehBaca(m.db, m.user.id, anak))) return c.json({ aktif: false });
    return c.json({ aktif: true, anak, csrf: m.csrf });
  });
  // Kiriman ringkasan progres dari klien (model lokal dulu). 202 + ditunda bila sakelar darurat mati.
  app.post("/app/progres", async (c) => {
    if (!c.env.DB) return c.json({ ok: false, alasan: "akun-belum-aktif" }, 503);
    const m = await muat(c);
    if (!asalSama(c) || !m.user || c.req.header("x-csrf") !== m.csrf) return c.json({ ok: false }, 403);
    if (c.env.SYNC_ENABLED === "0") return c.json({ ok: false, ditunda: true }, 202);
    let b: { anak?: string } & Record<string, unknown>;
    try { b = await c.req.json(); } catch { return c.json({ ok: false, alasan: "json" }, 400); }
    if (typeof b.anak !== "string" || !(await bolehBaca(m.db, m.user.id, b.anak))) return c.json({ ok: false }, 404);
    const p = periksaKiriman(b, Date.now()); if (!p.ok) return c.json({ ok: false, alasan: p.alasan }, 400);
    return c.json({ ok: true, ...(await simpanKiriman(m.db, b.anak, p.v, "langsung")) });
  });
  app.get("/app/impor-tamu", async (c) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const n = bacaBuku(getCookie(c, COOKIE_BUKU)).length + bacaMis(getCookie(c, COOKIE_MIS)).length, t = (await tryoutTamuSelesai(c)).length;
    if (!m.user) return ke(c, "/masuk"); const anak = await daftarAnak(m.db, m.user.id);
    return (n || t) && anak.length ? c.html(layarImpor(anak, n, t, m.csrf)) : ke(c, "/app");
  });
  app.post("/app/impor-tamu", async (c) => {
    if (!c.env.DB) return tanpaDb(c);
    const m = await muat(c); const f = await c.req.parseBody();
    if (!asalSama(c) || !m.user || f.csrf !== m.csrf) return c.text("Ditolak", 403);
    const anak = String(f.anak ?? ""); if (f.aksi !== "pindahkan" || !(await bolehBaca(m.db, m.user.id, anak))) return ke(c, "/app");
    const buku = bacaBuku(getCookie(c, COOKIE_BUKU)), tryout = await tryoutTamuSelesai(c);
    if (buku.length) {
      const p = periksaKiriman({ catatan: buku.map((e) => ({ k: e.k, j: e.j, i: e.i, v: e.v, m: e.m, t: e.t })) }, Date.now());
      if (p.ok) { await simpanKiriman(m.db, anak, p.v, "impor_tamu"); deleteCookie(c, COOKIE_BUKU, { path: "/" }); }
    }
    for (const x of bacaMis(getCookie(c, COOKIE_MIS))) await simpanMisi(m.db, anak, kunciMisi(x.materi, x.set), x.skor, Date.now());
    deleteCookie(c, COOKIE_MIS, { path: "/" });
    // Skor tryout tamu dihitung server dari jawaban (kunci tidak pernah di perangkat). Percobaan yang sama tidak dimasukkan dua kali.
    let masuk = 0;
    for (const t of tryout) {
      const ada = (await m.db.prepare("SELECT 1 FROM attempts WHERE learner_id = ? AND paket = ? AND mulai = ?").bind(anak, t.paket, t.mulai).all()).results.length > 0;
      if (!ada) { await m.db.prepare("INSERT INTO attempts (id, learner_id, paket, mulai, tenggat, selesai, benar, skor, jawaban) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(idBaru(), anak, t.paket, t.mulai, t.tenggat, t.selesai, t.benar, t.skor, t.jawaban).all(); masuk++; }
      hapusTamu(c, t.paket);
    }
    await m.db.prepare("INSERT INTO audit_logs (id, user_id, aksi, detail, waktu) VALUES (?, ?, 'impor_tamu', ?, ?)").bind(idBaru(), m.user.id, `${buku.length} catatan, ${masuk} tryout`, Date.now()).all();
    return ke(c, "/app?p=impor");
  });
}
export { bersihkanProfilTerhapus };

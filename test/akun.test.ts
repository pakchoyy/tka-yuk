import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { sha256 } from "../src/auth/sesi.ts";
import { bersihkanProfilTerhapus, periksaKiriman } from "../src/akun/repo.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
type Opt = { cookie?: string; form?: Record<string, string>; json?: unknown; headers?: Record<string, string> };
const mk = (env: Record<string, unknown>) => async (method: string, path: string, o: Opt = {}) => {
  const headers: Record<string, string> = { ...(o.headers ?? {}) };
  if (o.cookie) headers.cookie = o.cookie;
  let body: BodyInit | undefined;
  if (o.form) { body = new URLSearchParams(o.form).toString(); headers["content-type"] = "application/x-www-form-urlencoded"; }
  if (o.json !== undefined) { body = JSON.stringify(o.json); headers["content-type"] = "application/json"; }
  if (method === "POST") headers.origin ??= HOST;
  return app.request(HOST + path, { method, headers, body, redirect: "manual" }, { SITE_URL: "https://tka-yuk.web.id", ...env });
};
const cookieDari = (r: Response, nama: string) => { for (const c of r.headers.getSetCookie?.() ?? []) { const m = c.match(new RegExp(`^${nama}=([^;]*)`)); if (m) return m[1]; } return undefined; };
const csrfDari = (html: string) => html.match(/name="csrf" value="([0-9a-f]+)"/)?.[1] ?? "";

async function masuk(nama = "Bu Ani") {
  const { d1, raw, stats } = fakeTkaDb();
  const r = mk({ DB: d1, DEV_LOGIN: "1" });
  const res = await r("POST", "/auth/dev", { form: { nama } });
  const sesi = cookieDari(res, "sesi")!;
  const cookie = `sesi=${sesi}`;
  const csrf = csrfDari(await (await r("GET", "/app/profil", { cookie })).text());
  return { d1, raw, stats, r, res, sesi, cookie, csrf };
}
const tambah = (x: Awaited<ReturnType<typeof masuk>>, nama: string, csrf = x.csrf) => x.r("POST", "/app/anak", { cookie: x.cookie, form: { nama, csrf, avatar: "a1" } });

test("tka akun: migrasi naik membuat semua tabel, migrasi turun menghapusnya", () => {
  const db = new DatabaseSync(":memory:"); db.exec("PRAGMA foreign_keys=ON");
  db.exec(readFileSync(new URL("../db/migrations/0001_akun.sql", import.meta.url), "utf8"));
  const nama = () => (db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all() as Array<{ name: string }>).map((x) => x.name).sort();
  assert.deepEqual(nama(), ["audit_logs", "guardian_links", "learner_profiles", "mission_progress", "notebook_entries", "sessions", "user_roles", "users"]);
  db.exec(readFileSync(new URL("../db/migrations/0001_akun.down.sql", import.meta.url), "utf8"));
  assert.deepEqual(nama(), []);
});

test("tka akun: tanpa database terpasang (pratinjau sekarang) semua rute akun menolak ramah dan masuk uji coba mati", async () => {
  const r = mk({});
  const p = await (await r("GET", "/app/profil")).text(); assert.ok(p.includes("Akun belum aktif"));
  assert.equal((await r("POST", "/app/anak", { form: { nama: "A", csrf: "x" } })).status, 503);
  assert.equal((await r("POST", "/app/progres", { json: {} })).status, 503);
  assert.equal((await r("POST", "/auth/dev", { form: { nama: "x" } })).status, 404);
  assert.equal((await r("GET", "/auth/google")).status, 501);
  assert.ok((await (await r("GET", "/masuk")).text()).includes("belum diaktifkan"));
});

test("tka akun: masuk uji coba hanya bila DEV_LOGIN=1; cookie HttpOnly; yang disimpan hanya hash token", async () => {
  const { d1 } = fakeTkaDb();
  assert.equal((await mk({ DB: d1 })("POST", "/auth/dev", { form: { nama: "x" } })).status, 404, "tanpa DEV_LOGIN harus 404");
  const x = await masuk();
  assert.equal(x.res.status, 302);
  const sc = (x.res.headers.getSetCookie?.() ?? []).find((c) => c.startsWith("sesi="))!;
  assert.ok(/HttpOnly/i.test(sc) && /SameSite=Lax/i.test(sc) && /Path=\//.test(sc));
  const baris = x.raw.prepare("SELECT token_hash FROM sessions").all() as Array<{ token_hash: string }>;
  assert.equal(baris.length, 1); assert.equal(baris[0].token_hash, await sha256(x.sesi)); assert.notEqual(baris[0].token_hash, x.sesi);
  assert.ok((await (await x.r("GET", "/app/profil", { cookie: x.cookie })).text()).includes("Halo, Bu Ani"));
  assert.ok(!(await (await x.r("GET", "/app/profil")).text()).includes("Halo, Bu Ani"), "tanpa cookie tidak dikenali");
});

test("tka akun: CSRF dan asal permintaan diperiksa di semua POST", async () => {
  const x = await masuk();
  assert.equal((await tambah(x, "Dika", "salah")).status, 403);
  assert.equal((await x.r("POST", "/app/anak", { cookie: x.cookie, form: { nama: "Dika", csrf: x.csrf }, headers: { origin: "https://evil.example" } })).status, 403);
  assert.equal((await x.r("POST", "/app/anak", { form: { nama: "Dika", csrf: x.csrf } })).status, 403, "tanpa sesi");
  assert.equal((await x.r("POST", "/keluar", { cookie: x.cookie, form: { csrf: "salah" } })).status, 403);
  assert.equal((await x.r("POST", "/app/progres", { cookie: x.cookie, json: { anak: "x" } })).status, 403, "tanpa header x-csrf");
  assert.equal((await tambah(x, "Dika")).status, 302);
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM learner_profiles").get() as { n: number }).n, 1);
});

test("tka akun: satu wali maksimal 5 profil anak (atomik), nama divalidasi, profil terhapus tidak dihitung", async () => {
  const x = await masuk();
  for (const n of ["", "x".repeat(31), "<b>Dika</b>", "   "]) assert.match((await tambah(x, n)).headers.get("location") ?? "", /p=nama/, `nama ${JSON.stringify(n)}`);
  // 8 permintaan bersamaan: tepat 5 yang berhasil
  await Promise.all(Array.from({ length: 8 }, (_, i) => tambah(x, `Anak${i}`)));
  const jumlah = () => (x.raw.prepare("SELECT COUNT(*) n FROM learner_profiles l JOIN guardian_links g ON g.learner_id=l.id WHERE l.dihapus_pada IS NULL").get() as { n: number }).n;
  assert.equal(jumlah(), 5);
  assert.match((await tambah(x, "Keenam")).headers.get("location") ?? "", /p=penuh/);
  const id = (x.raw.prepare("SELECT id FROM learner_profiles LIMIT 1").get() as { id: string }).id;
  assert.equal((await x.r("POST", `/app/anak/${id}/hapus`, { cookie: x.cookie, form: { csrf: x.csrf } })).status, 302);
  assert.equal(jumlah(), 4);
  assert.equal((await tambah(x, "Pengganti")).headers.get("location"), "/app/profil");
  assert.equal(jumlah(), 5);
  assert.ok((x.raw.prepare("SELECT COUNT(*) n FROM audit_logs WHERE aksi='hapus_profil'").get() as { n: number }).n === 1);
});

test("tka akun: matriks akses (wali lain, tanpa sesi, sesi dicabut atau kedaluwarsa, akun ditangguhkan)", async () => {
  const a = await masuk("Wali A");
  await tambah(a, "AnakA");
  const idA = (a.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id;
  // wali B di database yang sama
  const rb = mk({ DB: a.d1, DEV_LOGIN: "1" });
  const sesB = cookieDari(await rb("POST", "/auth/dev", { form: { nama: "Wali B" } }), "sesi")!; const cb = `sesi=${sesB}`;
  const csrfB = csrfDari(await (await rb("GET", "/app/profil", { cookie: cb })).text());
  const kirim = (cookie: string, csrf: string, anak = idA) => rb("POST", "/app/progres", { cookie, headers: { "x-csrf": csrf }, json: { anak, misi: [{ misi: "MATH-FRAC-01", langkah: "materi", t: Date.now() }] } });
  assert.equal((await kirim(cb, csrfB)).status, 404, "wali B tidak boleh menulis ke anak A");
  assert.equal((await rb("POST", `/app/anak/${idA}/hapus`, { cookie: cb, form: { csrf: csrfB } })).status, 404);
  assert.ok(!(await (await rb("GET", "/app/profil", { cookie: cb })).text()).includes("AnakA"));
  assert.equal((await kirim(a.cookie, a.csrf)).status, 200);
  // sesi kedaluwarsa dan dicabut
  a.raw.prepare("UPDATE sessions SET kedaluwarsa = 1 WHERE token_hash = ?").run(await sha256(a.sesi));
  assert.equal((await kirim(a.cookie, a.csrf)).status, 403);
  // akun ditangguhkan: sesi B tidak berlaku lagi
  a.raw.prepare("UPDATE users SET status='ditangguhkan' WHERE nama='Wali B'").run();
  assert.equal((await kirim(cb, csrfB)).status, 403);
  // masuk lagi saat ditangguhkan ditolak (tidak ada sesi baru)
  const n0 = (a.raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n;
  assert.equal((await rb("POST", "/auth/dev", { form: { nama: "Wali B" } })).status, 403, "login ulang akun ditangguhkan ditolak ramah");
  assert.equal((a.raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n, n0);
});

test("tka akun: keluar menghapus sesi; keluar dari semua perangkat menghapus semua sesi pengguna", async () => {
  const x = await masuk();
  const kedua = cookieDari(await x.r("POST", "/auth/dev", { form: { nama: "Bu Ani" } }), "sesi")!;
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n, 2);
  await x.r("POST", "/keluar", { cookie: x.cookie, form: { csrf: x.csrf } });
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n, 1);
  const c2 = `sesi=${kedua}`; const csrf2 = csrfDari(await (await x.r("GET", "/app/profil", { cookie: c2 })).text());
  await x.r("POST", "/keluar/semua", { cookie: c2, form: { csrf: csrf2 } });
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n, 0);
});

test("tka akun: kiriman progres idempoten, langkah hanya maju, skor terbaru, validasi ketat, sakelar darurat", async () => {
  const x = await masuk(); await tambah(x, "Dika");
  const id = (x.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id;
  const t = Date.now(); const H = { "x-csrf": x.csrf };
  const kirim = (b: unknown) => x.r("POST", "/app/progres", { cookie: x.cookie, headers: H, json: b });
  const payload = { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "latihan", t }], catatan: [{ k: "MATH-FRAC-01", j: "L", i: "MATH-FRAC-01-L1", v: 1, m: "m", t }, { k: "MATH-FRAC-01", j: "L", i: "MATH-FRAC-01-L2", v: 0, m: "d", t: t + 1 }] };
  const r1 = await (await kirim(payload)).json() as { ok: boolean; catatanBaru: number };
  assert.deepEqual([r1.ok, r1.catatanBaru], [true, 2]);
  assert.equal(((await (await kirim(payload)).json()) as { catatanBaru: number }).catatanBaru, 0, "kirim ulang tidak menggandakan");
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM notebook_entries").get() as { n: number }).n, 2);
  await kirim({ anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "materi", t: t + 5 }] });
  const lang = () => ({ ...(x.raw.prepare("SELECT langkah, skor_cek FROM mission_progress").get() as { langkah: string; skor_cek: number | null }) });
  assert.equal(lang().langkah, "latihan", "langkah tidak mundur");
  await kirim({ anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "selesai", skor_cek: 67, t: t + 10 }] });
  await kirim({ anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "selesai", skor_cek: 33, t: t + 2 }] });
  assert.deepEqual(lang(), { langkah: "selesai", skor_cek: 67 }, "skor lama tidak menimpa skor yang lebih baru");
  for (const buruk of [{ anak: id, misi: [{ misi: "TIDAK-ADA", langkah: "materi", t }] }, { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "lompat", t }] }, { anak: id, catatan: Array.from({ length: 61 }, (_, i) => ({ k: "MATH-FRAC-01", j: "L", i: `x${i}`, v: 1, m: "m", t: t + i })) }, { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "cek", skor_cek: 101, t }] }, { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "cek", t: t + 9e9 }] }, { anak: id, catatan: [{ k: "MATH-FRAC-01", j: "X", i: "a", v: 1, m: "m", t }] }])
    assert.equal((await kirim(buruk)).status, 400, JSON.stringify(buruk).slice(0, 60));
  assert.equal((await x.r("POST", "/app/progres", { cookie: x.cookie, headers: H, form: { a: "1" } })).status, 400);
  assert.equal(periksaKiriman(null, t).ok, false);
  // sakelar darurat: tidak ada penulisan sama sekali
  const rOff = mk({ DB: x.d1, DEV_LOGIN: "1", SYNC_ENABLED: "0" });
  const sebelum = x.stats.writes;
  const off = await rOff("POST", "/app/progres", { cookie: x.cookie, headers: H, json: { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "selesai", t: t + 99 }] } });
  assert.equal(off.status, 202); assert.deepEqual(await off.json(), { ok: false, ditunda: true }); assert.equal(x.stats.writes, sebelum);
});

test("tka akun: anggaran tulis (satu misi = 1 baris progres + catatannya; sesi diperpanjang paling sekali per jam)", async () => {
  const x = await masuk(); await tambah(x, "Dika");
  const id = (x.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id; const t = Date.now();
  const w0 = x.stats.writes;
  const catatan = Array.from({ length: 5 }, (_, i) => ({ k: "MATH-FRAC-01", j: "L", i: `b${i}`, v: 1, m: "m", t: t + i }));
  await x.r("POST", "/app/progres", { cookie: x.cookie, headers: { "x-csrf": x.csrf }, json: { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "selesai", skor_cek: 100, t }], catatan } });
  assert.equal(x.stats.writes - w0, 6, "1 progres + 5 catatan");
  const w1 = x.stats.writes;
  for (let i = 0; i < 5; i++) await x.r("GET", "/app/profil", { cookie: x.cookie });
  assert.equal(x.stats.writes, w1, "membaca halaman berulang dalam satu jam tidak menulis ke database");
  x.raw.prepare("UPDATE sessions SET terakhir_dipakai = ?").run(Date.now() - 2 * 3600_000);
  const w2 = x.stats.writes; await x.r("GET", "/app/profil", { cookie: x.cookie });
  assert.equal(x.stats.writes - w2, 1, "setelah lewat sejam: satu perpanjangan sesi");
});

test("tka akun: impor catatan tamu hanya setelah dikonfirmasi, sekali jalan, tidak menggandakan, cookie dikosongkan", async () => {
  const x = await masuk(); await tambah(x, "Dika");
  const id = (x.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id; const t = Date.now();
  const buku = encodeURIComponent(JSON.stringify([{ t, k: "MATH-FRAC-01", j: "L", i: "MATH-FRAC-01-L1", v: 1, m: "m" }, { t: t + 1, k: "MATH-FRAC-01", j: "C", i: "MATH-FRAC-01-C", v: 67, m: "m" }]));
  const ck = `${x.cookie}; buku=${buku}`;
  assert.ok((await (await x.r("GET", "/app/profil", { cookie: ck })).text()).includes("Pindahkan hasil belajar"));
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM notebook_entries").get() as { n: number }).n, 0, "tidak otomatis");
  assert.ok((await (await x.r("GET", "/app/impor-tamu", { cookie: ck })).text()).includes("Pindahkan"));
  assert.equal((await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: "salah", anak: id, aksi: "pindahkan" } })).status, 403);
  const r = await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: x.csrf, anak: id, aksi: "pindahkan" } });
  assert.match(r.headers.get("location") ?? "", /p=impor/);
  assert.match((r.headers.getSetCookie?.() ?? []).join(";"), /buku=;|buku=.*Max-Age=0/i);
  assert.deepEqual((x.raw.prepare("SELECT DISTINCT asal FROM notebook_entries").all() as Array<{ asal: string }>).map((r) => r.asal), ["impor_tamu"]);
  await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: x.csrf, anak: id, aksi: "pindahkan" } });
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM notebook_entries").get() as { n: number }).n, 2, "impor ulang tidak menggandakan");
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM audit_logs WHERE aksi='impor_tamu'").get() as { n: number }).n, 2);
  // anak orang lain tidak bisa dijadikan tujuan impor
  assert.match((await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: x.csrf, anak: "bukan-milikku", aksi: "pindahkan" } })).headers.get("location") ?? "", /\/app\/profil$/);
});

test("tka akun: hasil tryout tamu ikut dipindah ke profil anak, sekali saja, cookie dikosongkan", async () => {
  const x = await masuk(); await tambah(x, "Dika");
  const id = (x.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id; const m = Date.now() - 600000;
  const ck = `${x.cookie}; tamu-matematika-1=${encodeURIComponent(JSON.stringify({ m, s: m + 300000, j: { n1: 0, n2: 1 } }))}; tamu-matematika-2=${encodeURIComponent(JSON.stringify({ m, j: {} }))}`;
  assert.ok((await (await x.r("GET", "/app/profil", { cookie: ck })).text()).includes("Pindahkan hasil belajar"));
  assert.ok((await (await x.r("GET", "/app/impor-tamu", { cookie: ck })).text()).includes("1</b> hasil tryout"), "yang belum selesai tidak dihitung");
  const r = await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: x.csrf, anak: id, aksi: "pindahkan" } });
  assert.match(r.headers.get("location") ?? "", /p=impor/);
  assert.match((r.headers.getSetCookie?.() ?? []).join(";"), /tamu-matematika-1=;/);
  const a = x.raw.prepare("SELECT paket, mulai, skor FROM attempts WHERE learner_id = ?").all(id) as Array<{ paket: string; mulai: number; skor: number }>;
  assert.equal(a.length, 1); assert.equal(a[0].paket, "matematika-1"); assert.equal(a[0].mulai, m); assert.equal(typeof a[0].skor, "number");
  await x.r("POST", "/app/impor-tamu", { cookie: ck, form: { csrf: x.csrf, anak: id, aksi: "pindahkan" } });
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM attempts").get() as { n: number }).n, 1, "impor ulang tidak menggandakan");
});

test("tka akun: profil terhapus dibersihkan permanen setelah 30 hari bersama progres dan catatannya", async () => {
  const x = await masuk(); await tambah(x, "Dika");
  const id = (x.raw.prepare("SELECT id FROM learner_profiles").get() as { id: string }).id; const t = Date.now();
  await x.r("POST", "/app/progres", { cookie: x.cookie, headers: { "x-csrf": x.csrf }, json: { anak: id, misi: [{ misi: "MATH-FRAC-01", langkah: "materi", t }], catatan: [{ k: "MATH-FRAC-01", j: "L", i: "a", v: 1, m: "m", t }] } });
  await x.r("POST", `/app/anak/${id}/hapus`, { cookie: x.cookie, form: { csrf: x.csrf } });
  assert.equal(await bersihkanProfilTerhapus(x.d1, t + 29 * 86400_000), 0, "belum 30 hari");
  assert.equal(await bersihkanProfilTerhapus(x.d1, t + 31 * 86400_000), 1);
  for (const tb of ["learner_profiles", "mission_progress", "notebook_entries", "guardian_links"]) assert.equal((x.raw.prepare(`SELECT COUNT(*) n FROM ${tb}`).get() as { n: number }).n, 0, tb);
});

test("tka akun: profil dipakai, skrip sinkron hanya untuk wali, /app/sinkron memeriksa hak", async () => {
  const x = await masuk();
  const res = await tambah(x, "Dika");
  const anak = cookieDari(res, "anak")!;
  const id = anak.split(".")[0];
  const ck = `${x.cookie}; anak=${anak}`;
  assert.ok((await (await x.r("GET", "/app/peta", { cookie: ck })).text()).includes("/js/sinkron.js"));
  assert.ok(!(await (await x.r("GET", "/app/peta")).text()).replace('<script src="/js/menu.js" defer></script>', "").replace('<script src="/js/kampung.js" defer></script>', "").includes("<script"), "tamu hanya memuat skrip menu");
  const s = await x.r("GET", "/app/sinkron", { cookie: ck });
  assert.equal(s.headers.get("cache-control"), "no-store");
  assert.deepEqual(await s.json(), { aktif: true, anak: id, csrf: x.csrf });
  assert.deepEqual(await (await x.r("GET", "/app/sinkron", { cookie: `${x.cookie}; anak=lain.1` })).json(), { aktif: false });
  assert.deepEqual(await (await x.r("GET", "/app/sinkron", { cookie: `anak=${anak}` })).json(), { aktif: false });
  assert.equal((await x.r("POST", "/app/anak/bukan-milikku/pakai", { cookie: ck, form: { csrf: x.csrf } })).status, 404);
  const k = await x.r("POST", "/keluar", { cookie: ck, form: { csrf: x.csrf } });
  assert.ok((k.headers.getSetCookie?.() ?? []).some((c) => c.startsWith("anak=;")));
});

test("tka akun: login Google (state, PKCE, nonce, klaim diperiksa; sesi dibuat hanya bila sah)", async () => {
  const { d1, raw } = fakeTkaDb();
  const r = mk({ DB: d1, GOOGLE_CLIENT_ID: "cid", GOOGLE_CLIENT_SECRET: "rahasia-uji" });
  const asli = globalThis.fetch;
  const jalan = async (klaim: Record<string, unknown>, ubahState = false) => {
    const a = await r("GET", "/auth/google");
    const url = new URL(a.headers.get("location")!);
    assert.equal(url.searchParams.get("redirect_uri"), `${HOST}/auth/google/callback`);
    assert.equal(url.searchParams.get("code_challenge_method"), "S256");
    assert.ok(!url.href.includes("rahasia-uji"));
    const isi = { iss: "https://accounts.google.com", aud: "cid", exp: Math.floor(Date.now() / 1000) + 300, nonce: url.searchParams.get("nonce"), sub: "g1", email: "wali@example.invalid", email_verified: true, name: "Bu Sari", ...klaim };
    globalThis.fetch = (async () => Response.json({ id_token: `x.${Buffer.from(JSON.stringify(isi)).toString("base64url")}.y` })) as typeof fetch;
    try { return await r("GET", `/auth/google/callback?code=k&state=${ubahState ? "salah" : url.searchParams.get("state")}`, { cookie: `oauth=${cookieDari(a, "oauth")}` }); }
    finally { globalThis.fetch = asli; }
  };
  const sesi = () => (raw.prepare("SELECT COUNT(*) n FROM sessions").get() as { n: number }).n;
  assert.equal((await jalan({}, true)).status, 400, "state salah");
  for (const k of [{ nonce: "lain" }, { aud: "lain" }, { iss: "https://evil.example" }, { exp: 1 }, { email_verified: false }]) assert.equal((await jalan(k)).status, 400, JSON.stringify(k));
  assert.equal(sesi(), 0);
  const ok = await jalan({});
  assert.equal(ok.headers.get("location"), "/app/profil");
  assert.ok(cookieDari(ok, "sesi"));
  assert.equal(sesi(), 1);
  assert.equal((await r("GET", "/auth/google/callback?code=k&state=x")).status, 400, "tanpa cookie oauth");
  raw.prepare("UPDATE users SET status='ditangguhkan'").run();
  assert.equal((await jalan({})).status, 403);
});

test("tka akun: pembatas login, halaman privasi, dan pembersihan terjadwal", async () => {
  const tolak = mk({ BATAS_MASUK: { limit: async () => ({ success: false }) } });
  assert.equal((await tolak("GET", "/auth/google")).status, 429);
  assert.equal((await tolak("GET", "/privasi")).status, 200);
  const p = await (await mk({})("GET", "/privasi")).text();
  assert.ok(p.includes("DRAF") && p.includes("30 hari"));
  const x = await masuk(); await tambah(x, "Dika");
  x.raw.prepare("UPDATE learner_profiles SET dihapus_pada = 1").run();
  const { default: worker } = await import("../src/index.ts");
  await worker.scheduled(null, { DB: x.d1 });
  assert.equal((x.raw.prepare("SELECT COUNT(*) n FROM learner_profiles").get() as { n: number }).n, 0);
});

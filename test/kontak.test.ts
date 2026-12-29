import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { rapikanWa } from "../src/akun/kontak.ts";
import { csvOrang } from "../src/admin/pengguna.ts";
import { PAKET } from "../src/tryout/inti.ts";
import { MISI_TAMU } from "../src/app/data.ts";
import { fakeTkaDb } from "./fake-d1.ts";
const HOST = "http://localhost";
test("nomor WhatsApp dirapikan, yang bukan nomor HP Indonesia ditolak", () => {
  for (const x of ["0812-3456-7890", "+62 812 3456 7890", "6281234567890"]) assert.equal(rapikanWa(x), "6281234567890");
  for (const x of ["", "021555123", "0812", "08123456789012345", "81234567890", "<b>"]) assert.equal(rapikanWa(x), null);
});
test("data diri wajib sekali, tujuan semula diingat, dan admin melihat daftar serta CSV", async () => {
  const { d1, raw } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST, ADMIN_EMAILS: "dev@example.invalid" } as never;
  const r = (p: string, ck = "", form?: Record<string, string>, e = env) => app.request(HOST + p, { method: form ? "POST" : "GET", headers: { cookie: ck, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString() }, e);
  const ck = (await r("/auth/dev", "", { nama: "=Bu Sari", baru: "1" })).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0] + "; lihat=app";
  assert.equal((await r("/app/kelas?kode=ABC", ck)).headers.get("location"), "/app/data?ke=%2Fapp%2Fkelas%3Fkode%3DABC");
  const csrf = (await (await r("/app/data", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
  assert.equal((await r("/app/data", ck, { csrf: "x", peran: "ortu", wa: "081234567890" })).status, 403);
  assert.ok((await r("/app/data", ck, { csrf, peran: "ortu", wa: "12" })).headers.get("location")!.startsWith("/app/data?p=wa"));
  assert.equal((await r("/app/data", ck, { csrf, peran: "ortu", wa: "081234567890", ke: "https://jahat.example" })).headers.get("location"), "/app");
  assert.equal((await r("/app/data", ck, { csrf, peran: "ortu", wa: "081234567890", ke: "/app/kelas?kode=ABC" })).headers.get("location"), "/app/kelas?kode=ABC");
  assert.deepEqual({ ...raw.prepare("SELECT peran, wa, promo FROM kontak").get() }, { peran: "ortu", wa: "6281234567890", promo: 0 });
  assert.equal((await r("/app", ck)).status, 200);
  const h = await (await r("/app/admin/pengguna?t=ortu", ck)).text(); assert.ok(h.includes("wa.me/6281234567890") && h.includes("Jangan kirim promosi"));
  const csv = await (await r("/app/admin/pengguna.csv?t=ortu", ck)).text(); assert.ok(csv.includes(`"'=Bu Sari"`));
  const bukan = { ...(env as object), ADMIN_EMAILS: "lain@example.invalid" } as never;
  for (const p of ["/app/admin", "/app/admin/pengguna", "/app/admin/pengguna.csv"]) assert.equal((await r(p, ck, undefined, bukan)).status, 404);
  assert.ok(csvOrang([]).includes("WhatsApp"));
});
test("gambar soal: tabel dan bagan berupa HTML, tidak ada huruf kecil di gambar", () => {
  let tabel = 0;
  for (const b of [...PAKET.values()].flat()) { const g = (b.stimulus ?? "") + (b.gambar ?? ""); if (g.includes("tbq")) tabel++;
    for (const s of g.match(/<svg[\s\S]*?<\/svg>/g) ?? []) { const w = Number(s.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/)![1]); for (const m of s.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(m[1]) * 290 / w >= 13, `${b.id} ${m[1]}/${w}`); } }
  assert.ok(tabel > 40);
});
test("peran admin di database membuka panel tanpa ADMIN_EMAILS; akun lain tetap 404", async () => {
  const { d1, raw } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST } as never;
  const masuk = async (nama: string) => (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: `nama=${nama}` }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  const bos = await masuk("Bos"), lain = await masuk("Lain");
  raw.prepare("INSERT INTO user_roles (user_id, peran) SELECT id, 'admin' FROM users WHERE nama = 'Bos'").run();
  const st = async (p: string, ck: string) => { const x = await app.request(HOST + p, { headers: { cookie: ck } }, env); return `${x.status}${x.headers.get("location") ?? ""}`; };
  assert.equal(await st("/app/info", bos), "302/app/admin"); assert.equal(await st("/app/admin", bos), "200");
  assert.equal(await st("/app/info", lain), "404"); assert.equal(await st("/app/admin", lain), "404");
});
test("tamu: dua misi pertama tiap mapel terbuka, sisanya diminta masuk; setelah masuk semua terbuka", async () => {
  assert.deepEqual([...MISI_TAMU], ["MATH-BIL-01", "m-operasi-hitung:1", "INDO-EVIDENCE-01", "m-informasi-tersurat:1"]);
  const { d1 } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST } as never;
  const r = (p: string, ck = "") => app.request(HOST + p, { headers: { cookie: ck } }, env);
  for (const p of ["/app/misi/MATH-BIL-01", "/app/latihan/operasi-hitung/1/1", "/app/misi/INDO-EVIDENCE-01", "/app/latihan/informasi-tersurat/1/1", "/app/peta", "/app/tempat/danau/1"]) assert.equal((await r(p)).status, 200, p);
  const tutup = ["/app/misi/MATH-FRAC-01", "/app/misi/MATH-FRAC-01/cek", "/app/latihan/operasi-hitung/2/1", "/app/latihan/operasi-hitung/2/1/periksa?a=&j=0", "/app/latihan/operasi-hitung/2/selesai?a=0_0_0_0_0", "/app/latihan/membaca-data/1/1"];
  for (const p of tutup) { assert.equal((await r(p)).headers.get("location"), "/masuk?ke=misi", p); assert.equal((await r(p, "sesi=" + "x".repeat(43))).headers.get("location"), "/masuk?ke=misi", "sesi palsu"); }
  assert.ok((await (await r("/app/tempat/kampung/1")).text()).includes("masuk untuk membuka"));
  const ck = (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Ani" }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  assert.equal((await r("/app/latihan/membaca-data/1/1", ck)).status, 200); assert.ok(!(await (await r("/app/tempat/kampung/1", ck)).text()).includes("masuk untuk membuka"));
});
test("admin tetap di panel sampai menekan Kembali ke aplikasi", async () => {
  const { d1, raw } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST } as never;
  const ck = (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Bos" }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  const r = (p: string, k = ck) => app.request(HOST + p, { headers: { cookie: k } }, env);
  assert.equal((await r("/app")).status, 200); assert.equal((await r("/app/admin/tutup")).status, 404);
  raw.prepare("INSERT INTO user_roles (user_id, peran) SELECT id, 'admin' FROM users").run();
  for (const p of ["/app", "/app/guru", "/app/profil", "/app/data"]) assert.equal((await r(p)).headers.get("location"), "/app/admin", p);
  assert.ok((await (await r("/app/admin")).text()).includes('href="/app/admin/tutup"'));
  const t = await r("/app/admin/tutup"); assert.equal(t.headers.get("location"), "/app"); assert.ok(t.headers.getSetCookie().some((x) => x.startsWith("lihat=app")));
  assert.equal((await r("/app", ck + "; lihat=app")).status, 200);
  assert.ok((await r("/app/admin", ck + "; lihat=app")).headers.getSetCookie().some((x) => /^lihat=;/.test(x)), "membuka panel lagi mengunci kembali");
});
test("admin: angka ringkasan membuka rinciannya, pencarian aman, akun bisa ditangguhkan dari daftar", async () => {
  const { d1, raw } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST } as never;
  const masuk = async (n: string) => (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: `nama=${n}` }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  const bos = await masuk("Bos"), lain = await masuk("Sari"); raw.prepare("INSERT INTO user_roles (user_id, peran) SELECT id, 'admin' FROM users WHERE nama = 'Bos'").run();
  const id = (raw.prepare("SELECT id FROM users WHERE nama = 'Sari'").get() as { id: string }).id, t = Date.now();
  raw.prepare("INSERT INTO learner_profiles (id, nama_panggilan, dibuat_pada) VALUES ('a', '<b>Dika', ?)").run(t); raw.prepare("INSERT INTO guardian_links (user_id, learner_id) VALUES (?, 'a')").run(id);
  raw.prepare("INSERT INTO attempts (id, learner_id, paket, mulai, tenggat, selesai, benar, skor) VALUES ('t', 'a', 'matematika-1', ?, ?, ?, 24, 80)").run(t, t, t);
  raw.prepare("INSERT INTO mission_progress (learner_id, misi, langkah, skor_cek, diperbarui) VALUES ('a', 'm-kpk-fpb:2', 'selesai', 60, ?)").run(t);
  const h = async (p: string, k = bos) => { const x = await app.request(HOST + p, { headers: { cookie: k } }, env); return x.status === 200 ? x.text() : String(x.status); };
  const depan = await h("/app/admin"); for (const x of ["/app/admin/pengguna", "/app/admin/aktivitas?t=anak", "/app/admin/aktivitas?t=tryout", "/app/admin/aktivitas?t=misi", "+1 hari ini"]) assert.ok(depan.includes(x), x);
  const a = await h("/app/admin/aktivitas?t=anak"); assert.ok(a.includes("&lt;b>Dika") || a.includes("&lt;b&gt;Dika")); assert.ok(a.includes("Sari") && a.includes("1 misi, 1 tryout"));
  assert.ok((await h("/app/admin/aktivitas?t=tryout")).includes("Matematika 1")); assert.ok((await h("/app/admin/aktivitas?t=misi")).includes("misi 2"));
  assert.equal(await h("/app/admin/aktivitas?t=anak", lain), "404");
  const n = async (c: string) => ((await h(`/app/admin/pengguna?cari=${encodeURIComponent(c)}`)).match(/wa\.me/g) ?? []).length;
  assert.equal(await n(""), 2); assert.equal(await n("sar"), 1); assert.equal(await n("0812"), 2); assert.equal(await n("%"), 0); assert.equal(await n("' OR 1=1"), 0);
});

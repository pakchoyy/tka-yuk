import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { sisaHari, kartuJadwal } from "../src/jadwal.ts";
import { TAMU_BEBAS } from "../src/tryout/tamu.ts";
import { LOKASI, bagian, kunciBagian, rinci, urlBagian } from "../src/app/data.ts";
import { kemampuan } from "../src/tryout/kemampuan.ts";
const HOST = "http://localhost";
test("jadwal: hitung mundur menurut WIB, berganti saat ujian, hilang setelah hasil", () => {
  assert.equal(sisaHari(Date.parse("2026-12-29T10:00:00Z")), 97);
  assert.equal(sisaHari(Date.parse("2027-04-03T17:00:00Z")), 1); // 4 April pukul 00.00 WIB
  assert.ok(kartuJadwal(Date.parse("2027-04-06T03:00:00Z")).includes("sedang berlangsung"));
  assert.ok(kartuJadwal(Date.parse("2027-04-20T03:00:00Z")).includes("sudah selesai"));
  assert.equal(kartuJadwal(Date.parse("2027-06-01T00:00:00Z")), "");
});
test("ulasan: hanya yang masuk, langsung tampil, aman dari HTML dan tautan, admin bisa menyembunyikan; tamu dibatasi 3 paket", async () => {
  const { d1 } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST, ADMIN_EMAILS: "dev@example.invalid" } as never;
  const r = (p: string, ck = "", f?: Record<string, string>) => app.request(HOST + p, { method: f ? "POST" : "GET", headers: { cookie: ck, ...(f ? { "content-type": "application/x-www-form-urlencoded", origin: HOST } : {}) }, body: f && new URLSearchParams(f).toString() }, env);
  const depan = async () => (await r("/")).text();
  assert.equal((await r("/app/ulasan")).headers.get("location"), "/masuk?ke=ulasan");
  assert.equal((await r("/app/ulasan", "", { bintang: "5" })).status, 403);
  assert.ok(!(await depan()).includes('id="ulasan"'), "tanpa ulasan, bagian tidak tampil");
  const ck = ((await r("/auth/dev", "", { nama: "Bu Sari Dewi" })).headers.getSetCookie()).find((x) => x.startsWith("sesi="))!.split(";")[0];
  const csrf = (await (await r("/app/ulasan", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1], u = { csrf, bintang: "5", peran: "ortu", nama: "Sari", isi: "Anak saya <b>suka</b> petanya." };
  for (const x of [{ bintang: "9" }, { isi: "pendek" }, { isi: "Beli di https://jahat.example ya" }, { isi: "Hubungi 0812 3456 7890 sekarang" }, { peran: "admin" }]) assert.match((await r("/app/ulasan", ck, { ...u, ...x })).headers.get("location")!, /p=salah/);
  assert.equal((await r("/app/ulasan", ck, { ...u, csrf: "x" })).status, 403);
  assert.match((await r("/app/ulasan", ck, u)).headers.get("location")!, /p=ok/);
  const h = await depan(); assert.ok(h.includes("Anak saya &lt;b&gt;suka") && h.includes("<b>Sari</b>, orang tua") && !h.includes("dev@example.invalid"));
  await r("/app/ulasan", ck, { ...u, isi: "Ulasan kedua dari akun sama." }); assert.equal((await depan()).split('<figure class="ul">').length, 2, "satu per akun");
  const id = (await (await r("/app/admin/ulasan", ck)).text()).match(/action="\/app\/admin\/ulasan\/([^"]+)"/)![1];
  await r(`/app/admin/ulasan/${id}`, ck, { csrf }); assert.ok(!(await depan()).includes('id="ulasan"'));
  await r("/app/ulasan", ck, u); assert.ok(!(await depan()).includes('id="ulasan"'), "tetap tersembunyi walau diubah");
  // Tamu: tiga paket saja; dijaga di server, bukan hanya di tampilan.
  assert.equal(TAMU_BEBAS.length, 3);
  for (const p of TAMU_BEBAS) assert.equal((await r(`/app/tryout/${p}`)).status, 200);
  assert.equal((await r("/app/tryout/matematika-3")).headers.get("location"), "/masuk?ke=tryout");
  assert.equal((await r("/app/tryout/matematika-3/mulai", "", { csrf: "tamu" })).headers.get("location"), "/masuk?ke=tryout");
});
test("salah akun di pintu admin: diberi tahu emailnya sendiri, bisa ganti akun; misi dibagi tahap; dua mapel selalu tampil", async () => {
  const { d1 } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: HOST, ADMIN_EMAILS: "lain@example.invalid" } as never;
  const ck = (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Leo" }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  const g = await app.request(HOST + "/app/info", { headers: { cookie: ck } }, env), h = await g.text();
  assert.equal(g.status, 404); assert.ok(h.includes("Halaman tidak ada") && h.includes("Ganti akun") && !/admin/i.test(h));
  const csrf = h.match(/name="csrf" value="([0-9a-f]+)"/)![1];
  const k = await app.request(HOST + "/keluar", { method: "POST", headers: { cookie: ck, origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: `csrf=${csrf}&ke=info` }, env);
  assert.equal(k.headers.get("location"), "/masuk?ke=info");
  for (const l of LOKASI) { const b = bagian(l), k = b.flatMap(kunciBagian); assert.ok(b.length >= 2 && b.length <= 3, l.id); assert.ok(b.every((x) => x.misi.length && x.misi.length <= 11), l.id); assert.equal(new Set(k).size, k.length); assert.equal(k.length, rinci(l, new Map()).total, "tidak ada misi yang hilang"); }
  assert.equal(urlBagian("membaca-data", 14), "/app/tempat/danau/3");
  const m = kemampuan(new Map([["Data", { b: 1, t: 4 }]])); assert.ok(m.includes("25%") && m.includes("Belum ada tryout Bahasa Indonesia"));
  for (let i = 1; i <= 9; i++) assert.equal((await app.request(`${HOST}/img/pv-${i}.webp`, {}, env)).headers.get("content-type"), "image/webp");
});

import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("guru: kelas, gabung dengan persetujuan wali, laporan tanpa data wali, akses dibatasi", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString(), redirect: "manual" }, env);
  const kuki = (x: Response, n: string) => x.headers.getSetCookie().find((c) => c.startsWith(n + "="))!.split(";")[0];
  const masuk = async (nama: string, anak?: string) => {
    let ck = kuki(await r("/auth/dev", "", { nama }), "sesi");
    const csrf = (await (await r("/app/profil", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
    if (anak) ck += `; ${kuki(await r("/app/anak", ck, { csrf, nama: anak }), "anak")}`;
    return { ck, csrf };
  };
  assert.equal((await r("/app/guru")).headers.get("location"), "/masuk?ke=guru");
  for (const [k, u] of [["diskusi", "/app/diskusi"], ["paket", "/app/paket"], ["https://jahat.example", "/app/profil"], ["constructor", "/app/profil"]]) {
    const x = await r(`/masuk?ke=${k}`), ck = x.headers.getSetCookie().find((c) => c.startsWith("ke="))!.split(";")[0];
    const y = await app.request(HOST + "/auth/dev", { method: "POST", headers: { cookie: ck, origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Uji" }, env);
    assert.equal(y.headers.get("location"), u, k);
  }
  assert.equal((await r("/app/diskusi")).headers.get("location"), "/masuk?ke=diskusi");
  const ke = kuki(await r("/masuk?ke=guru"), "ke");
  const dev = await r("/auth/dev", ke, { nama: "Pak Guru" });
  assert.equal(dev.headers.get("location"), "/app/guru", "guru kembali ke halaman kelas");
  assert.equal((await r("/masuk", kuki(dev, "sesi"))).headers.get("location"), "/app/profil", "sudah masuk tidak ditanya lagi");
  const guru = await masuk("Pak Guru"), lain = await masuk("Guru Lain"), wali = await masuk("Wali Rahasia", "Dika");
  await r("/app/guru/kelas", guru.ck, { csrf: guru.csrf, nama: "6A" });
  const k = { ...(raw.prepare("SELECT id, kode FROM classes").get() as { id: string; kode: string }) };
  const isi = async (ck = guru.ck) => (await r(`/app/guru/kelas/${k.id}`, ck)).text();
  assert.ok(!(await isi()).includes("Dika"), "belum gabung");
  const konfirmasi = await (await r(`/app/kelas?kode=${k.kode.toLowerCase()}`, wali.ck)).text();
  assert.ok(konfirmasi.includes("Setuju dan gabung") && konfirmasi.includes("Pak Guru"));
  assert.equal((raw.prepare("SELECT COUNT(*) n FROM memberships").get() as { n: number }).n, 0, "melihat saja belum bergabung");
  await r("/app/kelas/gabung", wali.ck, { csrf: wali.csrf, kode: k.kode });
  const laporan = await isi();
  assert.ok(laporan.includes("Dika") && !laporan.includes("Wali Rahasia") && !laporan.includes("example.invalid"));
  assert.equal((await r(`/app/guru/kelas/${k.id}`, lain.ck)).status, 404);
  assert.equal((await r(`/app/guru/kelas/${k.id}/hapus`, lain.ck, { csrf: lain.csrf })).status, 404);
  assert.equal((await r("/app/kelas/gabung", wali.ck, { csrf: "salah", kode: k.kode })).status, 403);
  await r("/app/kelas/keluar", wali.ck, { csrf: wali.csrf, kelas: k.id });
  assert.ok(!(await isi()).includes("Dika"), "wali bisa keluar");
});

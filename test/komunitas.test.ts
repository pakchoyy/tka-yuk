import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("diskusi dan sertifikat: tulis, lapor, moderasi, hak hapus; sertifikat hanya milik sendiri dan cek publik minimal", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id", ADMIN_EMAILS: "bos@example.invalid" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString(), redirect: "manual" }, env);
  const kuki = (x: Response, n: string) => x.headers.getSetCookie().find((c) => c.startsWith(n + "="))!.split(";")[0];
  const masuk = async (nama: string) => {
    let ck = kuki(await r("/auth/dev", "", { nama }), "sesi");
    const csrf = (await (await r("/app/profil", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
    ck += `; ${kuki(await r("/app/anak", ck, { csrf, nama: "Dika" }), "anak")}`;
    return { ck, csrf };
  };
  const bos = await masuk("Bos"), a = await masuk("Wali Rahasia"), b = await masuk("Lain");
  raw.prepare("UPDATE users SET email = 'bos@example.invalid' WHERE nama = 'Bos'").run();
  await r("/app/diskusi", a.ck, { csrf: a.csrf, induk: "", pesan: "<img src=x> halo" });
  const id = (raw.prepare("SELECT id FROM posts").get() as { id: string }).id;
  const daftar = await (await r("/app/diskusi", b.ck)).text();
  assert.ok(daftar.includes("&lt;img") && !daftar.includes("<img src=x") && !daftar.includes("Rahasia"));
  await r(`/app/diskusi/${id}/hapus`, b.ck, { csrf: b.csrf });
  assert.ok((await (await r("/app/diskusi", a.ck)).text()).includes("halo"), "orang lain tidak bisa menghapus");
  await r(`/app/diskusi/${id}/lapor`, b.ck, { csrf: b.csrf });
  assert.equal((await r("/app/admin/diskusi", b.ck)).status, 404);
  assert.ok((await (await r("/app/admin/diskusi", bos.ck)).text()).includes("halo"));
  await r(`/app/diskusi/${id}/hapus`, bos.ck, { csrf: bos.csrf });
  assert.ok(!(await (await r("/app/diskusi", a.ck)).text()).includes("halo"));

  const sesi = (await r("/app/tryout/matematika-1/mulai", a.ck, { csrf: a.csrf })).headers.get("location")!.split("/")[4];
  assert.equal((await r(`/app/sertifikat/${sesi}`, a.ck)).status, 404, "belum selesai");
  assert.equal((await r(`/app/cetak/${sesi}`, a.ck)).status, 404, "kunci tidak bisa dicetak sebelum selesai");
  await r(`/app/tryout/sesi/${sesi}/kirim`, a.ck, { csrf: a.csrf });
  assert.equal((await r(`/app/sertifikat/${sesi}`, b.ck)).status, 404, "bukan miliknya");
  const s = await (await r(`/app/sertifikat/${sesi}`, a.ck)).text();
  assert.ok(s.includes("Dika") && s.includes("<svg") && s.includes("Bukan sertifikat resmi"));
  assert.ok((await (await r(`/app/cetak/${sesi}`, a.ck)).text()).includes("Kunci:"));
  const kode = (raw.prepare("SELECT kode FROM certificates").get() as { kode: string }).kode;
  const cek = (await (await r(`/cek/${kode}`)).text()).replace(/<style>[\s\S]*?<\/style>/g, "");
  assert.ok(cek.includes("Dika") && !cek.includes("Rahasia") && !cek.includes("skor"));
  assert.equal((await r("/cek/salah")).status, 404);
});

import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("bayar: mati secara bawaan; dinyalakan admin; paket terkunci sampai akses diberikan; hanya admin", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id", ADMIN_EMAILS: "bos@example.invalid" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString(), redirect: "manual" }, env);
  const kuki = (x: Response, n: string) => x.headers.getSetCookie().find((c) => c.startsWith(n + "="))!.split(";")[0];
  const masuk = async (nama: string) => {
    let ck = kuki(await r("/auth/dev", "", { nama }), "sesi");
    const csrf = (await (await r("/app/profil", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
    ck += `; ${kuki(await r("/app/anak", ck, { csrf, nama: "A" }), "anak")}`;
    return { ck, csrf };
  };
  const bos = await masuk("Bos"), wali = await masuk("Wali");
  raw.prepare("UPDATE users SET email = 'bos@example.invalid' WHERE nama = 'Bos'").run();
  raw.prepare("UPDATE users SET email = 'wali@example.invalid' WHERE nama = 'Wali'").run();
  const mulai = async (p: string) => (await r(`/app/tryout/${p}/mulai`, wali.ck, { csrf: wali.csrf })).headers.get("location")!;
  assert.match(await mulai("matematika-2"), /sesi/, "bawaan: semua terbuka");
  const atur = { csrf: bos.csrf, aktif: "on", harga: "25000", hari: "180", cara: "Transfer ke rekening contoh", "b_matematika-1": "on" };
  assert.equal((await r("/app/admin/bayar", wali.ck, { ...atur, csrf: wali.csrf })).status, 404);
  assert.match((await r("/app/admin/bayar", bos.ck, { ...atur, cara: "" })).headers.get("location")!, /kurang/);
  await r("/app/admin/bayar", bos.ck, atur);
  assert.match(await mulai("matematika-1"), /sesi/);
  assert.equal(await mulai("matematika-3"), "/app/paket");
  assert.ok((await (await r("/app/paket", wali.ck)).text()).includes("Rp25.000"));
  const anon = await (await r("/app/paket")).text(); assert.ok(anon.includes("Minta bantuan orang tua") && !anon.includes("Transfer ke rekening"), "cara bayar hanya untuk pendamping yang masuk");
  const id = (raw.prepare("SELECT id FROM users WHERE nama='Wali'").get() as { id: string }).id;
  assert.equal((await r(`/app/admin/akses/${id}`, wali.ck, { csrf: wali.csrf, aksi: "beri" })).status, 404, "tidak bisa memberi diri sendiri");
  await r(`/app/admin/akses/${id}`, bos.ck, { csrf: bos.csrf, aksi: "beri" });
  assert.match(await mulai("matematika-3"), /sesi/);
  await r(`/app/admin/akses/${id}`, bos.ck, { csrf: bos.csrf, aksi: "cabut" });
  assert.equal(await mulai("bahasa-indonesia-3"), "/app/paket");
});

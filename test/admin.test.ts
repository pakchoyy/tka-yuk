import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { PAKET, SEMUA } from "../src/tryout/inti.ts";
import { bacaKunci, tulisKunci } from "../src/admin/rute.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("admin: kunci semua 600 soal bisa ditulis dan dibaca kembali", () => {
  for (const b of SEMUA.values()) assert.deepEqual(bacaKunci(b, tulisKunci(b)), b.kunci, b.id);
});

test("admin: hanya admin; perbaikan soal tidak mengubah percobaan lama; laporan; tangguhkan akun", async () => {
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
  assert.equal((await r("/app/admin", wali.ck)).status, 404);
  assert.equal((await r("/app/admin")).status, 404); assert.equal((await r("/app/info")).headers.get("location"), "/masuk?ke=info"); assert.equal((await r("/app/info", bos.ck)).headers.get("location"), "/app/admin");
  assert.ok(!/admin/i.test(await (await r("/app/profil", bos.ck)).text()), "akun admin pun tidak menampilkan panel");
  assert.equal((await r("/app/admin", bos.ck)).status, 200);

  const [s1] = PAKET.get("matematika-1")!;
  const mulai = async () => (await r("/app/tryout/matematika-1/mulai", wali.ck, { csrf: wali.csrf })).headers.get("location")!.split("/")[4];
  const lama = await mulai();
  await new Promise((ok) => setTimeout(ok, 5));
  const ubah = { csrf: bos.csrf, pertanyaan: "Soal yang sudah diperbaiki", pilihan: s1.pilihan.join("\n"), kunci: "B", pembahasan: "Baru", tersembunyi: "on" };
  assert.equal((await r(`/app/admin/soal/${s1.id}`, wali.ck, { ...ubah, csrf: wali.csrf })).status, 404);
  assert.match((await r(`/app/admin/soal/${s1.id}`, bos.ck, ubah)).headers.get("location")!, /p=ok/);
  assert.equal((await r(`/app/tryout/sesi/${lama}/1`, wali.ck)).status, 200, "percobaan lama tetap memuat soal 1");
  await r(`/app/tryout/sesi/${lama}/kirim`, wali.ck, { csrf: wali.csrf });
  const baru = await mulai();
  assert.match((await r(`/app/tryout/sesi/${baru}/1`, wali.ck)).headers.get("location")!, /\/2$/, "disembunyikan di percobaan baru");
  assert.ok((await (await r(`/app/tryout/sesi/${baru}/2`, wali.ck)).text()).includes("Soal 1 dari 29"));

  await r("/app/lapor", wali.ck, { csrf: wali.csrf, butir: s1.id, isi: "Kuncinya <b>salah</b>" });
  const panel = await (await r("/app/admin", bos.ck)).text();
  assert.ok(panel.includes("Kembali ke aplikasi") && !panel.includes('aria-label="Menu utama"'), "admin punya menu sendiri");
  for (const u of ["soal", "diskusi", "slide", "bayar"]) { const h = await (await r(`/app/admin/${u}`, bos.ck)).text(); assert.ok(h.includes('aria-label="Menu admin"'), u); assert.equal((await r(`/app/admin/${u}`, wali.ck)).status, 404, u); }
  assert.ok(panel.includes("Kuncinya &lt;b&gt;salah") && !panel.includes("Kuncinya <b>"));

  const id = (raw.prepare("SELECT id FROM users WHERE nama='Wali'").get() as { id: string }).id;
  await r(`/app/admin/akun/${id}`, bos.ck, { csrf: bos.csrf, status: "ditangguhkan" });
  assert.equal((await r("/app/tryout/matematika-1/mulai", wali.ck, { csrf: wali.csrf })).status, 403);
});

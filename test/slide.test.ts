import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("slide: hanya admin; jenis dibaca dari isi; tampil di halaman depan; tahan bila tabel belum ada", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id", ADMIN_EMAILS: "bos@example.invalid" };
  const r = (path: string, cookie = "", form?: Record<string, string | Blob>) => { const b = new FormData(); for (const [k, v] of Object.entries(form ?? {})) b.append(k, v); return app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST } : {}) }, body: form && b, redirect: "manual" }, env); };
  const masuk = async (nama: string) => {
    const x = await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=" + nama }, env);
    const ck = x.headers.getSetCookie().find((c) => c.startsWith("sesi="))!.split(";")[0];
    return { ck, csrf: (await (await r("/app/profil", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1] };
  };
  const bos = await masuk("Bos"), wali = await masuk("Wali");
  raw.prepare("UPDATE users SET email = 'bos@example.invalid' WHERE nama = 'Bos'").run();
  const webp = new Blob([new TextEncoder().encode("RIFF0000WEBPVP8 ")]), isi = { judul: "Ayo <b>coba</b>", alt: "Anak membaca", tujuan: "/app/tryout", urutan: "2" };
  assert.equal((await r("/app/admin/slide", wali.ck)).status, 404);
  assert.equal((await r("/app/admin/slide", wali.ck, { ...isi, csrf: wali.csrf, gambar: webp })).status, 404);
  assert.equal((await r("/app/admin/slide", bos.ck, { ...isi, csrf: "salah", gambar: webp })).status, 404);
  const kirim = async (o: object) => (await r("/app/admin/slide", bos.ck, { ...isi, csrf: bos.csrf, gambar: webp, ...o })).headers.get("location");
  assert.match((await kirim({ gambar: new Blob(["<svg onload=alert(1)>"], { type: "image/webp" }) }))!, /gambar/);
  assert.match((await kirim({ gambar: new Blob([new Uint8Array(900_001)]) }))!, /gambar/);
  assert.match((await kirim({ tujuan: "https://jahat.example" }))!, /isi/);
  assert.match((await kirim({}))!, /ok/);
  const id = (raw.prepare("SELECT id FROM slides").get() as { id: string }).id, g = await r(`/img/slide/${id}`);
  assert.equal(g.headers.get("content-type"), "image/webp"); assert.equal((await g.arrayBuffer()).byteLength, 16);
  let h = await (await r("/")).text();
  assert.ok(h.includes(`/img/slide/${id}`) && h.includes("Ayo &lt;b&gt;") && h.includes('src="/img/dunia.webp?v=3"') && h.includes('class="titik"'));
  await r("/app/admin/slide/bawaan", bos.ck, { csrf: bos.csrf }); h = await (await r("/")).text();
  assert.ok(!h.includes('src="/img/dunia.webp?v=3"') && !h.includes('class="titik"'));
  await r(`/app/admin/slide/${id}`, bos.ck, { ...isi, csrf: bos.csrf, aksi: "simpan" }); h = await (await r("/")).text();
  assert.ok(!h.includes(`/img/slide/${id}`) && h.includes('src="/img/dunia.webp?v=3"'), "slide mati, gambar bawaan kembali");
  await r(`/app/admin/slide/${id}`, bos.ck, { csrf: bos.csrf, aksi: "hapus" }); assert.equal((await r(`/img/slide/${id}`)).status, 404);
  raw.exec("DROP TABLE slides"); assert.equal((await r("/")).status, 200);
});

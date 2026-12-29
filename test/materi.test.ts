import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { MATERI, materiUntuk } from "../src/materi/isi.ts";
import { POTONG } from "../src/materi/video.ts";
import { SEMUA } from "../src/tryout/inti.ts";
import { fakeTkaDb } from "./fake-d1.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("materi: semua halaman terbuka tanpa database, dan setiap soal punya penjelasan bergambar", async () => {
  assert.match(await (await app.request(HOST + "/app/materi", {}, {})).text(), /Penjelasan bergambar/);
  for (const m of MATERI) {
    const h = await (await app.request(`${HOST}/app/materi/${m.slug}`, {}, {})).text();
    assert.ok(h.includes("Ingat ini") && !h.includes("<video") && !/undefined|NaN/.test(h), m.slug);
    if (m.latihan.includes("/latihan/")) assert.equal((await app.request(HOST + m.latihan, {}, {})).status, 200, m.latihan);
  }
  for (const b of SEMUA.values()) assert.ok(materiUntuk(b), b.id);
});
test("video: hanya admin, diperiksa dari isi, dikirim per bagian, ganti dan hapus", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id", ADMIN_EMAILS: "bos@example.invalid" };
  const masuk = async (nama: string) => {
    const x = await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=" + nama }, env);
    const ck = x.headers.getSetCookie().find((c) => c.startsWith("sesi="))!.split(";")[0];
    return { ck, csrf: (await (await app.request(HOST + "/app/profil", { headers: { cookie: ck } }, env)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1] };
  };
  const bos = await masuk("Bos"), wali = await masuk("Wali"); raw.prepare("UPDATE users SET email = 'bos@example.invalid' WHERE nama = 'Bos'").run();
  const pos = (u: string, body = "", s = bos, origin = HOST) => app.request(`${HOST}/app/admin/video/${u}`, { method: "POST", headers: { cookie: s.ck, "x-csrf": s.csrf, origin }, body }, env);
  const isi = new Uint8Array(POTONG + 1000).map((_, i) => i % 251); isi.set([0, 0, 0, 24, 102, 116, 121, 112]);
  const b64 = (a: number, b: number) => Buffer.from(isi.slice(a, b)).toString("base64");
  assert.equal((await pos("volume/mulai?ukuran=5000", "", wali)).status, 404);
  assert.equal((await pos("volume/mulai?ukuran=5000", "", { ...bos, csrf: "salah" })).status, 404);
  assert.equal((await pos("volume/mulai?ukuran=5000", "", bos, "https://jahat.example")).status, 404);
  assert.equal((await pos("volume/mulai?ukuran=99000000")).status, 400); assert.equal((await pos("ngawur/mulai?ukuran=5000")).status, 400);
  const unggah = async () => {
    const { id } = await (await pos(`volume/mulai?ukuran=${isi.length}`)).json() as { id: string };
    assert.equal((await pos(`${id}/potong/0`, Buffer.alloc(POTONG).toString("base64"))).status, 400, "bukan video");
    assert.equal((await pos(`${id}/potong/0`, "<script>")).status, 400);
    assert.equal((await pos(`${id}/potong/0`, b64(0, POTONG))).status, 200);
    assert.equal((await pos(`${id}/selesai`)).status, 400, "belum lengkap");
    assert.equal((await app.request(`${HOST}/video/${id}`, {}, env)).status, 404, "belum siap tidak tampil");
    assert.equal((await pos(`${id}/potong/1`, b64(POTONG, isi.length))).status, 200); assert.equal((await pos(`${id}/selesai`)).status, 200);
    return id;
  };
  const a = await unggah(), id = await unggah();
  assert.equal((await app.request(`${HOST}/video/${a}`, {}, env)).status, 404, "video lama terganti"); assert.equal((raw.prepare("SELECT COUNT(*) n FROM video_potong").get() as { n: number }).n, 2);
  assert.ok((await (await app.request(HOST + "/app/materi/volume", {}, env)).text()).includes(`src="/video/${id}"`));
  const g = (range?: string) => app.request(`${HOST}/video/${id}`, { headers: range ? { range } : {} }, env);
  const penuh = await g(); assert.equal(penuh.status, 200); assert.deepEqual(new Uint8Array(await penuh.arrayBuffer()), isi);
  const awal = await g("bytes=0-1"); assert.equal(awal.status, 206); assert.equal(awal.headers.get("content-range"), `bytes 0-1/${isi.length}`); assert.equal((await awal.arrayBuffer()).byteLength, 2);
  const satu = await g("bytes=10-"); assert.equal(satu.headers.get("content-range"), `bytes 10-${POTONG - 1}/${isi.length}`); assert.deepEqual(new Uint8Array(await satu.arrayBuffer()), isi.slice(10, POTONG));
  assert.deepEqual(new Uint8Array(await (await g(`bytes=${POTONG + 5}-`)).arrayBuffer()), isi.slice(POTONG + 5)); assert.deepEqual(new Uint8Array(await (await g("bytes=-7")).arrayBuffer()), isi.slice(-7));
  assert.equal((await g("bytes=99999999-")).status, 416);
  assert.equal((await pos(`${id}/hapus`, "", wali)).status, 404); assert.equal((await pos(`${id}/hapus`)).status, 200); assert.equal((await g()).status, 404);
});

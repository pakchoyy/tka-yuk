import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { PAKET, benar, nilai, bacaJawab, type Jawab } from "../src/tryout/inti.ts";

const HOST = "https://tka-yuk.abc.workers.dev";
test("tryout: 6 paket x 30 soal; kunci sempurna = 100, kosong = 0; tiap tipe dinilai utuh", () => {
  assert.equal(PAKET.size, 6);
  for (const b of PAKET.values()) {
    assert.equal(b.length, 30);
    const kunci = Object.fromEntries(b.map((x) => [`n${x.nomor}`, x.kunci])) as Record<string, Jawab>;
    assert.equal(nilai(b, kunci).skor, 100); assert.equal(nilai(b, {}).skor, 0);
    // jawaban kunci juga bisa dihasilkan dari formulir
    for (const x of b) {
      const f: Record<string, string> = x.tipe === "PG" ? { pilih: String(x.kunci) } : x.tipe === "PGK_MCMA" ? Object.fromEntries((x.kunci as number[]).map((i) => [`p${i}`, String(i)])) : Object.fromEntries((x.kunci as number[]).map((v, i) => [`k${i}`, String(v)]));
      assert.ok(benar(x, bacaJawab(x, f)!), `${x.paket} ${x.nomor}`);
    }
  }
});

test("tryout: waktu dari server, simpan, kirim sekali, habis waktu dinilai, anak orang lain ditolak", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString(), redirect: "manual" }, env);
  const kuki = (x: Response, n: string) => x.headers.getSetCookie().find((c) => c.startsWith(n + "="))!.split(";")[0];
  const wali = async (nama: string) => {
    const sesi = kuki(await r("/auth/dev", "", { nama }), "sesi");
    const csrf = (await (await r("/app/profil", sesi)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
    const anak = kuki(await r("/app/anak", sesi, { csrf, nama: "A" }), "anak");
    return { ck: `${sesi}; ${anak}`, csrf };
  };
  assert.ok((await (await r("/app/tryout")).text()).includes("Perlu masuk"));
  const a = await wali("A"), b = await wali("B");
  const mulai = async () => (await r("/app/tryout/matematika-1/mulai", a.ck, { csrf: a.csrf })).headers.get("location")!;
  const url = await mulai(), id = url.split("/")[4];
  assert.equal(await mulai(), url, "menekan Mulai lagi tidak menambah waktu");
  const soal = PAKET.get("matematika-1")![0];
  const halaman = await (await r(url, a.ck)).text();
  assert.ok(halaman.includes("sisa waktu") && !halaman.includes("Kunci:") && !halaman.includes(soal.pembahasan.slice(0, 30)), "kunci tidak bocor");
  await r(url, a.ck, { csrf: a.csrf, pilih: String(soal.kunci), ke: "2" });
  assert.equal((await r(url, b.ck)).status, 404, "anak lain");
  assert.equal((await r(url, a.ck, { csrf: "salah", pilih: "1", ke: "2" })).status, 403);
  const kirim = () => r(`/app/tryout/sesi/${id}/kirim`, a.ck, { csrf: a.csrf });
  await kirim();
  const baris = () => ({ ...(raw.prepare("SELECT selesai, benar, skor FROM attempts WHERE id = ?").get(id) as { selesai: number; benar: number; skor: number }) });
  const h1 = baris(); assert.equal(h1.benar, 1); assert.equal(h1.skor, 3);
  await r(url, a.ck, { csrf: a.csrf, pilih: "3", ke: "2" }); await kirim();
  assert.deepEqual(baris(), h1, "setelah dikirim tidak berubah");
  assert.ok((await (await r(`/app/tryout/sesi/${id}/hasil`, a.ck)).text()).includes("Kunci:"));
  // waktu habis: jawaban terlambat ditolak, percobaan dinilai otomatis
  const url2 = await mulai(), id2 = url2.split("/")[4];
  raw.prepare("UPDATE attempts SET tenggat = 1 WHERE id = ?").run(id2);
  await r(url2, a.ck, { csrf: a.csrf, pilih: String(soal.kunci), ke: "2" });
  assert.deepEqual({ ...(raw.prepare("SELECT benar, jawaban FROM attempts WHERE id = ?").get(id2) as object) }, { benar: 0, jawaban: "{}" });
});

import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { PAKET, benar, butirUntuk, nilai, bacaJawab, type Jawab } from "../src/tryout/inti.ts";

import { LOKASI, tulisMis } from "../src/app/data.ts";
import { MATERI, materiUntuk } from "../src/materi/isi.ts";
const HOST = "https://tka-yuk.abc.workers.dev";
test("tryout: 20 paket x 30 soal; kunci sempurna = 100, kosong = 0; tiap tipe dinilai utuh", () => {
  assert.equal(PAKET.size, 20);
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
  assert.ok((await (await r("/app/tryout")).text()).includes("tanpa daftar"));
  const a = await wali("A"), b = await wali("B");
  const mulai = async () => (await r("/app/tryout/matematika-1/mulai", a.ck, { csrf: a.csrf })).headers.get("location")!;
  const url = await mulai(), id = url.split("/")[4];
  assert.equal(await mulai(), url, "menekan Mulai lagi tidak menambah waktu");
  const soal = PAKET.get("matematika-1")![0];
  const halaman = await (await r(url, a.ck)).text();
  assert.ok(/sisa waktu/i.test(halaman) && !halaman.includes("Kunci:") && !halaman.includes(soal.pembahasan.slice(0, 30)), "kunci tidak bocor");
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

test("tryout tamu: tanpa daftar, tersimpan di cookie, tanpa tulisan database, kunci tidak bocor", async () => {
  const { d1, stats } = fakeTkaDb();
  const env = { DB: d1, SITE_URL: "https://tka-yuk.web.id" };
  let ck = "";
  const r = async (path: string, form?: Record<string, string>, origin = HOST) => {
    const x = await app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie: ck, ...(form ? { origin, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString(), redirect: "manual" }, env);
    const n = x.headers.getSetCookie().filter((c) => c.startsWith("tamu-")).pop(); if (n) ck = n.split(";")[0];
    return x;
  };
  const soal = PAKET.get("matematika-1")!, f = { csrf: "tamu" };
  assert.ok((await (await r("/app/tryout/matematika-1")).text()).includes("Mulai sekarang"));
  assert.equal(ck, "", "membuka halaman belum memulai waktu");
  assert.equal((await r("/app/tryout/matematika-1/mulai", f, "https://evil.example")).status, 403);
  const u = (await r("/app/tryout/matematika-1/mulai", f)).headers.get("location")!, sesi = u.slice(0, -2), awal = ck;
  await r("/app/tryout/matematika-1/mulai", f); assert.equal(ck, awal, "Mulai lagi tidak menambah waktu");
  assert.ok(!(await (await r(u)).text()).includes(soal[0].pembahasan.slice(0, 30)));
  assert.equal((await r(u, { ...f, pilih: String(soal[0].kunci), ke: "2" })).headers.get("location"), `${sesi}/2`);
  assert.equal((await r(`${sesi}/hasil`)).headers.get("location"), `${sesi}/selesai`);
  await r(`${sesi}/kirim`, f);
  const h = await (await r(`${sesi}/hasil`)).text();
  assert.ok(h.includes("1 dari 30 soal benar") && h.includes("Kunci:") && !h.includes("/app/sertifikat/"));
  const akhir = ck; await r(u, { ...f, pilih: "0", ke: "2" }); assert.equal(ck, akhir, "setelah dikirim tidak berubah");
  assert.equal(stats.writes, 0);
  ck = `tamu-matematika-1=${encodeURIComponent(JSON.stringify({ m: 1, j: { n1: soal[0].kunci } }))}`;
  assert.ok((await (await r(`${sesi}/hasil`)).text()).includes("1 dari 30 soal benar"), "waktu habis langsung dinilai");
  ck = "tamu-matematika-1=rusak"; assert.equal((await r(u)).status, 404); assert.equal((await r("/app/tryout")).status, 200);
});

test("latihan soal per materi: daftar materi, periksa di server, kunci tidak bocor sebelum dijawab", async () => {
  const { d1 } = fakeTkaDb(); const env = { DB: d1, SITE_URL: "https://tka-yuk.web.id", DEV_LOGIN: "1" };
  const get = (p: string, cookie = "") => app.request(HOST + p, { redirect: "manual", headers: { cookie } }, env);
  const ck = (await app.request(HOST + "/auth/dev", { method: "POST", headers: { origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Ani" }, env)).headers.getSetCookie().find((x) => x.startsWith("sesi="))!.split(";")[0];
  assert.equal((await get("/app/latihan")).headers.get("location"), "/app/peta?lihat=daftar", "alamat lama");
  // Setiap materi milik tepat satu tempat, dan setiap soal punya materi.
  assert.deepEqual(LOKASI.flatMap((l) => l.materi).sort(), MATERI.map((m) => m.slug).sort());
  assert.ok([...PAKET.values()].flat().every((b) => materiUntuk(b)));
  for (const l of LOKASI) { const h = (await Promise.all([1, 2, 3].map(async (n) => (await get(`/app/tempat/${l.id}/${n}`, ck)).text()))).join(""); for (const m of l.materi) assert.ok(h.includes(`/app/materi/${m}"`) && h.includes(`/app/latihan/${m}/1/1`), l.id); }
  const d = "/app/latihan/operasi-hitung/1", set = [...PAKET.values()].flat().filter((b) => materiUntuk(b)?.slug === "operasi-hitung").slice(0, Number(/dari (\d)/.exec(await (await get("/app/latihan/operasi-hitung/1/1")).text())![1])), kode = (j: Jawab) => ([] as number[]).concat(j).join("-");
  const soal = await (await get(`${d}/1`)).text(); assert.ok(set.length >= 4 && !soal.includes("Kunci") && !soal.includes(set[0].pembahasan.slice(0, 30)));
  assert.equal((await get(`${d}/1/periksa?a=`)).status, 302, "belum menjawab");
  assert.equal((await get("/app/latihan/tidak-ada/1/1", ck)).headers.get("location"), "/app/peta?lihat=daftar");
  // Skor dihitung server dari jawaban; alamat yang dipotong atau dikarang dikembalikan ke soal pertama.
  const benarSemua = set.map((b) => kode(b.kunci)).join("_"), x = await get(`${d}/selesai?a=${benarSemua}`);
  assert.ok((await x.text()).includes(`${set.length} dari ${set.length}`)); assert.match(x.headers.get("set-cookie")!, /mis=0\.1\.100/);
  for (const q of ["b=5", "a=1_1", "a=x_x_x_x_x"]) assert.equal((await get(`${d}/selesai?${q}`)).headers.get("location"), `${d}/1`);
  assert.equal(tulisMis("1.1.100", "kpk-fpb", 1, 40), "1.1.100", "nilai terbaik disimpan");
});
test("tryout: panjang pilihan tidak membocorkan kunci, dan setiap paket Matematika punya cukup soal cerita", () => {
  const kata = (s: string) => s.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  for (const [p, b] of PAKET) {
    const pg = b.filter((x) => x.tipe === "PG");
    const bocor = pg.filter((x) => { const n = x.pilihan.map((y) => y.length), k = n[x.kunci as number]; return n.every((v, i) => i === x.kunci || v < k); });
    assert.ok(bocor.length <= 5, `${p}: kunci terpanjang pada ${bocor.length} soal`);
    if (/^matematika-([4-9]|10)$/.test(p)) assert.ok(b.filter((x) => kata(x.pertanyaan) >= 30).length >= 7, `${p}: soal cerita kurang`);
  }
});
test("tingkat: paket atas lebih sulit, dan percobaan lama memakai soal lamanya", async () => {
  const lv = (a: number, z: number) => { const l = [...PAKET].filter(([p]) => p.startsWith("matematika") && Number(p.split("-")[1]) >= a && Number(p.split("-")[1]) <= z).flatMap(([, b]) => b) as unknown as Array<{ level: number }>; return l.filter((x) => x.level === 3).length / l.length; };
  assert.ok(lv(1, 3) < 0.4 && lv(4, 7) > 0.55 && lv(8, 10) > 0.85);
  const { d1 } = fakeTkaDb(), baruSaja = await butirUntuk(d1, "matematika-1", Date.now() + 1e9), dulu = await butirUntuk(d1, "matematika-1", 1797987762428);
  assert.match(dulu[2].pertanyaan + dulu[20].pertanyaan, /rak buku/); assert.notDeepEqual(dulu, baruSaja); assert.equal(dulu.length, 30);
  assert.equal(nilai(dulu, Object.fromEntries(dulu.map((x) => [`n${x.nomor}`, x.kunci])) as Record<string, Jawab>).skor, 100);
});

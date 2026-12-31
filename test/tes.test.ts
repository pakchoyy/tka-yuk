import test from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/index.ts";
import { fakeTkaDb } from "./fake-d1.ts";
import { PAKET } from "../src/tryout/inti.ts";
import { bacaNama, bersihkanTes } from "../src/tes/inti.ts";
const H = "https://tka-yuk.abc.workers.dev";
test("nama murid: nomor absen dibuang, kembar dibedakan, data pribadi ditolak", () => {
  assert.deepEqual(bacaNama("1. Alya\n2) Bagas\n\n03\tCitra \nalya"), ["Alya", "Bagas", "Citra", "alya 2"]);
  for (const x of ["", " \n ", "a@b.id", "Budi 0081234567", "<b>x", "x".repeat(27), Array(61).fill("A").join("\n")]) assert.equal(bacaNama(x), null, x.slice(0, 20));
});
test("tes di kelas: tanpa akun, satu nama satu perangkat, kunci tidak bocor, hanya guru pemilik yang melihat", async () => {
  const { d1, raw } = fakeTkaDb(), env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id" };
  const r = (p: string, cookie = "", form?: Record<string, string>, origin = H) => app.request(H + p, { redirect: "manual", method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString() }, env);
  const t = async (p: string, ck = "") => (await r(p, ck)).text(), ke = (x: Response) => x.headers.get("location");
  const guru = async (nama: string) => { const ck = (await r("/auth/dev", "", { nama })).headers.getSetCookie().find((c) => c.startsWith("sesi="))!.split(";")[0]; return { ck, csrf: (await t("/app/guru/tes/baru", ck)).match(/name="csrf" value="([0-9a-f]+)"/)![1] }; };
  const g = await guru("Pak Guru"), lain = await guru("Guru Lain");
  assert.equal(ke(await r("/app/guru/tes")), "/masuk?ke=guru");
  const isi = { csrf: g.csrf, judul: "Tes awal", paket: "matematika-4", nama: "Alya\nBagas\nCitra" };
  assert.equal((await r("/app/guru/tes", g.ck, isi)).status, 400, "izin wajib"); assert.equal((await r("/app/guru/tes", g.ck, { ...isi, izin: "1", csrf: "x" })).status, 403);
  const u = ke(await r("/app/guru/tes", g.ck, { ...isi, izin: "1" }))!; assert.match(u, /^\/app\/guru\/tes\/\w+$/);
  const { kode } = raw.prepare("SELECT kode FROM class_tests").get() as { kode: string }, id = (n: string) => (raw.prepare("SELECT id FROM class_test_students WHERE nama = ?").get(n) as { id: string }).id;
  for (const p of [u, `${u}/murid/${id("Alya")}`]) assert.equal((await r(p, lain.ck)).status, 404);
  assert.equal((await r(`${u}/hapus`, lain.ck, { csrf: lain.csrf })).status, 404);
  // Murid
  const m = `/app/tes/${kode}`; assert.equal(ke(await r(`/app/tes?kode=${kode.toLowerCase()}`)), m); assert.equal((await r("/app/tes/XXXXXX")).status, 404);
  assert.ok((await t(m)).includes("Alya")); assert.equal(ke(await r(`${m}/soal/1`)), m, "belum pilih nama");
  assert.equal((await r(`${m}/mulai`, "", { murid: id("Alya") }, "https://jahat.example")).status, 403);
  const mulai = await r(`${m}/mulai`, "", { murid: id("Alya") }), ck = mulai.headers.getSetCookie().find((c) => c.startsWith(`tes-${kode}=`))!; assert.ok(/HttpOnly/i.test(ck)); const a = ck.split(";")[0];
  assert.match(ke(await r(`${m}/mulai`, "", { murid: id("Alya") }))!, /p=dipakai/, "nama tidak bisa dipakai dua kali");
  assert.equal(ke(await r(`${m}/soal/1`, a.replace(/.$/, (x) => (x === "0" ? "1" : "0")))), m, "kunci palsu");
  const soal = await t(`${m}/soal/1`, a), P = PAKET.get("matematika-4")!; assert.ok(soal.includes('id="uj"') && !soal.includes(P[0].pembahasan.slice(0, 25)) && !soal.includes("/app/tryout"));
  const jawab = (b: (typeof P)[number]): Record<string, string> => b.tipe === "PG" ? { pilih: String(b.kunci) } : b.tipe === "PGK_MCMA" ? Object.fromEntries((b.kunci as number[]).map((k) => [`p${k}`, String(k)])) : Object.fromEntries((b.kunci as number[]).map((k, i) => [`k${i}`, String(k)]));
  for (const b of P.slice(0, 15)) await r(`${m}/soal/${b.nomor}`, a, { ...jawab(b), ke: "selesai" });
  assert.ok((await t(u, g.ck)).includes("15 dari 30"));
  assert.equal(ke(await r(`${m}/soal/kirim`, a, {})), `${m}/soal/hasil`);
  const hasil = await t(`${m}/soal/hasil`, a); assert.ok(hasil.includes("<b>50</b>") && !hasil.includes("Kunci"), "pembahasan tertutup selama tes dibuka");
  await r(`${m}/soal/16`, a, { ...jawab(P[15]), ke: "selesai" }); assert.equal((raw.prepare("SELECT skor FROM class_test_students WHERE nama='Alya'").get() as { skor: number }).skor, 50);
  const gu = await t(u, g.ck); assert.ok(gu.includes("Skor 50") && gu.includes("Hasil tes Alya") && gu.includes("bukan skor TKA resmi") && !gu.includes("Belum ada tryout"));
  assert.ok((await t(`${u}/murid/${id("Alya")}`, g.ck)).includes("Kunci"));
  // Pindah HP: jawaban dan waktu tetap, perangkat lama terputus.
  const b1 = (await r(`${m}/mulai`, "", { murid: id("Bagas") })).headers.getSetCookie().find((c) => c.startsWith("tes-"))!.split(";")[0]; await r(`${m}/soal/1`, b1, { ...jawab(P[0]), ke: "2" });
  const waktu = () => (raw.prepare("SELECT tenggat FROM class_test_students WHERE nama='Bagas'").get() as { tenggat: number }).tenggat, w = waktu();
  await r(`${u}/hp`, g.ck, { csrf: g.csrf, murid: id("Bagas") }); assert.equal(ke(await r(`${m}/soal/2`, b1)), m);
  const b2 = (await r(`${m}/mulai`, "", { murid: id("Bagas") })).headers.getSetCookie().find((c) => c.startsWith("tes-"))!.split(";")[0]; assert.equal(waktu(), w); assert.ok((await t(u, g.ck)).includes("1 dari 30"));
  // Tutup: yang berjalan dinilai, yang belum mulai ditolak, pembahasan terbuka.
  await r(`${u}/tutup`, g.ck, { csrf: g.csrf }); assert.equal(ke(await r(`${m}/soal/2`, b2)), `${m}/soal/hasil`); assert.ok((await t(`${m}/soal/hasil`, a)).includes("Kunci"));
  assert.match(ke(await r(`${m}/mulai`, "", { murid: id("Citra") }))!, /p=dipakai/); assert.ok((await t(m)).includes("Tes sudah ditutup"));
  await r(`${u}/ulang`, g.ck, { csrf: g.csrf, murid: id("Alya") }); assert.equal((raw.prepare("SELECT mulai FROM class_test_students WHERE nama='Alya'").get() as { mulai: null }).mulai, null);
  // Terhapus otomatis setelah 90 hari, beserta muridnya.
  await bersihkanTes(d1, Date.now() + 89 * 86400_000); assert.equal((raw.prepare("SELECT COUNT(*) n FROM class_tests").get() as { n: number }).n, 1);
  await bersihkanTes(d1, Date.now() + 91 * 86400_000); assert.equal((raw.prepare("SELECT COUNT(*) n FROM class_test_students").get() as { n: number }).n, 0);
});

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
  for (const [k, u] of [["diskusi", "/app/diskusi"], ["paket", "/app/paket"], ["ortu", "/app"], ["https://jahat.example", "/app"], ["constructor", "/app"]]) {
    const x = await r(`/masuk?ke=${k}`), ck = x.headers.getSetCookie().find((c) => c.startsWith("ke="))!.split(";")[0];
    const y = await app.request(HOST + "/auth/dev", { method: "POST", headers: { cookie: ck, origin: HOST, "content-type": "application/x-www-form-urlencoded" }, body: "nama=Uji" }, env);
    assert.equal(y.headers.get("location"), u, k);
  }
  assert.equal((await r("/app/diskusi")).headers.get("location"), "/masuk?ke=diskusi");
  const ke = kuki(await r("/masuk?ke=guru"), "ke");
  const dev = await r("/auth/dev", ke, { nama: "Pak Guru" });
  assert.equal(dev.headers.get("location"), "/app/guru", "guru kembali ke halaman kelas");
  assert.equal((await r("/masuk", kuki(dev, "sesi"))).headers.get("location"), "/app", "sudah masuk tidak ditanya lagi");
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

test("ruang: tiap peran punya menu sendiri, bisa diganti, dan kode kelas diingat sampai anak dibuat", async () => {
  const { d1, raw } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id", ADMIN_EMAILS: "lain@example.invalid" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form && new URLSearchParams(form).toString() }, env);
  const kuki = (x: Response, n: string) => x.headers.getSetCookie().find((c) => c.startsWith(n + "="))?.split(";")[0] ?? "";
  const menu = (h: string) => [...h.match(/<nav class="tabs[\s\S]*?<\/nav>/)![0].matchAll(/<span>([^<]+)<\/span>/g)].map((m) => m[1]).join(",");
  const ck = kuki(await r("/auth/dev", "", { nama: "Bu Sari" }), "sesi"), gk = kuki(await r("/auth/dev", "", { nama: "Pak Guru" }), "sesi"), t = async (p: string, c = ck) => (await r(p, c)).text();
  assert.equal(menu(await t("/app/guru", gk)), "Kelas,Soal,Tanya,Traktir,Akun");
  assert.equal(menu(await t("/app")), "Beranda,Petualangan,Tryout,Traktir,Akun");
  assert.equal(kuki(await r("/app/guru", gk), "ruang"), "ruang=guru");
  assert.ok((await t("/app/profil", gk)).includes('class="lencana">Guru'));
  assert.equal(menu(await t("/traktir", gk)), "Kelas,Soal,Tanya,Traktir,Akun");
  const akun = await t("/app/profil", ck + "; ruang=anak"); assert.ok(akun.includes("/app/data") && akun.includes("/app/kelas") && !/admin|\/app\/guru/i.test(akun), "akun orang tua tanpa menu guru");
  assert.equal(menu(await t("/app/profil", ck + "; ruang=guru")), "Beranda,Petualangan,Tryout,Traktir,Akun", "peran akun mengalahkan cookie lama");
  assert.equal((await r("/app/guru", ck)).headers.get("location"), "/app/data?jadi=guru");
  for (const [p, l] of [["/app", "/app/guru"], ["/app/kelas", "/app/guru"], ["/app/tryout", "/app/guru/soal"]]) assert.equal((await r(p, gk)).headers.get("location"), l);
  assert.ok((await t("/", gk)).includes("Aplikasi guru lainnya") && !(await t("/")).includes("Aplikasi guru lainnya") && (await t("/app/guru/aplikasi", gk)).includes("bantuguruyuk.web.id"));
  // Keluar ada di menu setiap halaman setelah masuk, dengan token; tamu tidak melihatnya.
  const kel = (await t("/")).match(/action="\/keluar"><input type="hidden" name="csrf" value="([0-9a-f]+)"/)!; assert.ok(kel && !(await (await r("/")).text()).includes('action="/keluar"'));
  assert.equal((await r("/app/ortu", ck)).headers.get("location"), "/app"); assert.equal((await r("/app/ruang", ck + "; ruang=guru")).headers.get("location"), "/app/guru");
  assert.equal(menu(await (await r("/app/profil")).text()), "Beranda,Petualangan,Tryout,Traktir,Akun", "tamu melihat menu belajar");
  // Tautan guru: kode tidak hilang walau belum punya profil anak.
  const csrf = (await t("/app")).match(/name="csrf" value="([0-9a-f]+)"/)![1];
  await r("/app/guru/kelas", gk, { csrf: (await t("/app/guru", gk)).match(/name="csrf" value="([0-9a-f]+)"/)![1], nama: "6B" }); const kode = (raw.prepare("SELECT kode FROM classes").get() as { kode: string }).kode;
  const x = await r(`/app/kelas?kode=${kode}`, ck); assert.equal(x.headers.get("location"), "/app"); assert.equal(kuki(x, "kode"), `kode=${kode}`);
  const y = await r("/app/anak", `${ck}; kode=${kode}`, { csrf, nama: "Dika" }); assert.equal(y.headers.get("location"), "/app/kelas");
  assert.ok((await t("/app/kelas", `${ck}; kode=${kode}; ${kuki(y, "anak")}`)).includes("Setuju dan gabung"));
  assert.ok((await t("/app")).includes("Dika mulai belajar"));
});

test("guru: kelas baru langsung dibuka, nama salah diberi tahu, soal dan kunci terbaca tanpa profil anak", async () => {
  const { d1 } = fakeTkaDb();
  const env = { DB: d1, DEV_LOGIN: "1", SITE_URL: "https://tka-yuk.web.id" };
  const r = (path: string, cookie = "", form?: Record<string, string>) => app.request(HOST + path, { method: form ? "POST" : "GET", headers: { cookie, ...(form ? { origin: HOST, "content-type": "application/x-www-form-urlencoded" } : {}) }, body: form ? new URLSearchParams(form).toString() : undefined }, env as never);
  assert.equal((await r("/app/guru/soal/matematika-1")).headers.get("location"), "/masuk?ke=guru");
  const ck = (await r("/auth/dev", "", { nama: "Bu Guru" })).headers.getSetCookie().find((c) => c.startsWith("sesi="))!.split(";")[0];
  const csrf = (await (await r("/app/guru", ck)).text()).match(/name="csrf" value="([0-9a-f]+)"/)![1];
  assert.equal((await r("/app/guru/kelas", ck, { csrf, nama: "<b>" })).headers.get("location"), "/app/guru?p=nama");
  const ke = (await r("/app/guru/kelas", ck, { csrf, nama: 'Kelas 6 "A" & B' })).headers.get("location")!;
  assert.match(ke, /^\/app\/guru\/kelas\/./);
  assert.ok((await (await r(ke, ck)).text()).includes("Kelas 6 &quot;A&quot; &amp; B"));
  const soal = await (await r("/app/guru/soal/bahasa-indonesia-10", ck)).text();
  assert.equal(soal.split('class="pb"').length, 31); assert.ok(soal.includes("Kunci") && soal.includes("Pembahasan"));
});
test("layar pembuka hanya sekali tiap kali dibuka", async () => {
  const a = await app.request(HOST + "/", {}, {} as never), t = await a.text();
  assert.ok(t.includes("Bantu Persiapan TKA") && /TKA Yuk by <svg[\s\S]*?<\/svg> pak\.choyy/.test(t));
  assert.ok(a.headers.getSetCookie().some((c) => c.startsWith("buka=1") && /max-age=10800/i.test(c)));
  assert.ok(!(await (await app.request(HOST + "/", { headers: { cookie: "buka=1" } }, {} as never)).text()).includes('class="buka"'));
  const sw = await app.request(HOST + "/sw.js", {}, {} as never); assert.match(sw.headers.get("content-type")!, /javascript/); assert.ok((await sw.text()).includes("Bantu Persiapan TKA"));
});

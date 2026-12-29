import { test } from "node:test";
import assert from "node:assert/strict";
import app from "../src/index.ts";
import { bacaBuku, tambahCatatan, tulisBuku, type Catatan } from "../src/app/buku.ts";

const B = "https://pratinjau.example.workers.dev";
const kue = (a: string[]) => a.map((x) => x.split(";")[0]).join("; ");

test("kampung: kunci di server, percobaan pertama terpisah, progres tersimpan", async () => {
  let buku = "";
  const get = async (u: string) => {
    const r = await app.fetch(new Request(B + u, { headers: buku ? { cookie: buku } : {} }), {} as never);
    const c = r.headers.getSetCookie(); if (c.length) buku = kue(c.slice(-1));
    return r;
  };
  const js = await (await get("/js/kampung.js")).text();
  assert.ok(!js.includes('"kunci"') && !js.includes('"bahas"'), "kunci tidak ikut ke peramban");
  new Function(js);
  const d = "/app/misi/MATH-BIL-01";
  assert.equal((await get(`${d}/selesai`)).status, 400, "belum dikerjakan");
  assert.deepEqual(await (await get(`${d}/periksa?s=0&pilih=0&ke=1`)).json(), { benar: false });
  assert.equal(((await (await get(`${d}/periksa?s=0&pilih=1&ke=2`)).json()) as { benar: boolean }).benar, true);
  await get(`${d}/periksa?s=1&pilih=0&ke=1`); await get(`${d}/periksa?s=2&pilih=2&ke=1`);
  assert.deepEqual(await (await get(`${d}/selesai`)).json(), { benar: 2, total: 3, akun: false });
  const peta = await (await get("/app/peta")).text();
  assert.ok(/Kampung Bilangan<\/b><small>Bagian 1 dari 3/.test(peta) && peta.includes('class="tmp node berjalan"'));
  for (const u of [`${d}/periksa?s=9&pilih=0`, `${d}/periksa?s=0&pilih=7`]) assert.equal((await get(u)).status, 400);
  assert.equal((await get(`${d}/materi`)).status, 302);
});

test("catatan: cookie tetap di bawah batas peramban dan hasil tiap misi tidak hilang", () => {
  let a: Catatan[] = [{ t: 1, k: "MATH-FRAC-01", j: "C", i: "x", v: 100, m: "m" }];
  for (let i = 0; i < 40; i++) a = tambahCatatan(a.slice(0, 29).concat(a.filter((e) => e.j === "C").slice(0, 1)), { t: 100_000 * (i + 2), k: "INDO-EVIDENCE-01", j: "L", i: `INDO-EVIDENCE-01-L${i}`, v: 1, m: "m" });
  a = [...a.filter((e) => e.j === "L"), { t: 1, k: "MATH-FRAC-01", j: "C", i: "x", v: 100, m: "m" }];
  const teks = tulisBuku(a);
  assert.ok(encodeURIComponent(teks).length <= 3800);
  assert.ok(bacaBuku(teks).some((e) => e.j === "C" && e.k === "MATH-FRAC-01"));
});

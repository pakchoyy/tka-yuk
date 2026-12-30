import test from "node:test";
import assert from "node:assert/strict";
import { kesiapan } from "../src/guru/kesiapan.ts";
const penuh = JSON.stringify(Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`n${i + 1}`, 0])));
const t = (paket: string, skor: number, mulai = 1, jawaban = penuh) => ({ paket, skor, mulai, jawaban });
const id = (...x: ReturnType<typeof t>[]) => kesiapan(x).id;
test("kesiapan: kelompok mengikuti mapel terendah dan butuh data cukup", () => {
  assert.equal(id(), "data"); assert.equal(id(t("matematika-4", 100)), "data", "satu mapel saja");
  assert.equal(id(t("matematika-4", 90), t("bahasa-indonesia-4", 90, 1, '{"n1":0}')), "data", "hampir kosong tidak dihitung");
  assert.equal(id(t("matematika-4", 49), t("bahasa-indonesia-4", 95)), "dampingi");
  assert.equal(id(t("matematika-4", 50), t("bahasa-indonesia-4", 95)), "hampir"); assert.equal(id(t("matematika-4", 74), t("bahasa-indonesia-4", 95)), "hampir");
  assert.equal(id(t("matematika-4", 75), t("bahasa-indonesia-8", 75)), "siap");
  assert.equal(id(t("matematika-1", 100), t("bahasa-indonesia-4", 90)), "hampir", "Pemanasan saja belum cukup");
  assert.equal(kesiapan([t("matematika-4", 20, 1), t("matematika-4", 80, 2), t("bahasa-indonesia-4", 80)]).mtk, 80, "ulangan memakai yang terbaru");
  assert.equal(kesiapan([1, 2, 3, 4].map((n) => t(`matematika-${n}`, n === 1 ? 0 : 60, n))).mtk, 60, "tiga paket terakhir");
});

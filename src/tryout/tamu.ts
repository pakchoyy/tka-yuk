// Tryout tanpa daftar: percobaan disimpan di cookie perangkat, satu per paket. Tidak ada tulisan ke database.
// Isinya boleh diubah pemilik perangkat (hanya memengaruhi hasilnya sendiri); kunci jawaban tetap di server.
import type { Context } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { DURASI, KELONGGARAN, PAKET, butirUntuk, nilai, type Jawab, type Percobaan } from "./inti";

// Paket yang bisa dikerjakan tanpa daftar; selebihnya setelah masuk. Percobaan lama di perangkat tetap bisa dilanjutkan.
export const TAMU_BEBAS = ["matematika-1", "matematika-4", "bahasa-indonesia-1", "bahasa-indonesia-4"];
type C = Context<{ Bindings: Env }>;
type Isi = { m: number; s?: number; j: Record<string, Jawab> };
// Path /app supaya ringkasan di Profil ikut membaca; cookie lama di /app/tryout dihapus saat ditulis ulang.
const AWAL = "tamu-", opsi = { path: "/app" };
const angka = (v: unknown) => Number.isInteger(v) && (v as number) >= -1 && (v as number) < 10;
function baca(c: C, paket: string): Isi | null {
  try {
    const x = JSON.parse(getCookie(c, AWAL + paket) ?? "") as Isi;
    if (!PAKET.has(paket) || !Number.isSafeInteger(x.m) || x.m > Date.now() || !x.j || typeof x.j !== "object") return null;
    const j = Object.fromEntries(Object.entries(x.j).filter(([k, v]) => /^n\d{1,2}$/.test(k) && (angka(v) || (Array.isArray(v) && v.length <= 10 && v.every(angka)))));
    return { m: x.m, s: Number.isSafeInteger(x.s) ? x.s : undefined, j };
  } catch { return null; }
}
const tulis = (c: C, paket: string, x: Isi) => (setCookie(c, AWAL + paket, "", { path: "/app/tryout", maxAge: 0 }), setCookie(c, AWAL + paket, JSON.stringify(x), { ...opsi, maxAge: 30 * 86400, sameSite: "Lax", httpOnly: true, secure: new URL(c.req.url).protocol === "https:" }));

export async function ambilTamu(c: C, id: string): Promise<Percobaan | undefined> {
  const paket = id.startsWith(AWAL) ? id.slice(AWAL.length) : "", x = baca(c, paket); if (!x) return undefined;
  const tenggat = x.m + DURASI, selesai = x.s ?? (Date.now() > tenggat + KELONGGARAN ? tenggat : null);
  const h = selesai === null ? null : nilai(await butirUntuk(c.env.DB!, paket, x.m), x.j);
  return { id, learner_id: "", paket, mulai: x.m, tenggat, selesai, benar: h?.benar ?? null, skor: h?.skor ?? null, jawaban: JSON.stringify(x.j) };
}
export async function riwayatTamu(c: C): Promise<Percobaan[]> {
  const r = await Promise.all([...PAKET.keys()].map((k) => ambilTamu(c, AWAL + k)));
  return r.filter((p) => p !== undefined).sort((a, b) => b.mulai - a.mulai);
}
// Tryout tamu yang sudah dinilai; dipindah ke profil anak saat orang tua masuk.
export const tryoutTamuSelesai = async (c: C) => (await riwayatTamu(c)).filter((p) => p.selesai !== null && p.skor !== null);
export const hapusTamu = (c: C, paket: string) => (setCookie(c, AWAL + paket, "", { ...opsi, maxAge: 0 }), setCookie(c, AWAL + paket, "", { path: "/app/tryout", maxAge: 0 }));
export async function mulaiTamu(c: C, paket: string): Promise<string> {
  const p = await ambilTamu(c, AWAL + paket);
  if (!p || p.selesai !== null) tulis(c, paket, { m: Date.now(), j: {} });
  return AWAL + paket;
}
export const simpanTamu = (c: C, p: Percobaan, nomor: number, jw: Jawab) => tulis(c, p.paket, { m: p.mulai, j: { ...JSON.parse(p.jawaban), [`n${nomor}`]: jw } });
export const kirimTamu = (c: C, p: Percobaan) => tulis(c, p.paket, { m: p.mulai, s: Math.min(Date.now(), p.tenggat), j: JSON.parse(p.jawaban) });

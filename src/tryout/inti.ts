// Tryout: daftar paket, penilaian, dan akses data. Kunci jawaban hanya dipakai di server.
import lama from "../../seed/butir-lama.json";
import baru from "../../seed/butir-baru.json";
import arsip from "../../seed/arsip.json";
const seed = { butir: [...lama.butir, ...baru.butir] };
import { idBaru } from "../auth/sesi";

export const DURASI = 75 * 60_000, KELONGGARAN = 5_000;
export type Butir = { id: string; tersembunyi?: boolean; paket: string; mapel: string; nomor: number; tipe: string; elemen: string; stimulus: string | null; gambar: string | null; pertanyaan: string; pilihan: string[]; label: string[] | null; kunci: number | number[]; pembahasan: string };
export const PAKET = new Map<string, Butir[]>();
for (const b of seed.butir as Butir[]) PAKET.set(b.paket, [...(PAKET.get(b.paket) ?? []), b]);
for (const a of PAKET.values()) a.sort((x, y) => x.nomor - y.nomor);
// Tingkat paket menurut nomornya. "Setara TKA" adalah perkiraan sendiri, mengacu pada contoh soal Pusmendik.
export const TINGKAT = [
  { nama: "Pemanasan", ket: "Untuk yang baru mulai", dari: 1, sampai: 3 },
  { nama: "Setara TKA", ket: "Perkiraan kami, mengikuti contoh Pusmendik", dari: 4, sampai: 7 },
  { nama: "Tantangan", ket: "Lebih banyak soal bertingkat", dari: 8, sampai: 10 },
] as const;
export const tingkatPaket = (p: string) => { const n = Number(p.split("-").pop()); return TINGKAT.find((t) => n >= t.dari && n <= t.sampai)!; };
// Soal yang diganti di seed: percobaan yang dimulai sebelum "sampai" tetap memakai isi lamanya. Diurutkan dari versi terlama.
const ARSIP = new Map<string, Array<{ sampai: number; isi: Partial<Butir> }>>();
for (const a of arsip as Array<{ sampai: number; butir: string; isi: Partial<Butir> }>) ARSIP.set(a.butir, [...(ARSIP.get(a.butir) ?? []), a]);
export const padaWaktu = (b: Butir, saat: number): Butir => (ARSIP.get(b.id) ?? []).filter((a) => saat < a.sampai).reduceRight((x, a) => ({ ...x, ...a.isi }), b);
export const SEMUA = new Map([...PAKET.values()].flat().map((b) => [b.id, b]));
// Soal paket dengan perbaikan admin yang sudah ada pada waktu "sampai" (percobaan lama memakai versi waktu dimulai).
export const butirUntuk = async (db: D1Database, paket: string, sampai: number): Promise<Butir[]> => (await pembaca(db))(paket, sampai);
// Untuk banyak paket atau percobaan sekaligus: perbaikan soal dibaca satu kali, lalu dipilih menurut waktunya.
export async function pembaca(db: D1Database): Promise<(paket: string, sampai: number) => Butir[]> {
  const v = ((await db.prepare("SELECT butir, data, dibuat_pada FROM item_versions ORDER BY dibuat_pada").all()).results as Array<{ butir: string; data: string; dibuat_pada: number }>).map((x) => ({ ...x, isi: JSON.parse(x.data) as Partial<Butir> }));
  return (paket, sampai) => {
    const ubah = new Map(v.filter((x) => x.dibuat_pada <= sampai).map((x) => [x.butir, x.isi]));
    return PAKET.get(paket)!.map((b) => ({ ...padaWaktu(b, sampai), ...ubah.get(b.id) })).filter((b) => !b.tersembunyi);
  };
}
export const namaPaket = (p: string) => `${PAKET.get(p)![0].mapel} ${p.split("-").pop()}`;

export type Jawab = number | number[]; // PG: indeks; MCMA: indeks terpilih; kategori: label per pernyataan (-1 = belum)
export const terisi = (b: Butir, j: Jawab | undefined) => b.tipe === "PG" ? typeof j === "number" : Array.isArray(j) && (b.tipe === "PGK_MCMA" ? j.length > 0 : j.every((v) => v >= 0));
export function benar(b: Butir, j: Jawab | undefined): boolean {
  if (b.tipe === "PG") return j === b.kunci;
  const k = b.kunci as number[];
  return Array.isArray(j) && j.length === k.length && k.every((v, i) => j[i] === v);
}
// Baca jawaban dari isian formulir; nilai di luar rentang dibuang.
export function bacaJawab(b: Butir, f: Record<string, unknown>): Jawab | null {
  const angka = (v: unknown, n: number) => (typeof v === "string" && /^\d$/.test(v) && Number(v) < n ? Number(v) : -1);
  if (b.tipe === "PG") { const v = angka(f.pilih, b.pilihan.length); return v < 0 ? null : v; }
  if (b.tipe === "PGK_MCMA") { const a = b.pilihan.map((_, i) => i).filter((i) => f[`p${i}`] !== undefined); return a.length ? a : null; }
  const a = b.pilihan.map((_, i) => angka(f[`k${i}`], b.label!.length));
  return a.every((v) => v < 0) ? null : a;
}
export function nilai(butir: Butir[], jawab: Record<string, Jawab>) {
  const per = new Map<string, { benar: number; total: number }>();
  let n = 0;
  for (const b of butir) {
    const e = per.get(b.elemen) ?? { benar: 0, total: 0 }; e.total++;
    if (benar(b, jawab[`n${b.nomor}`])) { e.benar++; n++; }
    per.set(b.elemen, e);
  }
  return { benar: n, skor: Math.round((100 * n) / butir.length), elemen: [...per].map(([elemen, v]) => ({ elemen, ...v })) };
}

export type Percobaan = { id: string; learner_id: string; paket: string; mulai: number; tenggat: number; selesai: number | null; benar: number | null; skor: number | null; jawaban: string };
export const ambil = async (db: D1Database, id: string, learnerId: string) =>
  (await db.prepare("SELECT * FROM attempts WHERE id = ? AND learner_id = ?").bind(id, learnerId).all()).results[0] as Percobaan | undefined;
export const riwayat = async (db: D1Database, learnerId: string) =>
  (await db.prepare("SELECT * FROM attempts WHERE learner_id = ? ORDER BY mulai DESC LIMIT 20").bind(learnerId).all()).results as Percobaan[];
// Idempoten: bila sudah ada percobaan berjalan untuk paket ini, yang itu dipakai lagi (waktu tidak bertambah).
export async function mulai(db: D1Database, learnerId: string, paket: string, now: number): Promise<string> {
  await db.prepare("INSERT OR IGNORE INTO attempts (id, learner_id, paket, mulai, tenggat) VALUES (?,?,?,?,?)").bind(idBaru(), learnerId, paket, now, now + DURASI).all();
  return ((await db.prepare("SELECT id FROM attempts WHERE learner_id = ? AND paket = ? AND selesai IS NULL").bind(learnerId, paket).all()).results[0] as { id: string }).id;
}
export const simpanJawab = async (db: D1Database, id: string, nomor: number, j: Jawab, now: number) => {
  await db.prepare("UPDATE attempts SET jawaban = json_set(jawaban, ?, json(?)) WHERE id = ? AND selesai IS NULL AND tenggat >= ?").bind(`$.n${nomor}`, JSON.stringify(j), id, now - KELONGGARAN).all();
};
// Sekali jalan: kiriman kedua tidak mengubah hasil.
export async function kirim(db: D1Database, p: Percobaan, now: number): Promise<void> {
  const h = nilai(await butirUntuk(db, p.paket, p.mulai), JSON.parse(p.jawaban));
  await db.prepare("UPDATE attempts SET selesai = ?, benar = ?, skor = ? WHERE id = ? AND selesai IS NULL").bind(Math.min(now, p.tenggat), h.benar, h.skor, p.id).all();
}

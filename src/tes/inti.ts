// Data Tes di kelas. Kunci jawaban dan penilaian tetap di server; murid dikenali dari kunci acak di cookie perangkatnya.
import { idBaru } from "../auth/sesi";
import { materiUntuk } from "../materi/isi";
import { DURASI, KELONGGARAN, benar, nilai, pembaca, terisi, type Butir, type Jawab } from "../tryout/inti";

export const MAKS_MURID = 60, MAKS_TES = 30, SIMPAN = 90 * 86400_000;
export type Tes = { id: string; guru_id: string; judul: string; paket: string; kode: string; dibuka: number; dibuat_pada: number };
export type Murid = { id: string; tes_id: string; urut: number; nama: string; kunci: string | null; mulai: number | null; tenggat: number | null; selesai: number | null; benar: number | null; skor: number | null; jawaban: string };
const HURUF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // tanpa I, O, 0, 1
const kodeAcak = () => [...crypto.getRandomValues(new Uint8Array(6))].map((x) => HURUF[x % 32]).join("");
export const rapikan = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
const sidik = async (s: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, "0")).join("");

/** Satu nama per baris. Nomor absen di depan dibuang; nama kembar diberi angka supaya bisa dibedakan. */
export function bacaNama(isi: string): string[] | null {
  const n = isi.normalize("NFC").split(/[\n;]/).map((x) => x.replace(/^\s*\d+\s*[.)\t-]?\s*/, "").replace(/\s+/g, " ").trim()).filter(Boolean);
  if (!n.length || n.length > MAKS_MURID || n.some((x) => x.length > 26 || /[<>@]|\d{5}/.test(x))) return null;
  const ada = new Map<string, number>();
  return n.map((x) => { const k = x.toLowerCase(), i = (ada.get(k) ?? 0) + 1; ada.set(k, i); return i > 1 ? `${x} ${i}` : x; });
}
export async function buatTes(db: D1Database, guru: string, judul: string, paket: string, nama: string[], now: number): Promise<string | null> {
  const id = idBaru(), r = await db.batch([
    db.prepare("INSERT INTO class_tests (id, guru_id, judul, paket, kode, dibuat_pada) SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM class_tests WHERE guru_id = ?) < ?").bind(id, guru, judul, paket, kodeAcak(), now, guru, MAKS_TES),
    ...nama.map((n, i) => db.prepare("INSERT INTO class_test_students (id, tes_id, urut, nama) SELECT ?,id,?,? FROM class_tests WHERE id = ?").bind(idBaru(), i + 1, n, id)),
  ]);
  return (r[0].meta as { changes?: number }).changes ? id : null;
}
const satu = async <T>(db: D1Database, sql: string, ...p: unknown[]) => (await db.prepare(sql).bind(...p).all()).results[0] as T | undefined;
export const tesGuru = async (db: D1Database, guru: string) => (await db.prepare("SELECT t.*, COUNT(s.id) n, COUNT(s.selesai) sel FROM class_tests t LEFT JOIN class_test_students s ON s.tes_id = t.id WHERE t.guru_id = ? GROUP BY t.id ORDER BY t.dibuat_pada DESC").bind(guru).all()).results as Array<Tes & { n: number; sel: number }>;
export const tesMilik = (db: D1Database, id: string, guru: string) => satu<Tes>(db, "SELECT * FROM class_tests WHERE id = ? AND guru_id = ?", id, guru);
export const tesKode = (db: D1Database, kode: string) => satu<Tes & { guru: string }>(db, "SELECT t.*, u.nama guru FROM class_tests t JOIN users u ON u.id = t.guru_id AND u.status = 'aktif' WHERE t.kode = ?", kode);

const nilaiMurid = (m: Murid, butir: Butir[]) => nilai(butir, JSON.parse(m.jawaban) as Record<string, Jawab>);
/** Menilai murid yang sudah mulai: semua (saat guru menutup tes) atau hanya yang waktunya habis. */
export async function tutupYangHabis(db: D1Database, t: Tes, l: Murid[], now: number, semua = false): Promise<Murid[]> {
  const perlu = l.filter((m) => m.mulai !== null && m.selesai === null && (semua || now > m.tenggat! + KELONGGARAN));
  if (!perlu.length) return l;
  const baca = await pembaca(db);
  await db.batch(perlu.map((m) => { const h = nilaiMurid(m, baca(t.paket, m.mulai!)); return db.prepare("UPDATE class_test_students SET selesai = ?, benar = ?, skor = ? WHERE id = ? AND selesai IS NULL AND jawaban = ?").bind(Math.min(now, m.tenggat!), h.benar, h.skor, m.id, m.jawaban); }));
  return muridTes(db, t.id);
}
export const muridTes = async (db: D1Database, tes: string) => (await db.prepare("SELECT * FROM class_test_students WHERE tes_id = ? ORDER BY urut").bind(tes).all()).results as Murid[];
export async function pakaiNama(db: D1Database, t: Tes, id: string, now: number): Promise<string | null> {
  const kunci = idBaru() + idBaru();
  const r = await db.prepare("UPDATE class_test_students SET kunci = ?, mulai = COALESCE(mulai, ?), tenggat = COALESCE(tenggat, ?) WHERE id = ? AND tes_id = ? AND kunci IS NULL AND EXISTS (SELECT 1 FROM class_tests WHERE id = ? AND dibuka = 1)").bind(await sidik(kunci), now, now + DURASI, id, t.id, t.id).all();
  return (r.meta as { changes?: number }).changes ? `${id}.${kunci}` : null;
}
export async function muridDari(db: D1Database, t: Tes, cookie: string | undefined, now: number): Promise<Murid | undefined> {
  const [id, kunci] = (cookie ?? "").split("."); if (!id || !kunci) return undefined;
  const m = await satu<Murid>(db, "SELECT * FROM class_test_students WHERE id = ? AND tes_id = ? AND kunci = ?", id, t.id, await sidik(kunci));
  return m && (await tutupYangHabis(db, t, [m], now)).find((x) => x.id === m.id);
}
export const simpanMurid = async (db: D1Database, id: string, nomor: number, j: Jawab, now: number) => { await db.prepare("UPDATE class_test_students SET jawaban = json_set(jawaban, ?, json(?)) WHERE id = ? AND selesai IS NULL AND tenggat >= ?").bind(`$.n${nomor}`, JSON.stringify(j), id, now - KELONGGARAN).all(); };
export const kirimMurid = async (db: D1Database, t: Tes, m: Murid, now: number) => { await tutupYangHabis(db, t, [m], now, true); };
export const aturBuka = async (db: D1Database, id: string, buka: boolean) => { await db.prepare("UPDATE class_tests SET dibuka = ? WHERE id = ?").bind(buka ? 1 : 0, id).all(); };
export const hapusTes = async (db: D1Database, id: string) => { await db.prepare("DELETE FROM class_tests WHERE id = ?").bind(id).all(); };
/** "hp": nama bisa dibuka di perangkat lain, jawaban dan sisa waktu tetap. "ulang": mulai dari awal. */
export const lepasMurid = async (db: D1Database, tes: string, id: string, cara: "hp" | "ulang") => { await db.prepare(`UPDATE class_test_students SET kunci = NULL${cara === "ulang" ? ", mulai = NULL, tenggat = NULL, selesai = NULL, benar = NULL, skor = NULL, jawaban = '{}'" : ""} WHERE id = ? AND tes_id = ?`).bind(id, tes).all(); };
export async function bersihkanTes(db: D1Database, now: number) { await db.prepare("DELETE FROM class_tests WHERE dibuat_pada < ?").bind(now - SIMPAN).all(); }

export const dijawab = (m: Murid, butir: Butir[]) => { const j = JSON.parse(m.jawaban) as Record<string, Jawab>; return butir.filter((b) => terisi(b, j[`n${b.nomor}`])).length; };
export function perMateri(m: Murid, butir: Butir[]) {
  const j = JSON.parse(m.jawaban) as Record<string, Jawab>, per = new Map<string, { b: number; t: number }>();
  for (const x of butir) { const k = materiUntuk(x)?.judul; if (!k) continue; const v = per.get(k) ?? { b: 0, t: 0 }; v.t++; if (benar(x, j[`n${x.nomor}`])) v.b++; per.set(k, v); }
  const l = [...per].map(([judul, v]) => ({ judul, ...v, p: v.b / v.t }));
  return { ulang: l.filter((x) => x.p < 0.6).sort((a, b) => a.p - b.p).slice(0, 3), baik: l.filter((x) => x.p >= 0.6).sort((a, b) => b.p - a.p).slice(0, 2) };
}

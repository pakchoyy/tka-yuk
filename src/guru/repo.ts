// Kelas guru. Setiap fungsi memeriksa pemilik kelas (guru) atau hak wali atas anak.
import { idBaru } from "../auth/sesi";

export const MAKS_KELAS = 10, MAKS_ANGGOTA = 60;
export type Kelas = { id: string; guru_id: string; nama: string; kode: string; guru: string; batas_hampir: number; batas_siap: number };
const HURUF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // tanpa I, O, 0, 1
const kodeAcak = () => [...crypto.getRandomValues(new Uint8Array(8))].map((x) => HURUF[x % 32]).join("");
export const rapikanKode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);

export async function buatKelas(db: D1Database, guruId: string, nama: string, now: number): Promise<string | null> {
  const n = nama.normalize("NFC").replace(/\s+/g, " ").trim();
  if (n.length < 1 || n.length > 40 || /[<>]/.test(n)) return null;
  const id = idBaru();
  const [a] = await db.batch([
    db.prepare("INSERT INTO classes (id, guru_id, nama, kode, dibuat_pada) SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM classes WHERE guru_id = ?) < ?").bind(id, guruId, n, kodeAcak(), now, guruId, MAKS_KELAS),
    db.prepare("INSERT OR IGNORE INTO user_roles (user_id, peran) VALUES (?, 'guru')").bind(guruId),
  ]);
  return (a.meta as { changes?: number }).changes ? id : null;
}
const PILIH = "SELECT c.id, c.guru_id, c.nama, c.kode, c.batas_hampir, c.batas_siap, u.nama AS guru FROM classes c JOIN users u ON u.id = c.guru_id AND u.status = 'aktif'";
export const kelasGuru = async (db: D1Database, guruId: string) => (await db.prepare(`${PILIH} WHERE c.guru_id = ? ORDER BY c.dibuat_pada`).bind(guruId).all()).results as Kelas[];
export const kelasMilik = async (db: D1Database, id: string, guruId: string) => (await db.prepare(`${PILIH} WHERE c.id = ? AND c.guru_id = ?`).bind(id, guruId).all()).results[0] as Kelas | undefined;
export const kelasByKode = async (db: D1Database, kode: string) => (await db.prepare(`${PILIH} WHERE c.kode = ?`).bind(rapikanKode(kode)).all()).results[0] as Kelas | undefined;
export const kelasAnak = async (db: D1Database, learnerId: string) => (await db.prepare(`${PILIH} JOIN memberships m ON m.class_id = c.id WHERE m.learner_id = ? ORDER BY m.disetujui_pada`).bind(learnerId).all()).results as Kelas[];
export async function gabung(db: D1Database, classId: string, learnerId: string, now: number): Promise<boolean> {
  await db.prepare("INSERT OR IGNORE INTO memberships (class_id, learner_id, disetujui_pada) SELECT ?,?,? WHERE (SELECT COUNT(*) FROM memberships WHERE class_id = ?) < ?").bind(classId, learnerId, now, classId, MAKS_ANGGOTA).all();
  return (await db.prepare("SELECT 1 AS ok FROM memberships WHERE class_id = ? AND learner_id = ?").bind(classId, learnerId).all()).results.length > 0;
}
export const keluarKelas = async (db: D1Database, classId: string, learnerId: string) => { await db.prepare("DELETE FROM memberships WHERE class_id = ? AND learner_id = ?").bind(classId, learnerId).all(); };
export const hapusKelas = async (db: D1Database, id: string) => { await db.prepare("DELETE FROM classes WHERE id = ?").bind(id).all(); };

export const aturBatas = async (db: D1Database, id: string, b: { batas_hampir: number; batas_siap: number }) => { await db.prepare("UPDATE classes SET batas_hampir = ?, batas_siap = ? WHERE id = ?").bind(b.batas_hampir, b.batas_siap, id).all(); };
// Untuk ringkasan di dasbor: siswa dan tryout selesai di semua kelas guru ini.
export async function ringkasanGuru(db: D1Database, guruId: string) {
  const q = async <T>(sql: string) => (await db.prepare(sql).bind(guruId).all()).results as T[];
  const dasar = "FROM classes c JOIN memberships m ON m.class_id = c.id JOIN learner_profiles l ON l.id = m.learner_id AND l.dihapus_pada IS NULL";
  return {
    siswa: await q<{ kelas: string; anak: string }>(`SELECT c.id AS kelas, l.id AS anak ${dasar} WHERE c.guru_id = ?`),
    tryout: await q<{ anak: string; paket: string; skor: number; mulai: number; jawaban: string }>(`SELECT DISTINCT a.id, a.learner_id AS anak, a.paket, a.skor, a.mulai, a.jawaban ${dasar} JOIN attempts a ON a.learner_id = l.id WHERE c.guru_id = ? AND a.selesai IS NOT NULL`),
  };
}

// Hanya nama panggilan, progres misi, dan skor tryout. Tidak ada data wali.
export async function laporan(db: D1Database, classId: string) {
  const q = async <T>(sql: string) => (await db.prepare(sql).bind(classId).all()).results as T[];
  const dasar = "FROM memberships m JOIN learner_profiles l ON l.id = m.learner_id AND l.dihapus_pada IS NULL";
  return {
    anak: await q<{ id: string; nama_panggilan: string }>(`SELECT l.id, l.nama_panggilan ${dasar} WHERE m.class_id = ? ORDER BY l.nama_panggilan`),
    misi: await q<{ learner_id: string; misi: string; langkah: string; skor_cek: number | null }>(`SELECT p.learner_id, p.misi, p.langkah, p.skor_cek ${dasar} JOIN mission_progress p ON p.learner_id = l.id WHERE m.class_id = ?`),
    tryout: await q<{ learner_id: string; paket: string; skor: number; mulai: number; jawaban: string }>(`SELECT a.learner_id, a.paket, a.skor, a.mulai, a.jawaban ${dasar} JOIN attempts a ON a.learner_id = l.id WHERE m.class_id = ? AND a.selesai IS NOT NULL ORDER BY a.mulai DESC`),
  };
}

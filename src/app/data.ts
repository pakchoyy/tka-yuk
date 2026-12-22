// Lokasi di peta petualangan. Hanya lokasi yang punya "kode" yang bisa dibuka; sisanya menunggu isi.
export type Status = "berjalan" | "belum" | "selesai" | "segera";
export type Lokasi = { id: string; nama: string; mapel: "Matematika" | "Bahasa Indonesia"; fokus: string; kode?: string; x?: number; y?: number };
export const LOKASI: Lokasi[] = [
  { id: "kampung", nama: "Kampung Bilangan", mapel: "Matematika", fokus: "Nilai tempat bilangan", x: 55, y: 85 },
  { id: "pulau", nama: "Pulau Pecahan", mapel: "Matematika", fokus: "Pecahan senilai", kode: "MATH-FRAC-01", x: 77, y: 51 },
  { id: "gunung", nama: "Gunung Geometri", mapel: "Matematika", fokus: "Geometri dan pengukuran", x: 31, y: 33 },
  { id: "danau", nama: "Danau Data", mapel: "Matematika", fokus: "Tabel dan diagram", x: 72, y: 19 },
  { id: "rumah", nama: "Rumah Bukti", mapel: "Bahasa Indonesia", fokus: "Bukti dalam teks", kode: "INDO-EVIDENCE-01" },
  { id: "menara", nama: "Menara Cerita", mapel: "Bahasa Indonesia", fokus: "Teks bacaan" },
];
export const STATUS_TEKS: Record<Status, string> = { berjalan: "Sedang dikerjakan", belum: "Belum dimulai", selesai: "Selesai", segera: "Segera hadir" };

// Progres satu misi: dari akun anak dan/atau catatan di perangkat.
export type Progres = Map<string, { selesai: boolean; skor: number | null }>;
export const statusLokasi = (l: Lokasi, p: Progres): Status => (!l.kode ? "segera" : !p.has(l.kode) ? "belum" : p.get(l.kode)!.selesai ? "selesai" : "berjalan");

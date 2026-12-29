// Lokasi di peta petualangan. Tiap lokasi berisi beberapa materi; tiap materi punya penjelasan bergambar dan misi (5 soal per misi).
// "kode" = misi cerita yang sudah dibuat khusus untuk lokasi itu.
import { PAKET } from "../tryout/inti";
import { materiUntuk } from "../materi/isi";

export type Status = "berjalan" | "belum" | "selesai";
export type Lokasi = { id: string; nama: string; mapel: "Matematika" | "Bahasa Indonesia"; fokus: string; materi: string[]; kode?: string };
export const LOKASI: Lokasi[] = [
  { id: "kampung", nama: "Kampung Bilangan", mapel: "Matematika", fokus: "Operasi hitung, KPK, FPB, dan persen", materi: ["operasi-hitung", "kpk-fpb", "persen-diskon"], kode: "MATH-BIL-01" },
  { id: "pulau", nama: "Pulau Pecahan", mapel: "Matematika", fokus: "Membandingkan dan menghitung pecahan", materi: ["pecahan-senilai", "hitung-pecahan"], kode: "MATH-FRAC-01" },
  { id: "gunung", nama: "Gunung Geometri", mapel: "Matematika", fokus: "Sudut, luas, dan volume", materi: ["sudut-bangun", "keliling-luas", "volume"] },
  { id: "pasar", nama: "Pasar Ukur", mapel: "Matematika", fokus: "Satuan, waktu, dan kecepatan", materi: ["satuan-waktu"] },
  { id: "danau", nama: "Danau Data", mapel: "Matematika", fokus: "Tabel dan diagram", materi: ["membaca-data"] },
  { id: "rumah", nama: "Rumah Bukti", mapel: "Bahasa Indonesia", fokus: "Mencari informasi di teks dan tabel", materi: ["informasi-tersurat", "tabel-bagan"], kode: "INDO-EVIDENCE-01" },
  { id: "menara", nama: "Menara Cerita", mapel: "Bahasa Indonesia", fokus: "Ide pokok, tokoh, dan makna kata", materi: ["ide-pokok", "tokoh-amanat", "makna-kata"] },
  { id: "balai", nama: "Balai Pendapat", mapel: "Bahasa Indonesia", fokus: "Menanggapi teks", materi: ["menanggapi-teks"] },
];
export const lokasiOleh = (id: string | undefined) => LOKASI.find((l) => l.id === id);
export const lokasiMateri = (slug: string) => LOKASI.find((l) => l.materi.includes(slug));
export const STATUS_TEKS: Record<Status, string> = { berjalan: "Sedang dikerjakan", belum: "Belum dimulai", selesai: "Selesai" };

export const PER_SET = 5;
export const jumlahSet = (soal: number) => Math.max(1, Math.ceil(soal / PER_SET));
const SOAL = new Map<string, number>();
for (const b of [...PAKET.values()].flat()) { const s = materiUntuk(b)?.slug; if (s) SOAL.set(s, (SOAL.get(s) ?? 0) + 1); }

// Progres: kunci = kode misi cerita, atau "m-<materi>:<nomor misi>". Dari akun anak dan/atau catatan di perangkat.
export type Progres = Map<string, { selesai: boolean; skor: number | null }>;
export const kunciMisi = (materi: string, set: number) => `m-${materi}:${set}`;
export function rinci(l: Lokasi, p: Progres): { selesai: number; total: number; mulai: boolean } {
  let selesai = 0, total = 0, mulai = false;
  const hitung = (k: string) => { total++; const x = p.get(k); if (x) mulai = true; if (x?.selesai) selesai++; };
  if (l.kode) hitung(l.kode);
  for (const m of l.materi) for (let i = 1; i <= jumlahSet(SOAL.get(m) ?? 0); i++) hitung(kunciMisi(m, i));
  return { selesai, total, mulai };
}
export const statusLokasi = (l: Lokasi, p: Progres): Status => { const r = rinci(l, p); return r.selesai >= r.total ? "selesai" : r.mulai ? "berjalan" : "belum"; };
export const misiSelesai = (p: Progres) => [...p.values()].filter((x) => x.selesai).length;

// Tiap tempat dibagi 2 atau 3 bagian ("Kampung Bilangan 1, 2, 3") supaya misinya tidak menumpuk.
// Satu materi satu bagian; bila materinya kurang dari itu, materi yang misinya paling banyak dipecah.
export type Bagian = { no: number; materi: string; misi: number[]; kode?: string; pecahan: boolean };
const potong = (n: number, k: number): number[][] => { const a: number[][] = []; for (let i = 0, d = 1; i < k; i++) { const u = Math.ceil((n - d + 1) / (k - i)); a.push(Array.from({ length: u }, (_, j) => d + j)); d += u; } return a; };
const BAGIAN = new Map(LOKASI.map((l) => {
  const n = l.materi.map((m) => jumlahSet(SOAL.get(m) ?? 0)), k = n.map(() => 1), total = n.reduce((a, b) => a + b, 0), mau = Math.max(l.materi.length, total > 9 && l.materi.length !== 2 || total > 20 ? 3 : 2);
  while (k.reduce((a, b) => a + b, 0) < mau) { const i = n.map((x, j) => x / k[j]).reduce((b, x, j, a) => (x > a[b] ? j : b), 0); k[i]++; }
  return [l.id, l.materi.flatMap((m, i) => potong(n[i], k[i]).map((misi) => ({ materi: m, misi, pecahan: k[i] > 1 }))).map((b, i): Bagian => ({ ...b, no: i + 1, ...(i === 0 && l.kode ? { kode: l.kode } : {}) }))] as const;
}));
export const bagian = (l: Lokasi): Bagian[] => BAGIAN.get(l.id)!;
export const kunciBagian = (b: Bagian) => [...(b.kode ? [b.kode] : []), ...b.misi.map((i) => kunciMisi(b.materi, i))];
export const beresBagian = (b: Bagian, p: Progres) => kunciBagian(b).filter((k) => p.get(k)?.selesai).length;
// Bagian yang sedang dikerjakan: yang pertama belum beres.
export const bagianKini = (l: Lokasi, p: Progres): Bagian => bagian(l).find((b) => beresBagian(b, p) < kunciBagian(b).length) ?? bagian(l)[0];
export const urlBagian = (slug: string, misi = 1) => { const l = lokasiMateri(slug)!; return `/app/tempat/${l.id}/${bagian(l).find((b) => b.materi === slug && b.misi.includes(misi))?.no ?? 1}`; };

// Tanpa masuk: dua misi pertama tiap mapel. Selebihnya diperiksa di server (perantara di index.ts).
export const MISI_TAMU = new Set((["Matematika", "Bahasa Indonesia"] as const).flatMap((m) => kunciBagian(bagian(LOKASI.find((l) => l.mapel === m)!)[0]).slice(0, 2)));
// Kunci misi dari alamat halaman pengerjaan; undefined bila bukan halaman misi.
export function misiDariAlamat(path: string): string | undefined {
  const a = /^\/app\/misi\/([^/]+)/.exec(path), b = /^\/app\/latihan\/([^/]+)\/(\d+)\//.exec(path);
  return a ? a[1] : b ? kunciMisi(b[1], Number(b[2])) : undefined;
}

// Tamu: nilai misi disimpan ringkas di cookie "mis" ("nomor materi.misi.skor", dipisah "_"). Pemilik akun: di database.
export const COOKIE_MIS = "mis";
const URUT = LOKASI.flatMap((l) => l.materi);
export function bacaMis(teks: string | undefined): Array<{ materi: string; set: number; skor: number }> {
  return (teks ?? "").split("_").slice(0, 200).flatMap((x) => { const m = /^(\d{1,2})\.(\d{1,2})\.(\d{1,3})$/.exec(x); return m && URUT[+m[1]] && +m[2] >= 1 && +m[3] <= 100 ? [{ materi: URUT[+m[1]], set: +m[2], skor: +m[3] }] : []; });
}
export function tulisMis(lama: string | undefined, materi: string, set: number, skor: number): string {
  const a = bacaMis(lama), ada = a.find((x) => x.materi === materi && x.set === set);
  if (ada) ada.skor = Math.max(ada.skor, skor); else a.push({ materi, set, skor });
  return a.map((x) => `${URUT.indexOf(x.materi)}.${x.set}.${x.skor}`).join("_");
}

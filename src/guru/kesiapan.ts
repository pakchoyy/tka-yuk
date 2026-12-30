// Kelompok kesiapan siswa: perkiraan dari skor tryout, bukan ramalan nilai TKA. Hanya tampil di halaman guru pemilik kelas.
import { PAKET } from "../tryout/inti";

type Percobaan = { paket: string; skor: number; mulai: number; jawaban: string };
export const KELOMPOK = [
  { id: "dampingi", nama: "Perlu didampingi", ket: "Dampingi lebih dulu", latar: "#FFD9CC", teks: "#5A1D0B" },
  { id: "hampir", nama: "Hampir siap", ket: "Kuatkan materi yang lemah", latar: "#FFE7A8", teks: "#3B2A05" },
  { id: "siap", nama: "Siap", ket: "Beri paket Tantangan", latar: "#C5EBD3", teks: "#0C3B22" },
  { id: "data", nama: "Belum cukup data", ket: "Ajak mengerjakan tryout", latar: "#E3E6EC", teks: "#28303D" },
] as const;
export type Kesiapan = { id: (typeof KELOMPOK)[number]["id"]; mtk: number | null; bi: number | null; alasan: string };
export type Batas = { batas_hampir: number; batas_siap: number };
export const BATAS_AWAL: Batas = { batas_hampir: 50, batas_siap: 75 };
export const MIN_JAWAB = 15, TERAKHIR = 3;

const terjawab = (s: string) => { try { return Object.entries(JSON.parse(s) as Record<string, unknown>).filter(([k, v]) => /^n\d+$/.test(k) && v !== null && v !== "" && !(Array.isArray(v) && !v.length)).length; } catch { return 0; } };
const nomor = (p: string) => Number(p.split("-").pop());

/** Batas dari formulir guru: bilangan bulat, 1 <= hampir < siap <= 100. */
export function bacaBatas(h: unknown, s: unknown): Batas | null {
  if (![h, s].every((x) => typeof x === "string" && /^\d{1,3}$/.test(x))) return null;
  const a = Number(h), b = Number(s);
  return a >= 1 && a < b && b <= 100 ? { batas_hampir: a, batas_siap: b } : null;
}
/** Per mata pelajaran: rata-rata 3 paket terakhir (paket yang diulang dihitung sekali, yang terbaru). Kelompok mengikuti nilai yang lebih rendah. */
export function kesiapan(tryout: Percobaan[], batas: Batas = BATAS_AWAL): Kesiapan {
  const ringkas = (mapel: string) => {
    const per = new Map<string, Percobaan>();
    for (const t of [...tryout].sort((a, b) => b.mulai - a.mulai)) if (PAKET.get(t.paket)?.[0].mapel === mapel && !per.has(t.paket) && terjawab(t.jawaban) >= MIN_JAWAB) per.set(t.paket, t);
    const l = [...per.values()].slice(0, TERAKHIR);
    return { n: l.length ? Math.round(l.reduce((x, t) => x + t.skor, 0) / l.length) : null, setara: l.some((t) => nomor(t.paket) >= 4) };
  };
  const m = ringkas("Matematika"), b = ringkas("Bahasa Indonesia"), dasar = { mtk: m.n, bi: b.n };
  if (m.n === null || b.n === null) return { ...dasar, id: "data", alasan: `Belum ada tryout ${m.n === null && b.n === null ? "yang cukup terisi" : m.n === null ? "Matematika yang cukup terisi" : "Bahasa Indonesia yang cukup terisi"}.` };
  const rendah = Math.min(m.n, b.n), lemah = m.n === b.n ? "Matematika dan Bahasa Indonesia" : m.n < b.n ? "Matematika" : "Bahasa Indonesia";
  if (rendah < batas.batas_hampir) return { ...dasar, id: "dampingi", alasan: `Mulai dari ${lemah}.` };
  if (rendah < batas.batas_siap) return { ...dasar, id: "hampir", alasan: `Kuatkan ${lemah}.` };
  if (!m.setara || !b.setara) return { ...dasar, id: "hampir", alasan: `Nilainya baik, tetapi belum mencoba ${m.setara ? "Bahasa Indonesia" : b.setara ? "Matematika" : "kedua mata pelajaran di"} paket 4 ke atas.` };
  return { ...dasar, id: "siap", alasan: "Sudah baik di paket Setara TKA atau Tantangan." };
}

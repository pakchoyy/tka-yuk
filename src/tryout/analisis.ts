// Persentase benar per materi dari beberapa tryout selesai. Dipakai ruang orang tua dan ruang guru.
import { nilai, type Butir } from "./inti";
export type PerMateri = Map<string, { b: number; t: number }>;
const nm = (e: string) => e.replace(/^[A-Z]\.\d+\s+/, "");
// "baca" berasal dari pembaca(db), supaya banyak tryout tidak berarti banyak kueri.
export function tambahMateri(baca: (paket: string, sampai: number) => Butir[], t: { paket: string; mulai: number; jawaban: string }, ...ke: PerMateri[]) {
  let h; try { h = nilai(baca(t.paket, t.mulai), JSON.parse(t.jawaban)); } catch { return; }
  for (const e of h.elemen) for (const m of ke) { const x = m.get(nm(e.elemen)) ?? { b: 0, t: 0 }; x.b += e.benar; x.t += e.total; m.set(nm(e.elemen), x); }
}
export const lemah = (m: PerMateri | undefined, n: number) => [...(m ?? [])].filter(([, v]) => v.t && v.b / v.t < 0.6).sort((a, b) => a[1].b / a[1].t - b[1].b / b[1].t).slice(0, n);

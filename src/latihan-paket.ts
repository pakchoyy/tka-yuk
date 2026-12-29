// Daftar paket untuk halaman depan (10 per mapel, masing-masing 30 soal / 75 menit). Paket 4 ke atas berasal dari seed/butir-baru.json.
import type { Paket } from "./latihan-core";
import { P as mtk1 } from "./latihan/mtk1";
import { P as mtk2 } from "./latihan/mtk2";
import { P as mtk3 } from "./latihan/mtk3";
import { P as bi1 } from "./latihan/bi1";
import { P as bi2 } from "./latihan/bi2";
import { P as bi3 } from "./latihan/bi3";
import baru from "../seed/butir-baru.json";

// Hanya judul dan banyak soal yang dipakai; isi soal dilayani src/tryout.
const dariSeed = (mapel: string): Paket[] => [...new Set(baru.butir.filter((b) => b.mapel === mapel).map((b) => b.paket))].map((id) => ({ id, title: `TKA SD · ${mapel} · Paket ${id.split("-").pop()}`, sub: "", minutes: 75, stims: {}, qs: baru.butir.filter((b) => b.paket === id) as never[] }));

export const MAPEL: Array<{ key: string; name: string; sub: string; color: string; icon: string; pakets: Paket[] }> = [
  { key: "matematika", name: "Matematika", sub: "Bilangan · Geometri & Pengukuran · Data", color: "#2563EB", icon: "➗", pakets: [mtk1, mtk2, mtk3, ...dariSeed("Matematika")] },
  { key: "bahasa-indonesia", name: "Bahasa Indonesia", sub: "Teks sastra & informasi: tekstual, inferensial, evaluasi", color: "#DB2777", icon: "📖", pakets: [bi1, bi2, bi3, ...dariSeed("Bahasa Indonesia")] },
];
export const PAKET: Paket[] = MAPEL.flatMap((m) => m.pakets);
export const paketById = (id: string) => PAKET.find((p) => p.id === id) ?? MAPEL.find((m) => m.key === id)?.pakets[0];

// Panel admin: rincian di balik angka ringkasan (profil anak, tryout selesai, misi selesai). Hanya baca.
import { esc } from "../util";
import { PAKET, namaPaket } from "../tryout/inti";
import { materiOleh } from "../materi/isi";
import { misiByKode } from "../app/konten";
import { JUDUL } from "../kampung/data";
export const JUDUL_AKT = { anak: "Profil anak", tryout: "Tryout selesai", misi: "Misi selesai" } as const;
type T = keyof typeof JUDUL_AKT;
const HAL = 50;
const jam = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(t));
export function namaMisi(k: string): string {
  const m = /^m-(.+):(\d+)$/.exec(k); if (m) return `${materiOleh(m[1])?.judul ?? m[1]}, misi ${m[2]}`;
  return `Misi cerita: ${k === "MATH-BIL-01" ? JUDUL : misiByKode(k)?.skills[0] ?? k}`;
}
const ORTU = "(SELECT u.nama FROM guardian_links g JOIN users u ON u.id = g.user_id WHERE g.learner_id = l.id LIMIT 1) ortu";
const SQL: Record<T, [isi: string, jumlah: string]> = {
  anak: [`SELECT l.nama_panggilan nama, ${ORTU}, l.dibuat_pada waktu, (SELECT COUNT(*) FROM attempts a WHERE a.learner_id = l.id AND a.selesai IS NOT NULL) nt, (SELECT MAX(a.skor) FROM attempts a WHERE a.learner_id = l.id) skor, (SELECT COUNT(*) FROM mission_progress m WHERE m.learner_id = l.id AND m.langkah = 'selesai') nm FROM learner_profiles l WHERE l.dihapus_pada IS NULL ORDER BY l.dibuat_pada DESC`, "SELECT COUNT(*) n FROM learner_profiles WHERE dihapus_pada IS NULL"],
  tryout: [`SELECT l.nama_panggilan nama, ${ORTU}, a.paket apa, a.skor, a.selesai waktu FROM attempts a JOIN learner_profiles l ON l.id = a.learner_id WHERE a.selesai IS NOT NULL ORDER BY a.selesai DESC`, "SELECT COUNT(*) n FROM attempts WHERE selesai IS NOT NULL"],
  misi: [`SELECT l.nama_panggilan nama, ${ORTU}, m.misi apa, m.skor_cek skor, m.diperbarui waktu FROM mission_progress m JOIN learner_profiles l ON l.id = m.learner_id WHERE m.langkah = 'selesai' ORDER BY m.diperbarui DESC`, "SELECT COUNT(*) n FROM mission_progress WHERE langkah = 'selesai'"],
};
type Baris = { nama: string; ortu: string | null; waktu: number; apa?: string; skor: number | null; nt?: number; nm?: number };
export async function isiAktivitas(db: D1Database, t: T, hal: number): Promise<string> {
  const [r, j] = await Promise.all([db.prepare(`${SQL[t][0]} LIMIT ? OFFSET ?`).bind(HAL, (hal - 1) * HAL).all(), db.prepare(SQL[t][1]).all()]);
  const b = r.results as Baris[], n = Number((j.results[0] as { n: number }).n);
  const apa = (x: Baris) => (t === "anak" ? `${x.nm} misi, ${x.nt} tryout selesai` : t === "tryout" ? (PAKET.has(x.apa!) ? namaPaket(x.apa!) : x.apa!) : namaMisi(x.apa!));
  return `<style>.akt{list-style:none;border-radius:22px;background:var(--surface);box-shadow:var(--sh);overflow:hidden}main .akt{padding:0;margin-top:14px}.akt li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;margin:0;padding:12px 16px;overflow-wrap:anywhere}.akt li+li{border-top:1px solid var(--rule)}.akt b{font-size:17px}.akt span{display:block;font-size:15px;line-height:1.4}.akt small{display:block;font-size:13.5px;line-height:1.4;color:var(--mut)}.akt em{font-style:normal;text-align:center;font-weight:900;font-size:22px;line-height:1.1;color:var(--pri)}.akt em small{font-size:12px;font-weight:700}.ptab{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border-radius:18px;background:var(--surface);box-shadow:var(--sh);margin:14px 0}.ptab a{display:grid;place-items:center;min-height:48px;padding:4px;border-radius:14px;color:var(--fg);font-size:14px;font-weight:800;line-height:1.25;text-align:center;text-decoration:none}.ptab a[aria-current]{background:var(--pri);color:var(--pri-ink)}</style>
<h1>${JUDUL_AKT[t]}</h1><nav class="ptab" aria-label="Jenis aktivitas">${(Object.keys(JUDUL_AKT) as T[]).map((k) => `<a href="/app/admin/aktivitas?t=${k}"${k === t ? ' aria-current="page"' : ""}>${{ anak: "Anak", tryout: "Tryout", misi: "Misi" }[k]}</a>`).join("")}</nav>
<p class="muted">${n} ${t === "anak" ? "profil" : t}, yang terbaru di atas.</p>
${b.length ? `<ul class="akt">${b.map((x) => `<li><div><b>${esc(x.nama)}</b><span>${esc(apa(x))}</span><small>${x.ortu ? `Akun: ${esc(x.ortu)}` : "Tanpa akun orang tua"} · ${t === "anak" ? "dibuat " : ""}${jam(x.waktu)}</small></div>${x.skor === null ? "" : `<em>${x.skor}<small>${t === "anak" ? "skor tertinggi" : "skor"}</small></em>`}</li>`).join("")}</ul>` : `<p class="callout">Belum ada.</p>`}
${n > HAL ? `<div class="row">${hal > 1 ? `<a class="btn" href="/app/admin/aktivitas?t=${t}&hal=${hal - 1}">Sebelumnya</a>` : ""}${hal * HAL < n ? `<a class="btn" href="/app/admin/aktivitas?t=${t}&hal=${hal + 1}">Berikutnya</a>` : ""}</div>` : ""}`;
}

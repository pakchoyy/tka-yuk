// Hasil per materi untuk dua mapel sekaligus. Bahasa Indonesia punya puluhan jenis soal, jadi dikelompokkan menurut kompetensinya (A, B, C).
import { esc } from "../util";
import { SEMUA } from "./inti";
import type { PerMateri } from "./analisis";
const BI: Record<string, string> = { A: "Menemukan informasi", B: "Memahami isi bacaan", C: "Menanggapi bacaan" };
const MAPEL = ["Matematika", "Bahasa Indonesia"] as const;
const ASAL = new Map([...SEMUA.values()].map((b) => { const m = /^([A-Z])\.\d+\s+(.*)$/.exec(b.elemen); return [m ? m[2] : b.elemen, { mapel: b.mapel, grup: m ? BI[m[1]] ?? m[2] : b.elemen }]; }));
export const KEMAMPUAN_CSS = `.kmp{display:grid;gap:16px}main .kmp>*{margin:0}.kmp h4{margin:0 0 8px;font-size:16px}.kmp ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}main .kmp ul{padding:0}.kmp li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 10px;font-size:15px;line-height:1.3;font-weight:700}.kmp li em{font-style:normal;font-weight:900}.kmp li i{grid-column:1/-1;height:10px;border-radius:10px;background:var(--rule);overflow:hidden}.kmp li i::after{content:"";display:block;height:100%;width:max(10px,var(--v));border-radius:10px;background:var(--ok)}.kmp .rdh i::after{background:var(--bad)}.kmp .rdh em{color:var(--bad)}.kmp li small{grid-column:1/-1;font-weight:500;font-size:14px;color:var(--mut)}.kmp p{font-size:15px;color:var(--mut)}`;
export function kemampuan(m: PerMateri | undefined): string {
  return `<div class="kmp">${MAPEL.map((mapel) => {
    const g = new Map<string, { b: number; t: number; sub: Array<[string, number]> }>();
    for (const [e, v] of m ?? []) { const a = ASAL.get(e); if (a?.mapel !== mapel || !v.t) continue; const x = g.get(a.grup) ?? { b: 0, t: 0, sub: [] }; x.b += v.b; x.t += v.t; if (a.grup !== e && v.b / v.t < 0.6) x.sub.push([e, v.b / v.t]); g.set(a.grup, x); }
    const baris = [...g].sort((a, b) => a[1].b / a[1].t - b[1].b / b[1].t).map(([n, v]) => { const p = Math.round((100 * v.b) / v.t), r = p < 60, s = v.sub.sort((a, b) => a[1] - b[1]).slice(0, 2).map((x) => x[0].toLowerCase()); return `<li class="${r ? "rdh" : ""}"><span>${esc(n)}</span><em>${p}%</em><i style="--v:${p}%"></i>${r ? `<small>Perlu diulang${s.length ? `: ${esc(s.join(", "))}` : ""}</small>` : ""}</li>`; }).join("");
    return `<div><h4>${mapel}</h4>${baris ? `<ul>${baris}</ul>` : `<p>Belum ada tryout ${mapel}.</p>`}</div>`; }).join("")}</div>`;
}

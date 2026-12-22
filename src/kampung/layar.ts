// Tampilan peta Matematika dan halaman Misi 1. Interaksi ada di klien.ts; tanpa JavaScript peta tetap bisa dipakai.
import { esc } from "../util";
import { appPage } from "../app/layout";
import { LOKASI, statusLokasi, type Progres } from "../app/data";
import { JUDUL, KODE, TOPIK } from "./data";
import { KAMPUNG_SVG, PETA_SVG } from "./gambar";

// Posisi penanda di gambar (persen) dan urutan lokasi.
const POS: Record<string, [number, number]> = { kampung: [32, 86.4], pulau: [51, 68], gunung: [15, 49], pasar: [51, 31], danau: [16, 14] };

export const PETA_CSS = `<style>
.pm{position:relative;max-width:440px;margin:12px auto 0;overflow:hidden;border-radius:var(--r2)}
.peta-art{display:block;width:100%;height:auto;aspect-ratio:400/500}
.tmp{position:absolute;transform:translate(-24px,-50%);display:grid;grid-template-columns:48px auto;gap:0 5px;align-items:center;min-height:48px;text-decoration:none;color:#123F31;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:opacity .2s}
.tmp i{grid-row:1/3;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#1F7A63;color:#fff;border:3px solid #FFF9EA;font-style:normal;font-weight:900;font-size:20px}
.tmp b{justify-self:start;background:#FFF9EA;border-radius:10px;padding:1px 8px;font-size:16px;line-height:1.2;font-weight:800;max-width:104px}
.tmp small{justify-self:start;background:#FFF9EA;border-radius:8px;padding:1px 7px;font-size:13px;line-height:1.35;font-weight:700;white-space:nowrap}
.tmp[aria-current=true] i{background:#FFC94D;color:#123F31;box-shadow:0 0 0 4px #123F31}.tmp:active i{transform:scale(.93)}.tmp:focus-visible{outline:3px solid var(--pri);outline-offset:2px;border-radius:14px}
#pm-mulai[hidden]{display:none}.panel{max-width:440px;margin:12px auto 0;text-align:center;scroll-margin-bottom:96px}
.pm .tmp.node,.pm .tmp.node:active{transform:translate(-24px,-50%);white-space:normal;min-height:48px;font-size:16px;background:none;border:0;box-shadow:none;padding:0;width:auto;height:auto;color:#123F31}
.pm .peta-art{transform-origin:var(--ox,32%) var(--oy,86%)}
.pm.dekat .peta-art{transform:scale(2.6);opacity:0}.pm.dekat .tmp{opacity:0}
.pm .peta-art{transition:transform .75s cubic-bezier(.5,0,.2,1),opacity .35s ease .4s}
@media(max-width:340px){.tmp{grid-template-columns:40px auto}.tmp i{width:40px;height:40px;font-size:18px;margin-left:4px}.tmp b{padding:1px 5px}.tmp small{font-size:12px;padding:1px 4px}}
@media(prefers-reduced-motion:reduce){.pm .peta-art,.tmp{transition:none}}
</style>`;

export function petaMatematika(p: Progres): string {
  const math = LOKASI.filter((l) => l.mapel === "Matematika");
  const tanda = math.map((l, i) => {
    const [x, y] = POS[l.id], st = statusLokasi(l, p), selesai = st === "selesai";
    const ket = l.id === "kampung" ? (selesai ? "1 misi selesai" : "Mulai di sini") : l.kode ? (selesai ? "Selesai" : "") : "Segera hadir";
    return `<a class="tmp node ${st}" style="left:${x}%;top:${y}%" href="${l.kode ? `/app/misi/${l.kode}` : "#panel"}" data-id="${l.id}" data-nama="${esc(l.nama)}" data-fokus="${esc(l.id === "kampung" ? TOPIK : l.fokus)}" data-kode="${l.kode ?? ""}" data-ket="${esc(ket)}"${l.id === "kampung" ? ' aria-current="true"' : ""}><i aria-hidden="true">${selesai ? "✓" : i + 1}</i><b>${esc(l.nama)}</b>${ket ? `<small>${ket}</small>` : ""}</a>`;
  }).join("");
  const k = math[0];
  return `<div class="pm" id="pm">${PETA_SVG}${tanda}</div>
<section class="card panel" id="panel" aria-live="polite"><h2 id="pn">${esc(k.nama)}</h2><p id="pf">${esc(TOPIK)}</p><p class="small muted" id="pk">${statusLokasi(k, p) === "selesai" ? "1 misi selesai. Masih ada misi lain yang disiapkan." : "Misi 1: " + esc(JUDUL)}</p><a class="btn pri block" id="pm-mulai" href="/app/misi/${KODE}">Mulai</a></section><script src="/js/kampung.js" defer></script>`;
}

const CSS = `<style>
.kampung-art{display:block;width:100%;height:auto;aspect-ratio:400/110;border-radius:var(--r2)}
.panggung{text-align:center}.panggung h2:focus{outline:none}main .panggung>div>*+*{margin-top:14px}.panggung p{font-size:17px}.hitung{font-size:30px;font-weight:900;line-height:1.3;min-height:40px;font-variant-numeric:tabular-nums}
.kel{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}main .kel{padding:0}.kel li{width:calc(33.333% - 6px);max-width:120px;min-width:84px;border-radius:14px;padding:6px 4px;background:var(--pri-soft);font-size:13px;font-weight:700;line-height:1.3}.kel li.sorot{box-shadow:0 0 0 3px var(--acc)}.kel svg{display:block;width:100%;height:auto}
.masuk-apel{animation:apel .45s ease-out backwards}@keyframes apel{from{transform:translateY(-14px);opacity:0}}
.pilihan{display:grid;gap:10px}main .pilihan{margin-top:14px}.pilihan .btn{font-size:20px;min-height:56px}.pilihan .btn[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--pri)}
.halus{animation:muncul .35s ease-out}@keyframes muncul{from{opacity:0}}
.aksi-misi{display:grid;gap:10px}
@media(prefers-reduced-motion:reduce){.masuk-apel,.halus{animation:none}}
</style>`;
export function misiKampung(): string {
  return appPage({ title: JUDUL, active: "petualangan", nav: false, body: `${CSS}<a class="btn" href="/app/peta?dari=kampung"><span aria-hidden="true">←</span>&nbsp;Kembali ke peta</a>${KAMPUNG_SVG}<p class="kode">Kampung Bilangan · Misi 1</p><h1>${esc(JUDUL)}</h1>
<div id="misi" class="card panggung" aria-live="polite"><noscript><p>Misi ini perlu JavaScript. Aktifkan JavaScript, atau pilih misi lain dari <a href="/app/peta">peta</a>.</p></noscript></div><script src="/js/kampung.js" defer></script>` });
}

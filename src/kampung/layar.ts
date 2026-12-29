// Tampilan peta Matematika dan halaman Misi 1. Interaksi ada di klien.ts; tanpa JavaScript peta tetap bisa dipakai.
import { esc } from "../util";
import { appPage } from "../app/layout";
import { LOKASI, statusLokasi, type Lokasi, type Progres } from "../app/data";
import { JUDUL, KODE, TOPIK } from "./data";
import { KAMPUNG_SVG } from "./gambar";

// Peta petualangan: gambar latar apa adanya (public/img), penanda lokasi berupa kontrol semantik di atasnya.
// Posisi penanda = titik tengah (persen lebar, persen tinggi gambar 724×2172), di rumput dekat bangunan, tidak menutup jalur.
export type MapelPeta = "mtk" | "bi";
export const PETA_MAPEL: Record<MapelPeta, { nama: string; gambar: string; alt: string }> = {
  mtk: { nama: "Matematika", gambar: "/img/peta-mtk.webp", alt: "Peta Matematika: jalan setapak dari kampung di bawah, melewati pulau, gunung, dan pasar, sampai danau di atas." },
  bi: { nama: "Bahasa Indonesia", gambar: "/img/peta-bi.webp", alt: "Peta Bahasa Indonesia: jalan setapak dari rumah baca di bawah, melewati jembatan dan menara, sampai balai di atas." },
};
// Lokasi ketiga Bahasa Indonesia ada di gambar tapi belum punya materi: hanya tampil sebagai "Segera hadir".
export const LOKASI_PETA: Lokasi[] = [...LOKASI, { id: "balai", nama: "Balai Pendapat", mapel: "Bahasa Indonesia", fokus: "Menilai dan menanggapi teks" }];
const POS: Record<string, [number, number]> = { kampung: [40, 90.5], pulau: [60, 49], gunung: [21, 31.5], pasar: [79, 35.5], danau: [78, 9.5], rumah: [24, 90], menara: [24, 40], balai: [78, 11] };
export const lokasiMapel = (m: MapelPeta) => LOKASI_PETA.filter((l) => (l.mapel === "Matematika") === (m === "mtk"));

export const PETA_CSS = `<style>
.segp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:0 0 12px;padding:5px;border-radius:999px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--rule)}.segp a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:0 6px;border-radius:999px;font-weight:800;font-size:14.5px;line-height:1.15;color:var(--fg);text-decoration:none}.segp a[aria-current=page]{background:var(--pri);color:var(--pri-ink)}
.pm-bingkai{position:relative;max-width:480px;margin:0 auto;border-radius:var(--r2);overflow:hidden;box-shadow:var(--sh);background:#9CCB5B}
.pm{position:relative}.peta-art{display:block;width:100%;height:auto;aspect-ratio:724/2172}
.pm.gagal .peta-art{visibility:hidden}.pm-gagal{display:none;position:absolute;left:12px;right:12px;top:12px;margin:0;padding:10px 12px;border-radius:14px;background:#FFF9EA;color:#123F31;font-weight:700;font-size:14px}.pm.gagal .pm-gagal{display:block}
.tmp{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:3px;min-width:44px;min-height:44px;padding:0;border:0;background:none;font:inherit;text-align:center;text-decoration:none;color:#123F31;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.tmp i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#1F7A63;color:#fff;border:3px solid #FFF9EA;box-shadow:0 2px 0 rgba(18,63,49,.35);font-style:normal;font-weight:900;font-size:19px}
.pm .tmp.node,.pm .tmp.node.belum,.pm .tmp.node.berjalan,.pm .tmp.node.selesai,.pm .tmp.node.segera{padding:0;border-radius:16px;background:none;box-shadow:none;color:#123F31;font-weight:inherit;gap:3px}.pm .tmp.node:active{transform:translate(-50%,-50%)}
.tmp.segera i{background:#7A8B84}.tmp.selesai i{background:#15803D}
.tmp span{display:block;max-width:150px;padding:4px 10px 5px;border-radius:12px;background:#FFF9EA;box-shadow:0 2px 0 rgba(18,63,49,.25);line-height:1.2}
.tmp b{display:block;font-size:15px;font-weight:800}.tmp small{display:block;font-size:12.5px;font-weight:700;color:#3F5A52}
.tmp[aria-current=true] i{background:#FFC94D;color:#123F31;box-shadow:0 0 0 4px #123F31}
.tmp:active i{transform:scale(.93)}.tmp:focus-visible{outline:3px solid #123F31;outline-offset:3px;border-radius:16px}
/* Peta ikut gulir halaman (tidak ada gulir di dalam gulir). Keterangan tempat menempel di atas menu bawah. */
.panel{position:sticky;bottom:calc(81px + env(safe-area-inset-bottom,0px));z-index:5;max-width:480px;margin:12px auto 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:12px 14px}
main .panel>*{margin:0}.panel h2{grid-column:1;font-size:18px;line-height:1.25}.panel p{grid-column:1;font-size:14px;line-height:1.35}#pf{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
main .panel .btn{grid-column:2;grid-row:1/4;width:auto;min-width:96px;margin:0}#pm-mulai[hidden]{display:none}
@media(min-width:900px){.panel{bottom:16px}}
.pm .peta-art{transform-origin:var(--ox,40%) var(--oy,90%);transition:transform .7s cubic-bezier(.5,0,.2,1),opacity .35s ease .35s}.pm.dekat .peta-art{transform:scale(2.4);opacity:0}.pm.dekat .tmp{opacity:0}
@media(max-width:370px){.tmp span{max-width:128px;padding:3px 8px 4px}.tmp b{font-size:14px}.tmp small{font-size:12px}}
@media(prefers-reduced-motion:reduce){.pm .peta-art{transition:none}}
</style>`;

const KET = (l: Lokasi, p: Progres, pertama: boolean) => { const st = statusLokasi(l, p); return st === "segera" ? "Segera hadir" : st === "selesai" ? (l.id === "kampung" ? "1 misi selesai" : "Selesai") : st === "berjalan" ? "Sedang dikerjakan" : pertama ? "Mulai di sini" : "Belum dimulai"; };
export function petaMapel(p: Progres, m: MapelPeta): string {
  const lok = lokasiMapel(m), info = PETA_MAPEL[m];
  const tanda = lok.map((l, i) => {
    const [x, y] = POS[l.id], st = statusLokasi(l, p), ket = KET(l, p, i === 0), fokus = l.id === "kampung" ? TOPIK : l.fokus;
    const data = `data-id="${l.id}" data-nama="${esc(l.nama)}" data-fokus="${esc(fokus)}" data-kode="${l.kode ?? ""}" data-ket="${esc(ket)}" data-urut="${i + 1}"`;
    const isi = `<i aria-hidden="true">${st === "selesai" ? "✓" : i + 1}</i><span><b>${esc(l.nama)}</b><small>${ket}</small></span>`;
    const nama = `${i + 1}. ${esc(l.nama)}, ${ket}`;
    return l.kode
      ? `<a class="tmp node ${st}" style="left:${x}%;top:${y}%" href="/app/misi/${l.kode}" aria-label="${nama}" ${data}${i === 0 ? ' aria-current="true"' : ""}>${isi}</a>`
      : `<button class="tmp node segera" type="button" style="left:${x}%;top:${y}%" aria-label="${nama}. Materi belum tersedia" aria-controls="panel" ${data}>${isi}</button>`;
  }).join("");
  const k = lok[0], kf = k.id === "kampung" ? TOPIK : k.fokus;
  return `<div class="pm-bingkai"><div class="pm-gulir" id="pm-gulir" data-mapel="${m}" tabindex="-1"><div class="pm" id="pm"><img class="peta-art" src="${info.gambar}" width="724" height="2172" alt="${esc(info.alt)}" decoding="async"><p class="pm-gagal" role="status">Gambar peta tidak dapat dimuat. Lokasi tetap bisa dipilih, atau buka Semua materi.</p>${tanda}</div></div></div>
<section class="card panel" id="panel" aria-live="polite"><h2 id="pn">${esc(k.nama)}</h2><p id="pf">${esc(kf)}</p><p class="small muted" id="pk">${k.kode ? (k.id === "kampung" && statusLokasi(k, p) !== "selesai" ? "Misi 1: " + esc(JUDUL) : KET(k, p, true)) : "Materi belum tersedia. Tempat ini sedang disiapkan."}</p>${k.kode ? `<a class="btn pri block" id="pm-mulai" href="/app/misi/${k.kode}">Mulai</a>` : `<a class="btn pri block" id="pm-mulai" href="#" hidden>Mulai</a>`}</section><script src="/js/kampung.js" defer></script>`;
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

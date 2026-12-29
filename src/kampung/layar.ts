// Tampilan peta Matematika dan halaman Misi 1. Interaksi ada di klien.ts; tanpa JavaScript peta tetap bisa dipakai.
import { esc } from "../util";
import { appPage } from "../app/layout";
import { bagian, bagianKini, LOKASI, rinci, statusLokasi, type Lokasi, type Progres } from "../app/data";
import { JUDUL } from "./data";
import { MASKOT_CSS, maskot } from "../maskot";
import { KAMPUNG_SVG } from "./gambar";

// Peta petualangan: gambar latar apa adanya (public/img), penanda lokasi berupa kontrol semantik di atasnya.
// Posisi penanda = titik tengah (persen lebar, persen tinggi gambar 724×2172), di rumput dekat bangunan, tidak menutup jalur.
export type MapelPeta = "mtk" | "bi";
export const PETA_MAPEL: Record<MapelPeta, { nama: string; gambar: string; alt: string }> = {
  mtk: { nama: "Matematika", gambar: "/img/peta-mtk.webp", alt: "Peta Matematika: jalan setapak dari kampung di bawah, melewati pulau, gunung, dan pasar, sampai danau di atas." },
  bi: { nama: "Bahasa Indonesia", gambar: "/img/peta-bi.webp", alt: "Peta Bahasa Indonesia: jalan setapak dari rumah baca di bawah, melewati jembatan dan menara, sampai balai di atas." },
};
// Bangunan tiap tempat pada gambar: titik tengah dan lebar (bagian dari lebar/tinggi gambar), untuk mendekat dan untuk kepala halaman tempat.
const BANGUNAN: Record<string, [number, number, number]> = { kampung: [0.36, 0.782, 0.66], pulau: [0.7, 0.572, 0.62], gunung: [0.3, 0.412, 0.62], pasar: [0.74, 0.262, 0.6], danau: [0.31, 0.112, 0.64], rumah: [0.32, 0.785, 0.62], menara: [0.74, 0.428, 0.6], balai: [0.31, 0.112, 0.64] };
const SAPA: Record<string, string> = {
  kampung: "Di sini kamu belajar menghitung: urutan operasi, KPK, FPB, dan persen.", pulau: "Di sini kamu belajar membandingkan dan menghitung pecahan.", gunung: "Di sini kamu belajar sudut, luas, dan volume.", pasar: "Di sini kamu belajar satuan, waktu, dan kecepatan.", danau: "Di sini kamu belajar membaca tabel dan diagram.",
  rumah: "Di sini kamu belajar mencari informasi di dalam teks dan tabel.", menara: "Di sini kamu belajar ide pokok, tokoh cerita, dan makna kata.", balai: "Di sini kamu belajar memberi tanggapan pada bacaan.",
};
export const gambarTempat = (l: Lokasi, w = 600): string => {
  const [x, y] = BANGUNAN[l.id], h = Math.min(w, 340), vx = Math.min(724 - w, Math.max(0, x * 724 - w / 2)), vy = Math.max(0, y * 2172 - h / 2);
  return `<svg class="tgbr" viewBox="${Math.round(vx)} ${Math.round(vy)} ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(l.nama)}"><image href="${PETA_MAPEL[l.mapel === "Matematika" ? "mtk" : "bi"].gambar}" width="724" height="2172"/></svg>`;
};
const POS: Record<string, [number, number]> = { kampung: [40, 90.5], pulau: [60, 49], gunung: [21, 31.5], pasar: [79, 35.5], danau: [78, 9.5], rumah: [24, 90], menara: [24, 40], balai: [78, 11] };
export const lokasiMapel = (m: MapelPeta) => LOKASI.filter((l) => (l.mapel === "Matematika") === (m === "mtk"));

export const PETA_CSS = `<style>
@media(max-width:359px){.segp a{font-size:13px!important;padding-left:2px!important;padding-right:2px!important}}body:not(.ujian) #isi>.segp{position:sticky;top:6px;z-index:7}.segp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:0 0 12px;padding:5px;border-radius:999px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--rule)}.segp a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:0 6px;border-radius:999px;font-weight:800;font-size:14.5px;line-height:1.15;color:var(--fg);text-decoration:none}.segp a[aria-current=page]{background:var(--pri);color:var(--pri-ink)}
.pm-bingkai{position:relative;max-width:480px;margin-left:auto;margin-right:auto;border-radius:var(--r2);overflow:hidden;box-shadow:var(--sh);background:#9CCB5B}
@media(max-width:520px){.pm-bingkai{margin-left:-16px!important;margin-right:-16px!important;border-radius:0}}
.pm{position:relative}.peta-art{display:block;width:100%;height:auto;aspect-ratio:724/2172}
.pm.gagal .peta-art{visibility:hidden}.pm-gagal{display:none;position:absolute;left:12px;right:12px;top:12px;margin:0;padding:10px 12px;border-radius:14px;background:#FFF9EA;color:#123F31;font-weight:700;font-size:14px}.pm.gagal .pm-gagal{display:block}
.tmp{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:3px;min-width:44px;min-height:44px;padding:0;border:0;background:none;font:inherit;text-align:center;text-decoration:none;color:#123F31;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.tmp i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#1F7A63;color:#fff;border:3px solid #FFF9EA;box-shadow:0 2px 0 rgba(18,63,49,.35);font-style:normal;font-weight:900;font-size:19px}
.pm .tmp.node,.pm .tmp.node.belum,.pm .tmp.node.berjalan,.pm .tmp.node.selesai,.pm .tmp.node.segera{padding:0;border-radius:16px;background:none;box-shadow:none;color:#123F31;font-weight:inherit;gap:3px}.pm .tmp.node:active{transform:translate(-50%,-50%)}
.tmp.selesai i{background:#15803D}
.tmp span{display:block;white-space:nowrap;padding:4px 10px 5px;border-radius:12px;background:#FFF9EA;box-shadow:0 2px 0 rgba(18,63,49,.25);line-height:1.2}
.tmp b{display:block;font-size:15px;font-weight:800}.tmp small{display:block;font-size:12.5px;font-weight:700;color:#3F5A52}
.tmp i{position:relative;isolation:isolate}.tmp i::before{content:"";position:absolute;z-index:-2;inset:-9px;border-radius:50%;background:conic-gradient(#FFC94D var(--n,0%),rgba(18,63,49,.45) 0)}.tmp i::after{content:"";position:absolute;z-index:-1;inset:0;border-radius:50%;background:inherit}
.tmp[aria-current=true] i{background:#FFC94D;color:#123F31}.tmp .yuki{width:62px!important;height:70px!important;max-width:none;position:absolute;left:50%;bottom:calc(100% + 4px);margin-left:-31px;pointer-events:none;animation:ylompat 1.5s ease-in-out infinite}@keyframes ylompat{50%{transform:translateY(-7px)}}
.awan{position:absolute;left:0;top:0;width:150px;height:auto;pointer-events:none;opacity:.9;filter:drop-shadow(0 26px 0 rgba(18,63,49,.12));animation:hanyut 46s linear infinite}@keyframes hanyut{from{transform:translateX(-170px)}to{transform:translateX(520px)}}
.tmp:active i{transform:scale(.93)}.tmp:focus-visible{outline:3px solid #123F31;outline-offset:3px;border-radius:16px}
/* Peta ikut gulir halaman (tidak ada gulir di dalam gulir). Keterangan tempat menempel di atas menu bawah. */
.panel{position:sticky;bottom:calc(81px + env(safe-area-inset-bottom,0px));z-index:5;max-width:480px;margin:12px auto 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:12px 14px}
main .panel>*{margin:0}.panel h2{grid-column:1;font-size:18px;line-height:1.25}.panel p{grid-column:1;font-size:14px;line-height:1.35}#pf{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
main .panel .btn{grid-column:2;grid-row:1/4;width:auto;min-width:96px;margin:0}
@media(min-width:900px){.panel{bottom:16px}}
/* Sambutan: gambar peta mendekat ke bangunan, lalu Yuki menyapa. */
.sapa{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0!important;padding:0;border:0;overflow:hidden;background:#9CCB5B;color:#1F3B36}.sapa::backdrop{background:rgba(8,28,25,.6)}.sapa-art{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform}.sapa.jalan .sapa-art{transition:transform .95s cubic-bezier(.45,0,.15,1)}
.sapa-b{position:absolute;left:0;right:0;bottom:0;padding:0 16px calc(20px + env(safe-area-inset-bottom,0px));background:linear-gradient(rgba(94,154,58,0),#5E9A3A 45%)}.sapa-d{position:relative;max-width:480px;margin:0 auto;display:grid;grid-template-columns:116px minmax(0,1fr);gap:6px 8px;align-items:end}
.bal{position:relative;margin-bottom:26px;padding:14px 16px 16px;border-radius:22px;background:#FFFDF5}.bal::after{content:"";position:absolute;left:-11px;bottom:30px;border:12px solid transparent;border-right-color:#FFFDF5;border-left:0}.bal h2{margin:0 0 4px;font-size:22px;line-height:1.15}.bal p{margin:0;font-size:16.5px;line-height:1.45}.sapa-d .btn{grid-column:1/-1}.sapa .yuki{margin-bottom:-2px}
.sapa-k{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:12px;right:12px;display:flex;justify-content:space-between}.sapa-k button{display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:0 16px;border:0;border-radius:999px;background:#FFFDF5;color:#1F3B36;font:inherit;font-weight:800;font-size:15px;cursor:pointer;touch-action:manipulation}.sapa-k button:active{opacity:.7}.sapa-k svg{width:20px;height:20px}
.sapa.jalan .sapa-b{animation:naik .4s cubic-bezier(.2,.8,.3,1) .7s backwards}@keyframes naik{from{transform:translateY(60%);opacity:0}}@media(min-width:600px){.sapa{inset:0 0 0 calc(50% - 240px);width:480px}}
${MASKOT_CSS}
@media(max-width:370px){.tmp span{padding:3px 8px 4px}.tmp b{font-size:14px}.tmp small{font-size:12px}}
@media(prefers-reduced-motion:reduce){.awan,.tmp .yuki,.sapa.jalan .sapa-b{animation:none}}
</style>`;

const KET = (l: Lokasi, p: Progres, pertama: boolean) => { const r = rinci(l, p); return r.selesai >= r.total ? "Selesai" : r.mulai ? `Bagian ${bagianKini(l, p).no} dari ${bagian(l).length}` : pertama ? "Mulai di sini" : `${bagian(l).length} bagian`; };
const AWAN = (atas: number, tunda: number, lebar: number) => `<svg class="awan" viewBox="0 0 150 60" style="top:${atas}%;width:${lebar}px;animation-delay:${tunda}s" aria-hidden="true"><path fill="#fff" d="M28 54a20 20 0 0 1 3-39.7A27 27 0 0 1 82 12a21 21 0 0 1 32 11 16 16 0 0 1 6 31Z"/></svg>`;
export function petaMapel(p: Progres, m: MapelPeta, nama = ""): string {
  const lok = lokasiMapel(m), info = PETA_MAPEL[m], k = lok.find((l) => statusLokasi(l, p) !== "selesai") ?? lok[0];
  const tanda = lok.map((l, i) => {
    const [x, y] = POS[l.id], r = rinci(l, p), st = statusLokasi(l, p), ket = KET(l, p, i === 0);
    return `<a class="tmp node ${st}" style="left:${x}%;top:${y}%;--n:${Math.round((100 * r.selesai) / r.total)}%" href="/app/tempat/${l.id}" aria-label="${i + 1}. ${esc(l.nama)}, ${ket}" data-id="${l.id}" data-nama="${esc(l.nama)}" data-sapa="${esc(SAPA[l.id])}" data-kotak="${BANGUNAN[l.id].join(",")}"${l === k ? ' aria-current="true"' : ""}>${l === k ? maskot(62) : ""}<i aria-hidden="true">${st === "selesai" ? "✓" : i + 1}</i><span><b>${esc(l.nama)}</b><small>${ket}</small></span></a>`;
  }).join("");
  return `<div class="pm-bingkai"><div class="pm-gulir" id="pm-gulir" data-mapel="${m}" data-anak="${esc(nama)}" tabindex="-1"><div class="pm" id="pm"><img class="peta-art" src="${info.gambar}" width="724" height="2172" alt="${esc(info.alt)}" decoding="async"><p class="pm-gagal" role="status">Gambar peta tidak dapat dimuat. Lokasi tetap bisa dipilih, atau buka Semua materi.</p>${AWAN(5, -8, 140)}${AWAN(37, -30, 170)}${AWAN(66, -19, 130)}${tanda}</div></div></div>
<section class="card panel" id="panel" aria-labelledby="pn"><h2 id="pn">${esc(k.nama)}</h2><p id="pf">${esc(k.fokus)}</p><p class="small muted" id="pk">${KET(k, p, k === lok[0])}</p><a class="btn pri block" id="pm-mulai" data-id="${k.id}" href="/app/tempat/${k.id}">${statusLokasi(k, p) === "berjalan" ? "Lanjut" : "Mulai"}</a></section>
<dialog class="sapa" id="sapa" aria-labelledby="sapa-j"><img class="sapa-art" src="${info.gambar}" alt=""><div class="sapa-b"><div class="sapa-d">${maskot(116)}<div class="bal"><h2 id="sapa-j"></h2><p id="sapa-t"></p></div><a class="btn pri block" id="sapa-go" href="/app/peta">Ayo mulai</a></div></div><div class="sapa-k"><button type="button" id="sapa-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Peta</button><button type="button" id="sapa-s" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg><span>Suara</span></button></div></dialog><script src="/js/kampung.js" defer></script>`;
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
  return appPage({ title: JUDUL, active: "petualangan", nav: false, body: `${CSS}<a class="btn" href="/app/tempat/kampung/1"><span aria-hidden="true">←</span>&nbsp;Kembali</a>${KAMPUNG_SVG}<p class="kode">Kampung Bilangan · Misi 1</p><h1>${esc(JUDUL)}</h1>
<div id="misi" class="card panggung" aria-live="polite"><noscript><p>Misi ini perlu JavaScript. Aktifkan JavaScript, atau pilih misi lain dari <a href="/app/peta">peta</a>.</p></noscript></div><script src="/js/kampung.js" defer></script>` });
}

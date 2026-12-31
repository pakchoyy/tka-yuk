// Halaman depan tka-yuk.web.id. Semua angka dihitung dari data soal (latihan-paket.ts), tidak ada angka yang ditulis tangan.
// Klaim tentang TKA resmi dibatasi pada hal yang terverifikasi di sumber Pusmendik (lihat docs/SOURCE_AUDIT.md);
// durasi dan jumlah soal per paket diberi label "acuan latihan".
import { MAPEL, PAKET } from "./latihan-paket";
import { LOKASI } from "./app/data";
import { TOKENS_CSS, FONT_STACK } from "./tokens";
import { rupiah, type Atur } from "./bayar/inti";
import { HEAD_IKON } from "./ikon";
import type { Tampilan } from "./slide/inti";
import { kartuJadwal } from "./jadwal";
import { MASKOT_CSS, maskot } from "./maskot";
import { TAMU_BEBAS } from "./tryout/tamu";
import { TINGKAT, tingkatPaket } from "./tryout/inti";
import { MISI_TAMU } from "./app/data";
import { ULASAN_CSS, kartuUlasan, type Ulasan } from "./ulasan";
import { KEPALA_CSS, KONTROL, PANEL, merek } from "./kepala";
import { esc, fmt, GROUP, TIKTOK } from "./util";

const menit = PAKET[0].minutes;
const perPaket = PAKET[0].qs.length;

// Contoh pembahasan: soal pilihan ganda pertama di Paket 1 Matematika yang tanpa pecahan/gambar dan punya baris "Trik".
const sample = (() => {
  for (const q of PAKET[0].qs) {
    if (q.t === "pg" && !/\//.test(q.q) && !(q as { fig?: string }).fig && !q.stim && q.why.includes("**Trik:**")) return q;
  }
  return PAKET[0].qs.find((q) => q.t === "pg")!;
})();

// Potongan gambar dunia: satu berkas dipakai ulang lewat viewBox.
const ikon = (isi: string) => `<svg viewBox="0 0 48 48" aria-hidden="true">${isi}</svg>`;
const IKON = {
  mtk: ikon('<rect width="48" height="48" rx="14" fill="#FFFDF5"/><path stroke="#087570" stroke-width="4" stroke-linecap="round" d="M10 16h11M15.5 10.5v11M28 16h11M11 29l9 9M20 29l-9 9M28 31h11M28 37h11"/>'),
  indo: ikon('<rect width="48" height="48" rx="14" fill="#FFFDF5"/><path fill="#FFC94D" d="M24 15v23C19 34 14 33 8 34V12c6-1 12 0 16 3Z"/><path fill="#087570" d="M24 15v23c5-4 10-5 16-4V12c-6-1-12 0-16 3Z"/>'),
  ortu: ikon('<rect x="11" y="3" width="26" height="42" rx="6" fill="currentColor"/><rect x="14" y="8" width="20" height="31" rx="2" fill="#FFFDF5"/><path fill="#087570" d="M17 27h4v8h-4z"/><path fill="#FFC94D" d="M22 22h4v13h-4z"/><path fill="#C2552D" d="M27 15h4v20h-4z"/>'),
  guru: ikon('<rect x="3" y="6" width="42" height="27" rx="4" fill="#8A4B2A"/><rect x="6" y="9" width="36" height="21" rx="2" fill="#087570"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="m12 20 4 4 7-8M29 17h8M29 23h8"/><g fill="currentColor"><circle cx="12" cy="39" r="4"/><circle cx="24" cy="39" r="4"/><circle cx="36" cy="39" r="4"/><path d="M5 48a7 5 0 0 1 14 0zM17 48a7 5 0 0 1 14 0zM29 48a7 5 0 0 1 14 0z"/></g>'),
};
// Misi pertama = lokasi pertama yang sudah punya misi (Kampung Bilangan); penandanya di atas kampung pada gambar.
const pertama = LOKASI.find((l) => l.kode)!;
const KERANGKA = "https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sd/";
const num = (p: { title: string }) => p.title.split(" · ").pop()!;
const FAQ: Array<[string, string]> = [
  ["Apakah ini soal TKA yang asli?", `Bukan. Soalnya dibuat sendiri mengikuti kisi-kisi TKA SD, untuk latihan. Nilainya juga nilai latihan, bukan nilai resmi TKA. Waktu ${menit} menit adalah acuan latihan.`],
  ["Harus daftar dulu?", `Tidak, untuk mencoba. ${TAMU_BEBAS.length} paket tryout dan ${MISI_TAMU.size} misi petualangan bisa langsung dikerjakan. Sisanya terbuka setelah orang tua masuk dengan akun Google.`],
  ["Bagaimana kalau halaman tertutup di tengah jalan?", `Buka lagi di HP yang sama, lalu tekan Lanjutkan. Jawaban sebelumnya masih ada, tetapi waktunya tetap berjalan.`],
  ["Data anak apa yang disimpan?", `Hanya nama panggilan dan hasil belajarnya. Tidak ada foto, tanggal lahir, atau nama sekolah.`],
];

const CSS = TOKENS_CSS + `
*{box-sizing:border-box}html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;scroll-behavior:smooth}
a,summary{touch-action:manipulation}.btn,.batu,.pin,.misi a,summary{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}body{overflow-x:clip;margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 ${FONT_STACK};-webkit-font-smoothing:antialiased}
h1,h2,h3{text-wrap:balance;letter-spacing:-.02em;margin:0;font-weight:900}p{margin:0;text-wrap:pretty}a{color:inherit}
.skip{position:absolute;left:12px;top:-70px;background:var(--acc);color:var(--on-acc);padding:10px 16px;border-radius:var(--rp);font-weight:800;z-index:50;box-shadow:var(--sh)}.skip:focus{top:12px}
a:focus-visible,summary:focus-visible,button:focus-visible{outline:3px solid var(--pri);outline-offset:3px;border-radius:10px}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
header.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0}
${KEPALA_CSS}
nav.menu{display:flex;align-items:center;gap:6px;margin-left:auto}header.top .kontrol{margin-left:0}nav.menu a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-weight:700;font-size:15px;text-decoration:none;border-radius:var(--rp)}
@media(hover:hover) and (pointer:fine){nav.menu a:not(.btn):hover{color:var(--pri)}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 20px;border-radius:14px;font-weight:800;font-size:16px;text-decoration:none;background:var(--surface);color:var(--fg);box-shadow:inset 0 0 0 2px var(--rule);transition:transform .1s,box-shadow .1s}
.btn.pri{background:var(--pri);color:var(--pri-ink);box-shadow:none}
.btn:active,.batu:active,.misi a:active{transform:scale(.97)}.btn:not(.pri):active,.batu:active{background:var(--sel)}.btn.pri:active{background:var(--pri-shd)}.pin:active{background:#F5B92E}
.hero{display:grid;grid-template-columns:1fr minmax(0,520px);grid-template-areas:"teks dunia" "aksi dunia";grid-template-rows:auto auto;align-content:center;column-gap:48px;row-gap:26px;padding:20px 0 72px}
.hero-t{grid-area:teks;align-self:end}.label{font-size:15px;font-weight:600;color:var(--pri);margin-bottom:8px}.hero h1{font-size:clamp(31px,3.4vw,44px);line-height:1.14;font-weight:800}.hero h1 span{display:block}.lead{font-size:17px;line-height:1.5;margin-top:12px;max-width:42ch}
.aksi{grid-area:aksi}.cta{display:grid;gap:12px;max-width:440px}
.aj{display:flex;align-items:center;gap:14px;min-height:72px;padding:10px 16px 10px 12px;border-radius:20px;text-decoration:none;transition:transform .1s;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.aj:active{transform:scale(.98)}.aj i{flex:none;display:grid;place-items:center;width:50px;height:50px;border-radius:14px;background:#FFFDF6}.aj span{flex:1;min-width:0}.aj b{display:block;font-size:18px;line-height:1.25;font-weight:800}.aj small{display:block;font-size:15px;line-height:1.35;font-weight:500}.aj .ph{flex:none}
.aj.satu{background:var(--kaki);color:#fff}.aj.dua{background:var(--acc);color:var(--on-acc)}.note a{color:var(--pri);font-weight:700;text-decoration:none}.note{margin-top:14px;font-size:15px;line-height:1.5;color:var(--mut)}
.dunia{grid-area:dunia;position:relative;overflow:hidden;border-radius:32px;background:var(--mint)}.dunia img,.dunia .potong{display:block;width:100%;height:auto;aspect-ratio:640/616;object-fit:cover}
.rel{list-style:none;margin:0;padding:0;display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none}.rel::-webkit-scrollbar{display:none}.rel li{position:relative;flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}.rel:focus-visible{outline:3px solid var(--acc);outline-offset:-5px}
.cap{position:absolute;left:20px;bottom:66px;max-width:calc(100% - 40px);display:flex;align-items:center;gap:6px;min-height:48px;padding:6px 16px;border-radius:14px;background:var(--acc);color:var(--on-acc);font-size:17px;line-height:1.3;font-weight:800;text-decoration:none}
.titik{position:absolute;left:50%;bottom:16px;padding:0 4px;transform:translateX(-50%);display:flex;border-radius:22px;background:rgba(8,20,18,.86)}.titik[hidden]{display:none}.geser{position:absolute;top:calc(50% - 22px);display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,253,245,.85);color:#0B4A46;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 8px rgba(8,20,18,.2)}.geser.kiri{left:12px}.geser.kanan{right:12px}.geser:active{opacity:.6}.titik button{display:grid;place-items:center;width:22px;height:26px;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation}.titik button::before{content:"";width:7px;height:7px;border-radius:4px;background:#fff;opacity:.65;transition:width .15s}.titik button[aria-current=true]::before{width:16px;opacity:1;background:#FFC94D}
.ombak{display:none;position:absolute;left:0;width:100%;height:16px;fill:var(--bg)}
.pin{position:absolute;left:78%;top:72%;transform:translate(-50%,-50%);display:flex;flex-direction:column;justify-content:center;min-height:50px;padding:5px 16px;border-radius:12px;background:var(--acc);color:var(--on-acc);box-shadow:0 0 0 3px var(--surface);text-decoration:none;text-align:center;white-space:nowrap;font-size:15px;font-weight:800;line-height:1.3;animation:ajak 1.6s ease-in-out 3}.pin small{font-size:13px;font-weight:600}@media(max-width:480px){.pin{left:auto;right:12px;transform:translateY(-50%)}}
@keyframes ajak{50%{translate:0 -6px}}
.pita{position:relative;isolation:isolate;padding:60px 0 64px}.pita::before{content:"";position:absolute;z-index:-1;top:0;bottom:0;left:calc(50% - 50vw);width:100vw;background:var(--oa) top/100% 18px no-repeat,var(--ob) bottom/100% 18px no-repeat,var(--pita)}
#misi::before{background-size:100% 18px,0 0}#misi{--pita:#CDEBD3}#cara{--pita:var(--pri);--oa:var(--oc)}
:root{--oa:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23FBF3E1' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E");--ob:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23FBF3E1' d='M0 16H400V7C330 -2 280 14 200 8S60 0 0 10Z'/%3E%3C/svg%3E");--oc:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23CDEBD3' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E");--kaki:#087570;--biru:#D3E9FB;--jambu:#FFDDE6}
:root[data-mode=gelap]{--oa:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23141F1D' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E");--ob:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23141F1D' d='M0 16H400V7C330 -2 280 14 200 8S60 0 0 10Z'/%3E%3C/svg%3E");--oc:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%231B3A2C' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E");--kaki:#0B4A46;--biru:#1D394F;--jambu:#472937}
[data-mode=gelap] #misi{--pita:#1B3A2C}[data-mode=gelap] #cara{--pita:#0B4A46}[data-mode=gelap] #cara details{background:#07322F}[data-mode=gelap] .bukit .b1{fill:#1B3A2C}[data-mode=gelap] .bukit .b2{fill:#285A3E}
.misi{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.misi a{display:block;height:100%;border-radius:24px;overflow:hidden;background:var(--c);color:var(--t);text-decoration:none;transition:transform .12s ease-out}.misi a>svg{display:block;width:100%;aspect-ratio:16/9}
.misi .isi{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;padding:16px 18px 18px}.misi h3{font-size:22px;line-height:1.2;font-weight:800}.misi p{font-size:16px;line-height:1.4}
.misi .ayo{grid-column:2;grid-row:1/3;display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border-radius:14px;background:var(--pri);color:var(--pri-ink);font-weight:800}
.nanti{margin-top:30px}.nanti h3{font-size:17px;font-weight:700}.nanti ul{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.nanti li{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;line-height:1.3;font-weight:600}.nanti svg{width:76px;height:76px;border-radius:50%;box-shadow:0 0 0 4px var(--surface)}
#cara{color:#fff}#cara a:focus-visible,#cara summary:focus-visible{outline-color:var(--acc)}
.cara{list-style:none;counter-reset:n;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.cara li{counter-increment:n;position:relative;padding-top:66px}
.cara li::before{content:counter(n);position:absolute;z-index:1;left:0;top:0;width:52px;height:52px;border-radius:50%;background:var(--acc);color:var(--on-acc);display:grid;place-items:center;font-weight:900;font-size:22px}
.cara li:not(:last-child)::after{content:"";position:absolute;left:62px;right:-14px;top:24px;border-top:4px dotted rgba(255,255,255,.55)}
.cara h3{font-size:20px;line-height:1.3;font-weight:800}.cara p{font-size:16px;line-height:1.5}
#cara details{border:0;background:var(--pri-shd);border-radius:18px;padding:0 18px}#cara summary{padding-right:36px}#cara summary::after{color:var(--acc);right:0}#cara .q{color:var(--fg)}
.contoh{margin-top:32px}.contoh .q{margin:4px 0 18px}
.akses{display:grid;grid-template-columns:1fr 1fr;border-radius:24px;overflow:hidden}.akses>div{padding:22px;background:var(--sel);color:var(--on-fill)}.akses>div+div{background:var(--surface)}.akses h3{font-size:22px;font-weight:800;margin-bottom:6px}
.brand span,nav.menu a{white-space:nowrap}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
section{margin-bottom:64px}.sh{max-width:60ch;margin-bottom:22px}.sh h2{font-size:clamp(26px,3.4vw,36px);line-height:1.15;font-weight:800}.sh p{margin-top:8px}
.pilih{display:grid;grid-template-columns:1fr 1fr;gap:20px}.mapel{background:var(--c);color:var(--on-acc);border-radius:24px;padding:18px}.mapel h3{display:flex;align-items:center;gap:12px;font-size:21px;font-weight:800;margin-bottom:16px}.mapel h3 svg{width:48px;height:48px;flex:none}
.grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.mapel h3 small{display:block;font-size:14px;font-weight:500;line-height:1.4}
.batu{display:grid;place-items:center;align-content:center;min-height:56px;border-radius:16px;background:var(--surface);color:var(--pri);text-decoration:none;transition:transform .1s}.batu i{font-style:normal;font-weight:800;font-size:20px;line-height:1.2}.batu:has(.gmb){background:rgba(255,253,246,.55);color:var(--mut)}.batu em{font-style:normal;font-weight:700;font-size:12px;line-height:1.2;color:var(--mut)}
.demo{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:start}
.q{background:var(--surface);border-radius:var(--r2);padding:22px}
.q p.t{font-size:17px;font-weight:600}.opts{list-style:none;padding:0;margin:14px 0;display:grid;gap:4px}
.opts li{display:flex;gap:12px;align-items:center;border-radius:var(--r1);padding:10px 12px;font-size:16px;font-weight:500}
.opts li i{font-style:normal;width:32px;height:32px;border-radius:50%;background:var(--pri-soft);display:grid;place-items:center;font-size:14px;font-weight:900;flex:0 0 auto}
.opts li.ok{background:var(--ok-bg);color:var(--on-fill);box-shadow:inset 0 0 0 2px var(--ok)}.opts li.ok i{background:var(--ok);color:#fff}
.opts li .k{margin-left:auto;font-size:13px;font-weight:900;color:var(--surface);background:var(--on-fill);padding:2px 10px;border-radius:var(--rp);white-space:nowrap}
.why{background:var(--sel);color:var(--on-fill);padding:14px 16px;border-radius:var(--r1);font-size:16px;font-weight:500}.why b:first-child{display:block;margin-bottom:2px;font-weight:900}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:20px}.duo>div{padding:18px;border-radius:24px;background:var(--biru);color:var(--on-fill);display:flex;flex-direction:column;align-items:flex-start;gap:12px}.duo>div+div{background:var(--jambu)}.duo h2 svg{width:36px;height:36px;flex:none}.duo p{font-size:16px;line-height:1.5}.duo .aj{align-self:stretch;margin-top:4px;min-height:52px;padding:8px 14px 8px 18px;background:var(--pri);color:var(--pri-ink)}.duo .aj.guru{background:#8C2F4F}.duo .aj b{font-size:17px}.duo h2{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800}.duo ol{margin:0 0 6px;padding-left:22px;display:grid;gap:6px}.duo ol::marker{color:var(--pri)}.duo .btn{margin-top:auto}
.hero h1 span.coret{display:inline;position:relative;white-space:nowrap;color:var(--pri)}
#pendamping .duo{margin-top:4px}.duo ol{font-size:16px;line-height:1.45}
.bantu{display:grid;gap:12px;margin-top:16px}.aj.wa{background:#1F8F52;color:#fff}.aj.dev{background:var(--biru);color:var(--on-fill)}.bantu .aj{min-height:64px}.bantu .aj b{font-size:17px}.bantu .aj i{width:44px;height:44px;color:#1F5F4A}
#faq details{border:0;background:var(--surface);border-radius:18px;padding:0 18px;margin:0 0 10px;box-shadow:0 2px 0 var(--rule)}
.faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:36px;align-items:start}.faq-l{position:sticky;top:24px}
details{border-bottom:1px solid var(--rule)}
summary{cursor:pointer;list-style:none;padding:16px 44px 16px 0;font-weight:700;position:relative;min-height:52px}summary::-webkit-details-marker{display:none}
summary::after{content:"";width:9px;height:9px;border:solid currentColor;border-width:0 3px 3px 0;border-radius:1px;position:absolute;right:12px;top:50%;color:var(--pri);transform:translateY(-70%) rotate(45deg);transition:transform .18s}details[open] summary::after{transform:translateY(-30%) rotate(225deg)}
details p{padding:0 0 18px;color:var(--fg)}
footer{position:relative;background:var(--kaki);color:#fff;padding-bottom:env(safe-area-inset-bottom,0px)}.bukit{display:block;width:100%;height:clamp(76px,9vw,120px)}footer .wrap{padding-top:18px;padding-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;gap:0 18px}
footer{--wm-tka:#fff;--wm-yuk:#FFDF94}footer .mark{box-shadow:0 0 0 2px #fff}
footer a{display:flex;align-items:center;min-height:44px;text-decoration:none;font-size:15px;font-weight:600}@media(hover:hover) and (pointer:fine){footer a:hover{text-decoration:underline;text-decoration-thickness:2px}.misi a:hover{transform:translateY(-3px)}}
footer nav{display:flex;flex-wrap:wrap;gap:0 18px;margin-left:auto}footer .bot{flex-basis:100%;margin-top:4px;font-size:14px}
.uls{list-style:none;margin:0 0 16px;padding:0;display:grid;grid-auto-flow:column;grid-auto-columns:min(82%,330px);gap:12px;overflow-x:auto;scroll-snap-type:x proximity;overscroll-behavior-x:contain;scrollbar-width:none}.uls::-webkit-scrollbar{display:none}.uls li{scroll-snap-align:start}.uls .ul{height:100%}
:root{--langit:#BDE6F8}[data-mode=gelap]{--langit:#12333F}header.top{position:relative;z-index:2}.hero{position:relative}.hero::before{content:"";position:absolute;z-index:-1;left:calc(50% - 50vw);width:100vw;top:-120px;bottom:0;background:var(--langit)}.wrap{position:relative;z-index:0}.hero-t{position:relative}.lgt{position:absolute;z-index:-1;right:-14px;top:-56px;width:min(460px,100vw);height:220px;pointer-events:none}.aw1{animation:gsr 9s ease-in-out infinite alternate}@keyframes gsr{to{transform:translateX(-26px)}}[data-mode=gelap] .lgt{opacity:.35}@media(max-width:350px){.aw1{display:none}}
.hero h1{font-size:clamp(35px,4.4vw,56px)!important;line-height:1.02!important;color:var(--wm-tka)}.hero .label{color:var(--wm-tka)}.hero .note{color:var(--fg);margin-top:14px!important}@media(min-width:861px){.hero .dunia{align-self:start}}.pv{position:absolute;inset:0;overflow:hidden;background:var(--w);color:#123F31;text-decoration:none;text-align:center}.pv b{display:block;padding:30px 20px 14px;font:800 clamp(20px,5.6vw,27px)/1.15 "Baloo TKA",system-ui,sans-serif;text-wrap:balance}.dunia .pv img{width:min(64%,330px);height:auto;aspect-ratio:390/560;margin:0 auto;border:7px solid #123F31;border-bottom:0;border-radius:28px 28px 0 0;object-fit:cover;object-position:top}.dunia .rel li{min-height:100%}.hero .jtka{margin-top:16px;max-width:440px}.hero .geser.kiri,.hero .geser.kanan{top:36%}.batu{position:relative}.gmb{position:absolute;right:6px;top:5px;color:var(--mut)}
.siapa{background:#0B4F4A!important;color:#fff!important}${MASKOT_CSS}${ULASAN_CSS}
#cara{--oa:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%23BDE6F8' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E")!important}[data-mode=gelap] #cara{--oa:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath fill='%2312333F' d='M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z'/%3E%3C/svg%3E")!important}
.ombak.a{fill:var(--langit)}.ombak.b{fill:var(--langit)}
@media(max-width:860px){.hero{display:flex;flex-direction:column;gap:0;padding:14px 0 56px}.hero .jtka{max-width:none}.hero .jtka{margin-left:0}.dunia{margin:14px -20px 0;border-radius:0;align-self:stretch}.ombak{display:block}.ombak.a{top:-1px}.ombak.b{bottom:-1px}.aksi{margin-top:14px}.misi,.pilih,.duo,.akses,.faq{grid-template-columns:1fr}.cara{grid-template-columns:1fr;gap:0}.cara li{padding:0 0 26px 72px;min-height:96px}.cara li:last-child{padding-bottom:0;min-height:0}.cara li:not(:last-child)::after{left:24px;right:auto;top:58px;bottom:6px;border:0;border-left:4px dotted rgba(255,255,255,.55)}.pita{padding:48px 0 52px}.faq{gap:8px}.faq-l{position:static}section{margin-bottom:56px}footer nav{margin-left:0;flex-basis:100%}#faq{margin-bottom:24px}nav.menu a.hide{display:none}}
@media(min-width:600px) and (max-width:860px){.dunia{margin:18px 0 0;align-self:flex-start;width:min(100%,560px);border-radius:32px}.ombak{display:none}.misi,.duo{grid-template-columns:1fr 1fr}.misi .isi{grid-template-columns:1fr}.misi .ayo{grid-area:auto;justify-self:start;margin-top:8px}}
@media(max-width:599px){header.top{padding:8px 0}.cta{max-width:none}.wrap{padding:0 max(18px,env(safe-area-inset-right,0px)) 0 max(18px,env(safe-area-inset-left,0px))}.nanti ul{gap:10px}.nanti li{font-size:14px}.nanti svg{width:68px;height:68px}.dunia{margin-left:-18px;margin-right:-18px}}
@media(max-width:350px){.hero h1{font-size:31px!important}.nanti svg{width:58px;height:58px}.misi .isi{padding:14px}.misi .ayo{padding:0 16px}.mapel{padding:14px}.grid{gap:8px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media print{.skip,nav.menu,.cta{display:none}.btn,.batu{box-shadow:none}}
.mapel .tkt{margin:14px 0 8px;font-size:14px;line-height:1.35}.mapel .tkt b{display:block;font-size:17px}.biaya{padding:22px 20px;border-radius:24px;background:var(--surface,#FFFDF6);border:2px solid var(--acc)}.biaya h2{margin:0}.biaya .rp0{margin:6px 0 8px;font-family:"Baloo TKA",system-ui,sans-serif;font-size:52px;font-weight:800;line-height:1;color:var(--pri)}.biaya p{margin:0 0 8px}.biaya p:last-child{margin:0}.biaya a{font-weight:800;color:var(--pri);text-decoration:none}
`;

const PANAH = '<svg class="ph" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const IKON_AKSI = {
  peta: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#087570" d="M3 6.5 9 4v13.500L3 20zM15 6.5 21 4v13.500L15 20z"/><path fill="#5BB8AC" d="M9 4l6 2.500V20l-6-2.500z"/><path fill="#C2552D" d="M12 6.200a2.8 2.8 0 0 0-2.8 2.800c0 2 2.8 5 2.8 5s2.8-3 2.8-5A2.8 2.8 0 0 0 12 6.200z"/><circle cx="12" cy="9" r="1" fill="#fff"/></svg>',
  tryout: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2.5" fill="#C2552D"/><rect x="6" y="6.5" width="12" height="12.5" rx="1" fill="#FFF9EA"/><rect x="8.5" y="2.5" width="7" height="4" rx="1.5" fill="#1F3B36"/><path d="M8.5 13l2.5 2.5 4.5-5" fill="none" stroke="#087570" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
// Untuk yang sudah masuk, perantara di index.ts mengganti AJAKAN_TAMU dengan AJAKAN_MASUK.
export const AJAKAN_TAMU = ['href="/masuk?ke=peta"', "Belajar materi lewat misi"] as const, AJAKAN_MASUK = ['href="/app/peta"', "Buka peta dan pilih misi"] as const;
// Pratinjau isi aplikasi: tangkapan layar asli dengan data contoh (src/img/pv-1..9.webp).
export const PRATINJAU_SLIDE = [
  { judul: "Pilih tempat, Yuki menyambut", warna: "#BDE6F8", ke: "/app/peta", alt: "Yuki menyapa di Kampung Bilangan" },
  { judul: "Tiap tempat dibagi jadi beberapa bagian", warna: "#CFEFE0", ke: "/app/tempat/kampung", alt: "Kampung Bilangan yang dibagi tiga bagian" },
  { judul: "Penjelasan bergambar", warna: "#FFE9A8", ke: "/app/materi", alt: "Materi volume bangun ruang dijelaskan dengan gambar kubus" },
  { judul: "Soal langsung dibahas", warna: "#FFC9D9", ke: "/app/tempat/kampung", alt: "Soal latihan dengan jawaban dan pembahasannya" },
  { judul: "Tryout dengan hitungan waktu", warna: "#BFE0FF", ke: "/app/tryout", alt: "Halaman soal tryout dengan sisa waktu" },
  { judul: "Nilai keluar setelah selesai", warna: "#FFE9A8", ke: "/app/tryout", alt: "Skor latihan dan rincian nilai per materi" },
  { judul: "Orang tua tahu yang perlu diulang", warna: "#CFEFE0", ke: "/masuk", alt: "Beranda berisi kemajuan anak per materi" },
  { judul: "Guru memantau satu kelas", warna: "#E8E2FB", ke: "/masuk?ke=guru", alt: "Halaman kelas berisi hasil siswa" },
  { judul: "Sertifikat latihan", warna: "#FFC9D9", ke: "/app/tryout", alt: "Sertifikat latihan TKA Yuk" },
];
export function landingPage(siteUrl: string, akses: Atur | null = null, slide: Tampilan = { bawaan: true, slides: [] }, d: { now: number; ulasan: Ulasan[]; masuk: boolean } = { now: 0, ulasan: [], masuk: false }): string {
  const jual = !!akses?.aktif, terbuka = (id: string) => !jual || akses!.bebas.includes(id);
  const nBuka = PAKET.filter((p) => terbuka(p.id)).length;
  // Slide bawaan: gambaran misi, dipotong dari gambar dunia. Admin bisa menambah slide sendiri.
  const PRATINJAU = slide.bawaan ? PRATINJAU_SLIDE : [];
  const gambar = slide.slides.length + (slide.bawaan ? 1 : 0) + PRATINJAU.length;
  const canon = siteUrl.replace(/\/$/, "") + "/";
  const title = `Latihan Soal TKA SD Matematika & Bahasa Indonesia + Pembahasan · TKA Yuk`;
  const desc = `${PAKET.length} paket latihan TKA SD yang mengacu pada kisi-kisi: ${perPaket} soal, ${menit} menit (acuan latihan), soal bergambar, nilai dan pembahasan setiap nomor. ${TAMU_BEBAS.length} paket bisa dicoba tanpa daftar.`;
  const ld = JSON.stringify([
    { "@context": "https://schema.org", "@type": "WebSite", name: "TKA Yuk", url: canon, inLanguage: "id", description: desc },
    { "@context": "https://schema.org", "@type": "ItemList", name: "Paket latihan TKA SD", itemListElement: PAKET.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title.replace(/ · /g, " "), url: `${canon}app/tryout/${p.id}` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ]).replace(/</g, "\\u003c");
  const L = "ABCD";
  const s = sample as Extract<typeof sample, { t: "pg" }>;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(canon)}">
<meta name="theme-color" content="#FBF3E1">
<meta property="og:type" content="website"><meta property="og:locale" content="id_ID"><meta property="og:site_name" content="TKA Yuk"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canon)}">
<meta property="og:image" content="${esc(canon)}img/dunia.webp?v=3"><meta name="twitter:card" content="summary">
${HEAD_IKON}
<script type="application/ld+json">${ld}</script><link rel="preload" as="image" href="${slide.bawaan ? "/img/dunia.webp?v=3" : `/img/slide/${esc(slide.slides[0].id)}`}" fetchpriority="high"><style>${CSS}</style></head><body>
<a class="skip" href="#isi">Lewati ke isi</a>
<div class="wrap"><header class="top">${merek("/", "TKA Yuk, beranda")}
<nav class="menu" aria-label="Menu utama"><a class="hide" href="#paket">Tryout</a><a class="hide" href="#pendamping">Orang tua dan guru</a><a class="hide" href="#faq">Tanya jawab</a></nav>${KONTROL}</header>
<main id="isi" tabindex="-1" style="outline:none">
<section class="hero" style="margin-bottom:0"><div class="hero-t"><svg class="lgt" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><circle cx="352" cy="62" r="19" fill="#FFD15C"/><g fill="#fff" transform="translate(152 34) scale(.6)"><path class="aw1" d="M250 74a13 13 0 0 1 2-26 18 18 0 0 1 34-3 14 14 0 0 1 21 7 11 11 0 0 1 4 22Z"/></g></svg><p class="label">Persiapan TKA SD kelas 6</p>
<h1>Jelajahi materinya. Pahami cara menjawabnya.</h1>
<p class="lead">Belajar Matematika dan Bahasa Indonesia lewat misi, latihan, dan pembahasan bertahap.</p></div>
<div class="dunia"><ul class="rel"${gambar > 1 ? ' tabindex="0" aria-label="Gambar halaman depan, geser untuk melihat lainnya"' : ""}>${slide.bawaan ? `<li><img src="/img/dunia.webp?v=3" width="640" height="616" alt="Peta petualangan TKA Yuk: Kampung Bilangan dan Pulau Pecahan, dihubungkan jalan setapak dan jembatan" fetchpriority="high"><a class="pin" href="/app/tempat/${pertama.id}">${esc(pertama.nama)}<small>Misi pertama</small></a></li>` : ""}${PRATINJAU.map((x, i) => `<li><a class="pv" style="--w:${x.warna}" href="${x.ke}"><b>${x.judul}</b><img src="/img/pv-${i + 1}.webp?v=2" width="390" height="560" alt="${esc(x.alt)}" loading="lazy"></a></li>`).join("")}${slide.slides.map((x, i) => `<li><img src="/img/slide/${esc(x.id)}" width="640" height="616" alt="${esc(x.alt)}"${i || slide.bawaan ? ' loading="lazy"' : ' fetchpriority="high"'}>${x.tujuan ? `<a class="cap" href="${esc(x.tujuan)}">${esc(x.judul)}${PANAH}</a>` : `<p class="cap">${esc(x.judul)}</p>`}</li>`).join("")}</ul>
<svg class="ombak a" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z"/></svg><svg class="ombak b" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16H400V7C330 -2 280 14 200 8S60 0 0 10Z"/></svg>${gambar > 1 ? '<div class="titik" hidden></div>' : ""}</div>
<div class="aksi"><div class="cta"><a class="aj satu" ${AJAKAN_TAMU[0]}><i>${IKON_AKSI.peta}</i><span><b>Mulai petualangan</b><small>${AJAKAN_TAMU[1]}</small></span>${PANAH}</a><a class="aj dua" href="#paket"><i>${IKON_AKSI.tryout}</i><span><b>Langsung tryout</b><small>${d.masuk ? `${nBuka} paket soal` : `${TAMU_BEBAS.length} paket tanpa daftar`}</small></span>${PANAH}</a></div>
${kartuJadwal(d.now, maskot(62))}<p class="note">Soal latihan buatan TKA Yuk, mengacu pada <a href="${KERANGKA}" target="_blank" rel="noopener">kerangka TKA SD/MI dari Pusmendik</a>. Bukan soal resmi TKA. Gambar aplikasi memakai data contoh.</p></div></section>
<section id="cara" class="pita" aria-labelledby="hc"><div class="sh"><h2 id="hc">Cara belajarnya</h2></div>
<ol class="cara"><li><h3>Pelajari</h3><p>Baca materi singkat. Lihat contoh soal yang sudah dijawab.</p></li><li><h3>Coba</h3><p>Kerjakan soal latihan. Kalau bingung, buka petunjuk satu per satu.</p></li><li><h3>Pahami</h3><p>Baca pembahasan. Cari tahu kenapa jawabannya benar atau salah.</p></li><li><h3>Lanjutkan</h3><p>Kerjakan kuis akhir. Lalu pilih misi lain atau tryout.</p></li></ol>
<details class="contoh"><summary>Lihat contoh pembahasan</summary><div class="q"><p class="t">${fmt(sample.q)}</p>
<ul class="opts">${s.opts.map((o, i) => `<li${i === s.ans ? ' class="ok"' : ""}><i>${L[i]}</i><span>${esc(o)}</span>${i === s.ans ? '<span class="k">Kunci</span>' : ""}</li>`).join("")}</ul>
<div class="why"><b>Pembahasan</b>${fmt(sample.why)}</div></div></details></section>
<section id="paket" aria-labelledby="hp"><div class="sh"><h2 id="hp">${jual ? "Pilih tryout" : "Pilih tryout gratis"}</h2><p>Setiap paket berisi ${perPaket} soal untuk ${menit} menit. ${d.masuk ? "Anda sudah masuk, jadi semua paket terbuka." : "Paket bergembok terbuka setelah masuk."}</p></div>
<div class="pilih">${MAPEL.map((m, mi) => `<div class="mapel" style="--c:${mi === 0 ? "var(--acc)" : "#A9DDD3"}"><h3>${mi === 0 ? IKON.mtk : IKON.indo}<span>${esc(m.name)}<small>${m.pakets.length} paket, tiga tingkat</small></span></h3>
${TINGKAT.map((t) => `<p class="tkt"><b>${t.nama}</b> ${t.ket}</p><div class="grid">${m.pakets.map((p, pi) => tingkatPaket(p.id) !== t ? "" : `<a class="batu" href="/app/tryout/${esc(p.id)}"><i aria-hidden="true">${pi + 1}</i><b class="sr">${esc(m.name)} ${esc(num(p))}</b><small class="sr">${p.qs.length} soal · ${p.minutes} menit${jual ? ` · ${terbuka(p.id) ? "Gratis" : "Pro"}` : ""}</small>${jual && !terbuka(p.id) ? `<em aria-hidden="true">Pro</em>` : !d.masuk && !TAMU_BEBAS.includes(p.id) ? `<em class="gmb"><span class="sr">Masuk untuk membuka</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z"/></svg></em>` : ""}</a>`).join("")}</div>`).join("")}</div>`).join("")}</div>
</section>
${jual ? "" : `<section id="biaya" aria-labelledby="hb"><div class="biaya"><h2 id="hb">Biaya</h2><p class="rp0">Rp0</p><p>Semua misi, ${MAPEL.reduce((n, m) => n + m.pakets.length, 0)} paket tryout, pembahasan, dan kelas guru bisa dipakai tanpa bayar. Tidak ada langganan.</p><p>Kalau terbantu, boleh <a href="/traktir">traktir kopi</a> seikhlasnya. Traktir tidak membuka fitur tambahan.</p></div></section>`}
${d.ulasan.length ? `<section id="ulasan" aria-labelledby="hu"><div class="sh"><h2 id="hu">Kata orang tua dan guru</h2></div><ul class="uls">${d.ulasan.map((u) => `<li>${kartuUlasan(u)}</li>`).join("")}</ul><a class="btn" href="/app/ulasan">Tulis ulasan</a></section>` : ""}
<section id="pendamping" aria-labelledby="hd"><div class="sh"><h2 id="hd">Untuk orang tua dan guru</h2><p>Masuknya sama, pakai akun Google. Bedanya ada di yang dikerjakan setelah masuk.</p></div><div class="duo"><div><h2>${IKON.ortu}Orang tua</h2><ol><li>Tulis nama panggilan anak.</li><li>Anak mengerjakan misi dan tryout.</li><li>Lihat nilai dan materi yang perlu diulang.</li></ol><a class="aj ortu" href="/masuk"><span><b>Masuk sebagai orang tua</b></span>${PANAH}</a></div>
<div><h2>${IKON.guru}Guru</h2><ol><li>Buat <b>Tes di kelas</b>. Murid mengerjakan tanpa akun.</li><li>Lihat nilai dan materi yang perlu diperdalam.</li><li>Kirim laporan ke orang tua, lalu pantau belajarnya di rumah.</li></ol><a class="aj guru" href="/masuk?ke=guru"><span><b>Masuk sebagai guru</b></span>${PANAH}</a></div></div></section>
<section id="acuan" aria-labelledby="hk"><div class="sh" style="margin:0"><h2 id="hk">Acuan materi</h2><p>Soal dibuat sendiri dengan mengacu pada kerangka TKA SD dari Pusmendik. Matematika mencakup bilangan, geometri dan pengukuran, serta data. Bahasa Indonesia berisi teks informasi dan teks sastra.</p><p><a class="btn" href="${KERANGKA}" target="_blank" rel="noopener">Baca kerangka TKA SD di situs Pusmendik</a></p></div></section>
<section id="faq" class="faq" aria-labelledby="hq"><div class="faq-l sh"><h2 id="hq">Tanya jawab</h2><p>Belum ketemu jawabannya? Pilih salah satu.</p><div class="bantu"><a class="aj wa" href="${GROUP}" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.4zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/></svg></i><span><b>Gabung grup WhatsApp</b><small>Diskusi, kritik, dan saran</small></span>${PANAH}</a><a class="aj dev" href="/app/diskusi?ruang=kendala"><i><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></svg></i><span><b>Sampaikan ke pengembang</b><small>Lapor soal keliru atau kendala, dijawab di web</small></span>${PANAH}</a></div></div>
<div>${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
</main></div>
<svg class="bukit" viewBox="0 0 400 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path class="b1" fill="#BFE3C6" d="M-900 100V62Q-550 36-200 62Q-120 30-40 56T120 46 280 50 440 40 600 60 950 74 1300 60V100Z"/><path class="b2" fill="#8CCB9B" d="M-900 100V80Q-550 90-200 80Q-90 52 30 74T240 66 430 72 600 64 950 76 1300 70V100Z"/><g id="r"><path fill="#FFF3D0" d="M92 58h26v18H92z"/><path fill="#C2552D" d="M86 60 105 44l19 16z"/><path fill="#8A4B2A" d="M102 66h7v10h-7z"/></g><use href="#r" x="34" y="3"/><use href="#r" x="188" y="-1"/><path stroke="#8A4B2A" stroke-width="2" d="M176 72V38"/><path fill="#D7263D" d="M177 38h18v6h-18z"/><path fill="#fff" d="M177 44h18v6h-18z"/><g fill="#3E8E5A"><circle cx="64" cy="58" r="11"/><circle cx="246" cy="52" r="12"/><circle cx="330" cy="58" r="10"/><path d="M62 60h4v16h-4zM244 54h4v18h-4zM328 60h4v14h-4z"/></g><path style="fill:var(--kaki)" d="M-900 101V92H-200Q-60 78 80 90T330 86 600 90H1300V101Z"/></svg><footer><div class="wrap">${merek("/", "TKA Yuk, beranda")}
<nav aria-label="Tautan bawah"><a href="/tentang">Tentang</a><a href="/ketentuan">Ketentuan pengguna</a><a href="/privasi">Privasi</a><a href="/traktir">Traktir kopi</a></nav>
<p class="bot">© TKA Yuk by <a href="${TIKTOK}" target="_blank" rel="noopener" style="display:inline;min-height:0;font-weight:800;text-decoration:none">pak.choyy</a></p></div></footer>
${PANEL}</body></html>`;
}


// Halaman depan tka-yuk.web.id. Semua angka dihitung dari data soal (latihan-paket.ts), tidak ada angka yang ditulis tangan.
// Klaim tentang TKA resmi dibatasi pada hal yang terverifikasi di sumber Pusmendik (lihat docs/SOURCE_AUDIT.md);
// durasi dan jumlah soal per paket diberi label "acuan latihan".
import { MAPEL, PAKET } from "./latihan-paket";
import { LOKASI } from "./app/data";
import { TOKENS_CSS, FONT_STACK } from "./tokens";
import { esc, fmt, MARK, GROUP, CHANNEL, TIKTOK } from "./util";

const menit = PAKET[0].minutes;
const perPaket = PAKET[0].qs.length;

// Contoh pembahasan: soal pilihan ganda pertama di Paket 1 Matematika yang tanpa pecahan/gambar dan punya baris "Trik".
const sample = (() => {
  for (const q of PAKET[0].qs) {
    if (q.t === "pg" && !/\//.test(q.q) && !(q as { fig?: string }).fig && !q.stim && q.why.includes("**Trik:**")) return q;
  }
  return PAKET[0].qs.find((q) => q.t === "pg")!;
})();

// Potongan gambar peta untuk tiap tempat Matematika; tempat Bahasa Indonesia belum ada di gambar, jadi digambar sederhana.
const POTONG: Record<string, [number, number, number]> = { kampung: [205, 510, 190], pulau: [500, 285, 210], gunung: [195, 185, 210], danau: [505, 70, 190] };
const GAMBAR: Record<string, string> = {
  rumah: '<path d="M0 44Q32 36 64 44V64H0Z" fill="#5FA777"/><path d="M16 30H48V50H16Z" fill="#FFE9A8"/><path d="M10 32L32 14 54 32Z" fill="#C2552D"/><path d="M28 38H36V50H28Z" fill="#8A4B2A"/><circle cx="46" cy="44" r="7" fill="#DCEFE9" stroke="#1F3B36" stroke-width="2.5"/><path d="M51 49L57 55" stroke="#1F3B36" stroke-width="3.5" stroke-linecap="round"/>',
  menara: '<path d="M0 48Q32 40 64 48V64H0Z" fill="#5FA777"/><path d="M24 24H40L43 52H21Z" fill="#FFE9A8"/><path d="M20 25L32 8 44 25Z" fill="#087570"/><path d="M29 30H35V37H29ZM28 43H36V52H28Z" fill="#8A4B2A"/>',
};
const foto = (l: { id: string }) => {
  const p = POTONG[l.id]; if (!p) return `<span class="foto" style="background:var(--sky);overflow:hidden" aria-hidden="true"><svg viewBox="0 0 64 64">${GAMBAR[l.id] ?? ""}</svg></span>`;
  const k = 64 / p[2]; return `<span class="foto" style="--z:${Math.round(640 * k)}px;--px:${Math.round(32 - p[0] * k)}px;--py:${Math.round(32 - p[1] * k)}px" aria-hidden="true"></span>`;
};
const num = (p: { title: string }) => p.title.split(" · ").pop()!;
const FAQ: Array<[string, string]> = [
  ["Apakah ini soal TKA yang asli?", `Bukan. Soalnya dibuat sendiri mengikuti kisi-kisi TKA SD, untuk latihan. Nilainya juga nilai latihan, bukan nilai resmi TKA. Waktu ${menit} menit adalah acuan latihan.`],
  ["Harus daftar dulu?", `Tidak. Anak bisa langsung mengerjakan. Orang tua cukup masuk dengan akun Google kalau ingin hasil anak tersimpan.`],
  ["Bagaimana kalau halaman tertutup di tengah jalan?", `Buka lagi di HP yang sama, lalu tekan Lanjutkan. Jawaban sebelumnya masih ada, tetapi waktunya tetap berjalan.`],
  ["Data anak apa yang disimpan?", `Hanya nama panggilan dan hasil belajarnya. Tidak ada foto, tanggal lahir, atau nama sekolah.`],
];

const CSS = TOKENS_CSS + `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 ${FONT_STACK};-webkit-font-smoothing:antialiased}
h1,h2,h3{text-wrap:balance;letter-spacing:-.02em;margin:0;font-weight:900}p{margin:0;text-wrap:pretty}a{color:inherit}
.skip{position:absolute;left:12px;top:-70px;background:var(--acc);color:var(--on-acc);padding:10px 16px;border-radius:var(--rp);font-weight:800;z-index:50;box-shadow:var(--sh)}.skip:focus{top:12px}
a:focus-visible,summary:focus-visible,button:focus-visible{outline:3px solid var(--pri);outline-offset:3px;border-radius:10px}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
header.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0}
.brand{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:900;font-size:21px;text-decoration:none;letter-spacing:-.02em}.brand b{background:var(--acc);color:var(--on-acc);padding:0 9px;border-radius:var(--rp)}.mark{width:36px;height:36px}
nav.menu{display:flex;align-items:center;gap:6px}nav.menu a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-weight:700;font-size:15px;text-decoration:none;border-radius:var(--rp)}
@media(hover:hover) and (pointer:fine){nav.menu a:not(.btn):hover{color:var(--pri)}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 26px;border-radius:var(--rp);font-weight:800;font-size:16px;text-decoration:none;background:var(--surface);color:var(--fg);box-shadow:inset 0 0 0 2px var(--rule);transition:transform .1s,box-shadow .1s}
.btn.pri{background:var(--pri);color:var(--pri-ink);box-shadow:0 4px 0 var(--pri-shd)}
.btn:active{transform:translateY(2px)}.btn.pri:active{box-shadow:0 2px 0 var(--pri-shd)}
.hero{display:grid;grid-template-columns:1fr minmax(0,520px);grid-template-areas:"teks dunia" "aksi dunia";grid-template-rows:1fr 1.15fr;column-gap:56px;row-gap:28px;padding:16px 0 72px}
.hero-t{grid-area:teks;align-self:end}.hero h1{font-size:clamp(33px,5vw,58px);line-height:1.1}.lead{font-size:clamp(17px,2vw,20px);line-height:1.5;margin-top:14px;max-width:34ch;font-weight:500}
.aksi{grid-area:aksi}.cta{display:flex;gap:14px;flex-wrap:wrap}.note{margin-top:14px;font-size:15px;color:var(--mut);font-weight:600}
.dunia{grid-area:dunia;position:relative;overflow:hidden;border-radius:44px;background:var(--mint)}.dunia img{display:block;width:100%;height:auto;aspect-ratio:640/799}
.ombak{display:none;position:absolute;left:0;width:100%;height:22px;fill:var(--bg)}
.pin{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:48px;padding:5px 14px;border-radius:16px;background:var(--surface);color:var(--fg);text-decoration:none;text-align:center;white-space:nowrap;font-size:14px;font-weight:900;line-height:1.25}
.pin small{font-size:12.5px;font-weight:700;color:var(--mut)}.pin.kampung{min-width:39%;min-height:12.5%}
.pin.buka{background:var(--acc);color:var(--on-acc);box-shadow:0 0 0 4px var(--surface);animation:ajak 1.6s ease-in-out 3}.pin.buka small{color:var(--on-acc)}
@keyframes ajak{50%{transform:translate(-50%,-62%)}}
.tempat{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;column-gap:56px}
.tempat li{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:14px 0;border-bottom:2px solid var(--rule);scroll-margin-top:16px}.tempat li:target{background:var(--sel);border-radius:var(--r1);padding-left:10px;padding-right:10px}
.tempat h3{font-size:18px;line-height:1.25}.tempat p{font-size:15px;line-height:1.4;color:var(--mut);font-weight:600}.tempat li:target p,.tempat li:target .nanti{color:var(--on-fill)}
.foto{width:64px;height:64px;border-radius:50%;background:var(--mint) url(/img/peta-matematika.webp) no-repeat;background-size:var(--z) auto;background-position:var(--px) var(--py)}.foto svg{display:block;width:100%;height:100%}
.tempat .btn{min-height:48px;padding:0 18px}.nanti{font-size:14px;font-weight:700;color:var(--mut)}
.brand span,nav.menu a{white-space:nowrap}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
section{margin-bottom:64px}.sh{max-width:60ch;margin-bottom:30px}.sh h2{font-size:clamp(28px,4vw,40px);line-height:1.08}.sh p{margin-top:12px;font-weight:500}
.pilih{display:grid;grid-template-columns:1fr 1fr;gap:32px 56px}.mapel h3{font-size:21px;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.batu{display:flex;align-items:center;justify-content:center;min-height:64px;border-radius:20px;background:var(--c);color:var(--on-fill);font-size:18px;font-weight:900;text-decoration:none;white-space:nowrap;box-shadow:0 4px 0 var(--cs);transition:transform .1s,box-shadow .1s}
.batu:active{transform:translateY(3px);box-shadow:0 1px 0 var(--cs)}
.demo{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:start}
.q{background:var(--surface);border-radius:var(--r2);padding:22px}
.q p.t{font-size:18px;font-weight:700}.opts{list-style:none;padding:0;margin:14px 0;display:grid;gap:4px}
.opts li{display:flex;gap:12px;align-items:center;border-radius:var(--r1);padding:10px 12px;font-size:16px;font-weight:700}
.opts li i{font-style:normal;width:32px;height:32px;border-radius:50%;background:var(--pri-soft);display:grid;place-items:center;font-size:14px;font-weight:900;flex:0 0 auto}
.opts li.ok{background:var(--ok-bg);color:var(--on-fill);box-shadow:inset 0 0 0 2px var(--ok)}.opts li.ok i{background:var(--ok);color:#fff}
.opts li .k{margin-left:auto;font-size:13px;font-weight:900;color:var(--surface);background:var(--on-fill);padding:2px 10px;border-radius:var(--rp);white-space:nowrap}
.why{background:var(--sel);color:var(--on-fill);padding:14px 16px;border-radius:var(--r1);font-size:16px;font-weight:500}.why b:first-child{display:block;margin-bottom:2px;font-weight:900}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:56px}.duo>div{display:flex;flex-direction:column;align-items:flex-start;gap:12px}.duo h2{font-size:26px}.duo ol{margin:0 0 6px;padding-left:22px;font-weight:600;display:grid;gap:6px}.duo ol::marker{color:var(--pri)}.duo .btn{margin-top:auto}
.faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:36px;align-items:start}.faq-l{position:sticky;top:24px}
details{border-bottom:2px solid var(--rule)}
summary{cursor:pointer;list-style:none;padding:16px 44px 16px 0;font-weight:800;position:relative;min-height:52px}summary::-webkit-details-marker{display:none}
summary::after{content:"+";position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:26px;font-weight:900;color:var(--pri)}details[open] summary::after{content:"–"}
details p{padding:0 0 18px;color:var(--fg);font-weight:500}
footer{background:var(--pri);color:var(--pri-ink);margin-top:24px}footer .wrap{padding-top:40px;padding-bottom:30px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:24px}
footer .brand b{background:var(--acc)}footer .mark rect{fill:var(--pri-ink)}footer .mark path{stroke:var(--pri)}
footer p.d{font-size:14.5px;margin-top:10px;max-width:38ch;font-weight:500}footer h3{margin:4px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:.06em}
footer a{display:flex;align-items:center;min-height:44px;text-decoration:none;font-size:15px;font-weight:600}footer a:hover{text-decoration:underline;text-decoration-thickness:2px}
footer .bot{grid-column:1/-1;border-top:1px solid currentColor;padding-top:14px;font-size:13.5px;font-weight:600}
@media(max-width:860px){.hero{display:flex;flex-direction:column;gap:0;padding:2px 0 56px}.dunia{margin:10px -20px 0;border-radius:0}.ombak{display:block}.ombak.a{top:-1px}.ombak.b{bottom:-1px}.aksi{margin-top:12px}.tempat,.pilih,.duo,.demo,.faq{grid-template-columns:1fr}.duo{gap:40px}.demo{gap:20px}.faq{gap:12px}.faq-l{position:static}footer .wrap{grid-template-columns:1fr 1fr}footer .wrap>div:first-child{grid-column:1/-1}nav.menu a.hide{display:none}}
@media(min-width:600px) and (max-width:860px){.dunia{margin:16px auto 0;width:min(100%,560px);border-radius:44px}.ombak{display:none}}
@media(max-width:599px){header.top{padding:8px 0}.brand{font-size:20px;gap:8px}.cta .btn{flex:1 1 100%}.pin{padding:5px 11px}}
@media(max-width:350px){.pin{font-size:13px;padding:4px 9px}.tempat li{grid-template-columns:52px 1fr auto;gap:10px}.foto{zoom:.8125}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media print{.skip,nav.menu,.cta{display:none}.btn,.batu{box-shadow:none}}
`;

export function landingPage(siteUrl: string): string {
  const canon = siteUrl.replace(/\/$/, "") + "/";
  const title = `Latihan Soal TKA SD Matematika & Bahasa Indonesia + Pembahasan · TKA Yuk`;
  const desc = `${PAKET.length} paket latihan TKA SD yang mengacu pada kisi-kisi: ${perPaket} soal, ${menit} menit (acuan latihan), soal bergambar, nilai dan pembahasan setiap nomor. Tanpa daftar.`;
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
<meta property="og:image" content="${esc(canon)}img/peta-matematika.webp"><meta name="twitter:card" content="summary">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<script type="application/ld+json">${ld}</script><style>${CSS}</style></head><body>
<a class="skip" href="#isi">Lewati ke isi</a>
<div class="wrap"><header class="top"><a class="brand" href="/" aria-label="TKA Yuk, beranda">${MARK}<span>TKA <b>Yuk</b></span></a>
<nav class="menu" aria-label="Menu utama"><a class="hide" href="#tempat">Tempat</a><a class="hide" href="#paket">Kerjakan soal</a><a class="hide" href="#pendamping">Orang tua dan guru</a><a class="hide" href="#faq">Tanya jawab</a><a class="btn" style="min-height:44px;padding:0 18px;font-size:15px" href="/masuk">Masuk</a></nav></header>
<main id="isi" tabindex="-1" style="outline:none">
<section class="hero" style="margin-bottom:0"><div class="hero-t"><h1>Berpetualang sambil latihan TKA SD</h1>
<p class="lead">Matematika dan Bahasa Indonesia untuk kelas 6.</p></div>
<div class="dunia"><img src="/img/peta-matematika.webp" width="640" height="799" alt="Dunia petualangan TKA Yuk: seorang anak memandang kampung, pulau, gunung, dan danau yang dihubungkan jalan setapak" fetchpriority="high">
<svg class="ombak a" viewBox="0 0 400 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H400V8C340 24 290 2 210 10S70 24 0 10Z"/></svg><svg class="ombak b" viewBox="0 0 400 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22H400V10C330 -2 280 20 200 12S60 0 0 14Z"/></svg>
${LOKASI.filter((l) => l.x !== undefined).map((l) => `<a class="pin ${l.id}${l.kode ? " buka" : ""}" style="left:${l.x}%;top:${l.y}%" href="${l.kode ? `/app/misi/${l.kode}` : `#${l.id}`}">${esc(l.nama)}<small>${l.kode ? "Mulai di sini" : "Segera hadir"}</small></a>`).join("")}</div>
<div class="aksi"><div class="cta"><a class="btn pri" href="/app">Mulai petualangan</a><a class="btn" href="#paket">Kerjakan soal</a></div>
<p class="note">Tanpa daftar. Soal latihan, bukan soal resmi TKA.</p></div></section>
<section id="tempat" aria-labelledby="ht"><div class="sh"><h2 id="ht">Tempat di dunia TKA Yuk</h2><p>Di setiap tempat, anak belajar satu materi lalu mengerjakan soalnya.</p></div>
<ul class="tempat">${[...LOKASI].sort((a, b) => Number(!!b.kode) - Number(!!a.kode)).map((l) => `<li id="${l.id}">${foto(l)}<div><h3>${esc(l.nama)}</h3><p>${esc(l.mapel)}: ${esc(l.fokus.toLowerCase())}</p></div>${l.kode ? `<a class="btn pri" href="/app/misi/${l.kode}">Mulai<span class="sr"> ${esc(l.nama)}</span></a>` : '<span class="nanti">Segera</span>'}</li>`).join("")}</ul></section>
<section id="paket" aria-labelledby="hp"><div class="sh"><h2 id="hp">Kerjakan soal</h2><p>Setiap paket berisi ${perPaket} soal untuk ${menit} menit. Kalau baru mulai, pilih Paket 1.</p></div>
<div class="pilih">${MAPEL.map((m, mi) => `<div class="mapel" style="${mi === 0 ? "--c:var(--acc);--cs:#D9A32B" : "--c:#A9DDD3;--cs:#74B5A9"}"><h3>${esc(m.name)}</h3>
<div class="grid">${m.pakets.map((p) => `<a class="batu" href="/app/tryout/${esc(p.id)}"><span class="sr">${esc(m.name)} </span>${esc(num(p))}</a>`).join("")}</div></div>`).join("")}</div>
</section>
<section id="contoh" aria-labelledby="hx"><div class="demo"><div class="sh" style="margin:0"><h2 id="hx">Contoh pembahasan</h2><p>Setelah selesai, setiap soal dijelaskan langkah demi langkah seperti ini.</p></div>
<div class="q"><p class="t">${fmt(sample.q)}</p>
<ul class="opts">${s.opts.map((o, i) => `<li${i === s.ans ? ' class="ok"' : ""}><i>${L[i]}</i><span>${esc(o)}</span>${i === s.ans ? '<span class="k">Kunci</span>' : ""}</li>`).join("")}</ul>
<div class="why"><b>Pembahasan</b>${fmt(sample.why)}</div></div></div></section>
<section id="pendamping" class="duo"><div><h2>Untuk orang tua</h2><p>Simpan hasil anak dan lihat bagian yang perlu dipelajari lagi.</p><ol><li>Masuk dengan akun Google</li><li>Tulis nama panggilan anak</li><li>Anak mulai mengerjakan</li></ol><a class="btn" href="/masuk">Masuk sebagai orang tua</a></div>
<div><h2>Untuk guru</h2><p>Lihat nilai latihan semua siswa di satu halaman.</p><ol><li>Masuk, lalu buat kelas</li><li>Bagikan kode kelas ke orang tua</li><li>Nilai muncul setelah orang tua setuju</li></ol><a class="btn" href="/masuk?ke=guru">Masuk sebagai guru</a></div></section>
<section id="faq" class="faq" aria-labelledby="hq"><div class="faq-l sh"><h2 id="hq">Tanya jawab</h2><p>Masih bingung? Tanya langsung di grup WhatsApp.</p><a class="btn" style="margin-top:14px" href="${GROUP}" target="_blank" rel="noopener">Gabung grup WhatsApp</a></div>
<div>${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
</main></div>
<footer><div class="wrap"><div><a class="brand" href="/">${MARK}<span>TKA <b>Yuk</b></span></a><p class="d">Latihan soal TKA SD dengan pembahasan. Dibuat untuk membantu siswa dan guru.</p></div>
<div><h3>Belajar</h3><a href="#paket">Kerjakan soal</a><a href="/app">Petualangan</a><a href="/privasi">Kebijakan privasi</a></div>
<div><h3>Terhubung</h3><a href="${GROUP}" target="_blank" rel="noopener">Grup diskusi WhatsApp</a><a href="${CHANNEL}" target="_blank" rel="noopener">Saluran WhatsApp</a><a href="${TIKTOK}" target="_blank" rel="noopener">TikTok pak.choyy</a></div>
<div class="bot">© TKA Yuk by pak.choyy. Soal latihan disusun mengacu pada kisi-kisi TKA SD, bukan soal resmi.</div></div></footer>
</body></html>`;
}


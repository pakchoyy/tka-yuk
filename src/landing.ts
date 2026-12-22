// Halaman depan tka-yuk.web.id. Semua angka dihitung dari data soal (latihan-paket.ts), tidak ada angka yang ditulis tangan.
// Klaim tentang TKA resmi dibatasi pada hal yang terverifikasi di sumber Pusmendik (lihat docs/SOURCE_AUDIT.md);
// durasi dan jumlah soal per paket diberi label "acuan latihan".
import { MAPEL, PAKET } from "./latihan-paket";
import { LOKASI } from "./app/data";
import { TOKENS_CSS, FONT_STACK } from "./tokens";
import { rupiah, type Atur } from "./bayar/inti";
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

// Rumah Bukti belum ada di gambar dunia, jadi digambar sederhana.
const RUMAH = '<svg viewBox="0 0 64 64"><path d="M0 44Q32 36 64 44V64H0Z" fill="#5FA777"/><path d="M16 30H48V50H16Z" fill="#FFE9A8"/><path d="M10 32L32 14 54 32Z" fill="#C2552D"/><path d="M28 38H36V50H28Z" fill="#8A4B2A"/><circle cx="46" cy="44" r="7" fill="#DCEFE9" stroke="#1F3B36" stroke-width="2.5"/><path d="M51 49L57 55" stroke="#1F3B36" stroke-width="3.5" stroke-linecap="round"/></svg>';
const buka = LOKASI.filter((l) => l.kode), nanti = LOKASI.filter((l) => !l.kode), pertama = buka[0];
const KERANGKA = "https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sd/";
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
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 20px;border-radius:14px;font-weight:800;font-size:16px;text-decoration:none;background:var(--surface);color:var(--fg);box-shadow:inset 0 0 0 2px var(--rule);transition:transform .1s,box-shadow .1s}
.btn.pri{background:var(--pri);color:var(--pri-ink);box-shadow:none}
.btn:active{transform:translateY(2px)}
.hero{display:grid;grid-template-columns:1fr minmax(0,520px);grid-template-areas:"teks dunia" "aksi dunia";grid-template-rows:auto auto;align-content:center;column-gap:48px;row-gap:26px;padding:20px 0 72px}
.hero-t{grid-area:teks;align-self:end}.label{font-size:15px;font-weight:600;color:var(--pri);margin-bottom:8px}.hero h1{font-size:clamp(31px,3.4vw,44px);line-height:1.14;font-weight:800}.hero h1 span{display:block}.lead{font-size:17px;line-height:1.5;margin-top:12px;max-width:42ch}
.aksi{grid-area:aksi}.cta{display:flex;gap:12px;flex-wrap:wrap}.note{margin-top:14px;font-size:15px;line-height:1.5;color:var(--mut)}
.dunia{grid-area:dunia;position:relative;overflow:hidden;border-radius:32px;background:var(--mint)}.dunia img{display:block;width:100%;height:auto;aspect-ratio:640/616}
.ombak{display:none;position:absolute;left:0;width:100%;height:16px;fill:var(--bg)}
.pin{position:absolute;left:75%;top:55.5%;transform:translate(-50%,-50%);display:flex;flex-direction:column;justify-content:center;min-height:50px;padding:5px 16px;border-radius:12px;background:var(--acc);color:var(--on-acc);box-shadow:0 0 0 3px var(--surface);text-decoration:none;text-align:center;white-space:nowrap;font-size:15px;font-weight:800;line-height:1.3;animation:ajak 1.6s ease-in-out 3}.pin small{font-size:13px;font-weight:600}
@keyframes ajak{50%{transform:translate(-50%,-62%)}}
.tempat{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;column-gap:56px}
.tempat li{display:grid;grid-template-columns:72px 1fr auto;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid var(--rule)}
.tempat h3{font-size:18px;line-height:1.3;font-weight:800}.tempat p{font-size:15px;line-height:1.4;color:var(--mut)}.kecil{margin-top:16px;font-size:15px;color:var(--mut)}
.foto{width:72px;height:72px;border-radius:18px;overflow:hidden;background:var(--sky)}.foto.pulau{background:url(/img/dunia.webp) no-repeat;background-size:219px auto;background-position:-133px -46px}.foto svg{display:block;width:100%;height:100%}
.tempat .btn{min-height:48px;padding:0 18px}
.cara{list-style:none;counter-reset:n;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:28px}.cara li{counter-increment:n;padding-left:44px;position:relative}.cara li::before{content:counter(n);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:var(--pri);color:var(--pri-ink);display:grid;place-items:center;font-weight:800;font-size:15px}.cara h3{font-size:18px;line-height:30px;font-weight:800}.cara p{font-size:16px;line-height:1.5}
.contoh{margin-top:26px}.contoh .q{max-width:640px;margin:4px 0 22px}
.akses{display:grid;grid-template-columns:1fr 1fr;gap:28px 56px}.akses h3{font-size:20px;font-weight:800;margin-bottom:6px}
.brand span,nav.menu a{white-space:nowrap}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
section{margin-bottom:64px}.sh{max-width:60ch;margin-bottom:22px}.sh h2{font-size:clamp(26px,3.4vw,36px);line-height:1.15;font-weight:800}.sh p{margin-top:8px}
.pilih{display:grid;grid-template-columns:1fr 1fr;gap:32px 56px}.mapel h3{font-size:20px;font-weight:800;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.batu{display:flex;flex-direction:column;line-height:1.3;align-items:center;justify-content:center;min-height:64px;border-radius:14px;background:var(--c);color:var(--on-fill);font-size:17px;font-weight:800;text-decoration:none;white-space:nowrap;transition:transform .1s}.batu small{font-size:14px;font-weight:600}
.batu:active{transform:translateY(2px)}
.demo{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:start}
.q{background:var(--surface);border-radius:var(--r2);padding:22px}
.q p.t{font-size:17px;font-weight:600}.opts{list-style:none;padding:0;margin:14px 0;display:grid;gap:4px}
.opts li{display:flex;gap:12px;align-items:center;border-radius:var(--r1);padding:10px 12px;font-size:16px;font-weight:500}
.opts li i{font-style:normal;width:32px;height:32px;border-radius:50%;background:var(--pri-soft);display:grid;place-items:center;font-size:14px;font-weight:900;flex:0 0 auto}
.opts li.ok{background:var(--ok-bg);color:var(--on-fill);box-shadow:inset 0 0 0 2px var(--ok)}.opts li.ok i{background:var(--ok);color:#fff}
.opts li .k{margin-left:auto;font-size:13px;font-weight:900;color:var(--surface);background:var(--on-fill);padding:2px 10px;border-radius:var(--rp);white-space:nowrap}
.why{background:var(--sel);color:var(--on-fill);padding:14px 16px;border-radius:var(--r1);font-size:16px;font-weight:500}.why b:first-child{display:block;margin-bottom:2px;font-weight:900}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:56px}.duo>div{display:flex;flex-direction:column;align-items:flex-start;gap:12px}.duo h2{font-size:24px;font-weight:800}.duo ol{margin:0 0 6px;padding-left:22px;display:grid;gap:6px}.duo ol::marker{color:var(--pri)}.duo .btn{margin-top:auto}
.faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:36px;align-items:start}.faq-l{position:sticky;top:24px}
details{border-bottom:1px solid var(--rule)}
summary{cursor:pointer;list-style:none;padding:16px 44px 16px 0;font-weight:700;position:relative;min-height:52px}summary::-webkit-details-marker{display:none}
summary::after{content:"+";position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:26px;font-weight:900;color:var(--pri)}details[open] summary::after{content:"–"}
details p{padding:0 0 18px;color:var(--fg)}
footer{background:var(--pri);color:var(--pri-ink);margin-top:24px}footer .wrap{padding-top:40px;padding-bottom:30px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:24px}
footer .brand b{background:var(--acc)}footer .mark rect{fill:var(--pri-ink)}footer .mark path{stroke:var(--pri)}
footer p.d{font-size:14.5px;margin-top:10px;max-width:38ch;font-weight:500}footer h3{margin:4px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:.06em}
footer a{display:flex;align-items:center;min-height:44px;text-decoration:none;font-size:15px;font-weight:600}footer a:hover{text-decoration:underline;text-decoration-thickness:2px}
footer .bot{grid-column:1/-1;border-top:1px solid currentColor;padding-top:14px;font-size:13.5px;font-weight:600}
@media(max-width:860px){.hero{display:flex;flex-direction:column;gap:0;padding:8px 0 56px}.dunia{margin:14px -20px 0;border-radius:0;align-self:stretch}.ombak{display:block}.ombak.a{top:-1px}.ombak.b{bottom:-1px}.aksi{margin-top:14px}.tempat,.pilih,.duo,.akses,.faq{grid-template-columns:1fr}.cara{grid-template-columns:1fr;gap:18px}.duo{gap:40px}.faq{gap:8px}.faq-l{position:static}section{margin-bottom:56px}footer .wrap{grid-template-columns:1fr 1fr}footer .wrap>div:first-child{grid-column:1/-1}nav.menu a.hide{display:none}}
@media(min-width:600px) and (max-width:860px){.dunia{margin:18px 0 0;align-self:flex-start;width:min(100%,560px);border-radius:32px}.ombak{display:none}.cara{grid-template-columns:1fr 1fr}}
@media(max-width:599px){header.top{padding:6px 0}.brand{font-size:20px;gap:8px}.cta .btn{flex:1 1 100%}.wrap{padding:0 18px}.dunia{margin-left:-18px;margin-right:-18px}}
@media(max-width:350px){.hero h1{font-size:29px}.tempat li{grid-template-columns:56px 1fr auto;gap:10px}.foto{zoom:.777}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media print{.skip,nav.menu,.cta{display:none}.btn,.batu{box-shadow:none}}
`;

export function landingPage(siteUrl: string, akses: Atur | null = null): string {
  const jual = !!akses?.aktif, terbuka = (id: string) => !jual || akses!.bebas.includes(id);
  const nBuka = PAKET.filter((p) => terbuka(p.id)).length;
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
<meta property="og:image" content="${esc(canon)}img/dunia.webp"><meta name="twitter:card" content="summary">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<script type="application/ld+json">${ld}</script><link rel="preload" as="image" href="/img/dunia.webp" fetchpriority="high"><style>${CSS}</style></head><body>
<a class="skip" href="#isi">Lewati ke isi</a>
<div class="wrap"><header class="top"><a class="brand" href="/" aria-label="TKA Yuk, beranda">${MARK}<span>TKA <b>Yuk</b></span></a>
<nav class="menu" aria-label="Menu utama"><a class="hide" href="#misi">Misi</a><a class="hide" href="#paket">Tryout</a><a class="hide" href="#pendamping">Orang tua dan guru</a><a class="hide" href="#faq">Tanya jawab</a><a class="btn" style="min-height:44px;padding:0 18px;font-size:15px" href="/masuk">Masuk</a></nav></header>
<main id="isi" tabindex="-1" style="outline:none">
<section class="hero" style="margin-bottom:0"><div class="hero-t"><p class="label">Persiapan TKA SD · Kelas 6</p>
<h1><span>Jelajahi materinya.</span> <span>Pahami cara menjawabnya.</span></h1>
<p class="lead">Belajar Matematika dan Bahasa Indonesia lewat misi, latihan, dan pembahasan bertahap.</p></div>
<div class="dunia"><img src="/img/dunia.webp" width="640" height="616" alt="Dunia petualangan TKA Yuk: kampung, pulau, gunung, dan danau yang dihubungkan jalan setapak" fetchpriority="high">
<svg class="ombak a" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H400V6C340 18 290 2 210 8S70 18 0 7Z"/></svg><svg class="ombak b" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16H400V7C330 -2 280 14 200 8S60 0 0 10Z"/></svg>
<a class="pin" href="/app/misi/${pertama.kode}">${esc(pertama.nama)}<small>Misi pertama</small></a></div>
<div class="aksi"><div class="cta"><a class="btn pri" href="/app/peta">Coba petualangan gratis</a><a class="btn" href="#paket">Langsung coba tryout</a></div>
<p class="note">Coba gratis tanpa daftar. Masuk untuk menyimpan progres.<br>Soal latihan, bukan soal resmi TKA.</p></div></section>
<section id="misi" aria-labelledby="ht"><div class="sh"><h2 id="ht">Coba satu misi</h2><p>Satu misi membahas satu materi, dari penjelasan sampai kuis akhir.</p></div>
<ul class="tempat">${buka.map((l) => `<li>${l.id === "pulau" ? '<span class="foto pulau" aria-hidden="true"></span>' : `<span class="foto" aria-hidden="true">${RUMAH}</span>`}<div><h3>${esc(l.nama)}</h3><p>${esc(l.mapel)}: ${esc(l.fokus.toLowerCase())}</p></div><a class="btn pri" href="/app/misi/${l.kode}">Mulai<span class="sr"> ${esc(l.nama)}</span></a></li>`).join("")}</ul>
<p class="kecil">Sedang disiapkan: ${nanti.map((l) => esc(l.nama)).join(", ")}.</p></section>
<section id="cara" aria-labelledby="hc"><div class="sh"><h2 id="hc">Cara belajarnya</h2></div>
<ol class="cara"><li><h3>Pelajari</h3><p>Baca materi singkat dan lihat contoh yang sudah dikerjakan.</p></li><li><h3>Coba</h3><p>Kerjakan soal latihan. Kalau macet, buka petunjuk sedikit demi sedikit.</p></li><li><h3>Pahami</h3><p>Baca pembahasannya untuk tahu mengapa jawabannya benar atau salah.</p></li><li><h3>Lanjutkan</h3><p>Kerjakan kuis akhir, lalu pilih misi lain atau tryout.</p></li></ol>
<details class="contoh"><summary>Lihat contoh pembahasan</summary><div class="q"><p class="t">${fmt(sample.q)}</p>
<ul class="opts">${s.opts.map((o, i) => `<li${i === s.ans ? ' class="ok"' : ""}><i>${L[i]}</i><span>${esc(o)}</span>${i === s.ans ? '<span class="k">Kunci</span>' : ""}</li>`).join("")}</ul>
<div class="why"><b>Pembahasan</b>${fmt(sample.why)}</div></div></details></section>
<section id="paket" aria-labelledby="hp"><div class="sh"><h2 id="hp">${jual ? "Pilih tryout" : "Pilih tryout gratis"}</h2><p>Setiap paket berisi ${perPaket} soal untuk ${menit} menit. Kalau baru mulai, pilih Paket 1.</p></div>
<div class="pilih">${MAPEL.map((m, mi) => `<div class="mapel" style="--c:${mi === 0 ? "var(--acc)" : "#A9DDD3"}"><h3>${esc(m.name)}</h3>
<div class="grid">${m.pakets.map((p) => `<a class="batu" href="/app/tryout/${esc(p.id)}"><span><span class="sr">${esc(m.name)} </span>${esc(num(p))}</span>${jual ? `<small>${terbuka(p.id) ? "Gratis" : "Pro"}</small>` : ""}</a>`).join("")}</div></div>`).join("")}</div>
</section>
<section id="pendamping" class="duo"><div><h2>Untuk orang tua</h2><p>Simpan hasil anak dan lihat bagian yang perlu dipelajari lagi.</p><ol><li>Masuk dengan akun Google</li><li>Tulis nama panggilan anak</li><li>Anak mulai mengerjakan</li></ol><a class="btn" href="/masuk">Masuk sebagai orang tua</a></div>
<div><h2>Untuk guru</h2><p>Lihat nilai latihan semua siswa di satu halaman.</p><ol><li>Masuk, lalu buat kelas</li><li>Bagikan kode kelas ke orang tua</li><li>Nilai muncul setelah orang tua setuju</li></ol><a class="btn" href="/masuk?ke=guru">Masuk sebagai guru</a></div></section>
${akses ? `<section id="akses" aria-labelledby="ha"><div class="sh"><h2 id="ha">Gratis dan Pro</h2></div><div class="akses"><div><h3>Gratis</h3><p>${jual ? `Semua misi yang sudah terbuka dan ${nBuka} paket tryout.` : `Saat ini semua misi yang sudah terbuka dan ${nBuka} paket tryout bisa dipakai gratis.`} Anak boleh mulai dari misi mana saja.</p></div>
<div><h3>Pro</h3><p>${jual ? `Membuka semua paket tryout selama ${akses.hari} hari dengan ${rupiah(akses.harga)}. Diurus orang tua lewat akunnya.` : "Pro adalah akses berbayar. Saat ini belum dijual, jadi tidak ada yang perlu dibayar."}</p>${jual ? '<p style="margin-top:12px"><a class="btn" href="/app/paket">Lihat cara mengaktifkan</a></p>' : ""}</div></div></section>` : ""}
<section id="acuan" aria-labelledby="hk"><div class="sh" style="margin:0"><h2 id="hk">Acuan materi</h2><p>Soal dibuat sendiri dengan mengacu pada kerangka TKA SD dari Pusmendik. Matematika mencakup bilangan, geometri dan pengukuran, serta data. Bahasa Indonesia berisi teks informasi dan teks sastra.</p><p><a href="${KERANGKA}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;min-height:44px;color:var(--pri);font-weight:700">Baca kerangka TKA SD di situs Pusmendik</a></p></div></section>
<section id="faq" class="faq" aria-labelledby="hq"><div class="faq-l sh"><h2 id="hq">Tanya jawab</h2><p>Masih bingung? Tanya langsung di grup WhatsApp.</p><a class="btn" style="margin-top:14px" href="${GROUP}" target="_blank" rel="noopener">Gabung grup WhatsApp</a></div>
<div>${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
</main></div>
<footer><div class="wrap"><div><a class="brand" href="/">${MARK}<span>TKA <b>Yuk</b></span></a><p class="d">Latihan soal TKA SD dengan pembahasan. Dibuat untuk membantu siswa dan guru.</p></div>
<div><h3>Belajar</h3><a href="/app/peta">Peta petualangan</a><a href="#paket">Tryout</a><a href="/privasi">Kebijakan privasi</a></div>
<div><h3>Terhubung</h3><a href="${GROUP}" target="_blank" rel="noopener">Grup diskusi WhatsApp</a><a href="${CHANNEL}" target="_blank" rel="noopener">Saluran WhatsApp</a><a href="${TIKTOK}" target="_blank" rel="noopener">TikTok pak.choyy</a></div>
<div class="bot">© TKA Yuk by pak.choyy. Soal latihan disusun mengacu pada kisi-kisi TKA SD, bukan soal resmi.</div></div></footer>
</body></html>`;
}


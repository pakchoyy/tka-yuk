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
h1,h2,h3{text-wrap:balance;letter-spacing:-.025em;margin:0;font-weight:900}p{margin:0;text-wrap:pretty}a{color:inherit}
.skip{position:absolute;left:12px;top:-70px;background:var(--acc);color:var(--on-acc);padding:10px 16px;border-radius:var(--rp);font-weight:800;z-index:50;box-shadow:var(--sh)}.skip:focus{top:12px}
a:focus-visible,summary:focus-visible,button:focus-visible{outline:3px solid var(--pri);outline-offset:3px;border-radius:10px}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
header.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0}
.brand{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:900;font-size:21px;text-decoration:none;letter-spacing:-.02em}.brand b{background:var(--acc);color:var(--on-acc);padding:0 9px;border-radius:var(--rp)}.mark{width:36px;height:36px}
nav.menu{display:flex;align-items:center;gap:6px}nav.menu a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-weight:700;font-size:15px;text-decoration:none;border-radius:var(--rp)}
@media(hover:hover) and (pointer:fine){nav.menu a:not(.btn):hover{color:var(--pri)}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 26px;border-radius:var(--rp);font-weight:800;font-size:16px;text-decoration:none;background:var(--surface);color:var(--fg);box-shadow:var(--sh);transition:transform .1s,box-shadow .1s}
.btn.pri{background:var(--pri);color:var(--pri-ink);box-shadow:0 4px 0 var(--pri-shd),0 10px 16px rgba(8,90,84,.25)}
.btn:active{transform:translateY(3px);box-shadow:0 0 0 var(--shd)}.btn.pri:active{box-shadow:0 1px 0 var(--pri-shd)}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center;padding:36px 0 64px}
.tag{display:inline-block;background:var(--sel);color:var(--on-fill);font-weight:800;font-size:14px;padding:5px 16px;border-radius:var(--rp);margin-bottom:22px}
.hero h1{font-size:clamp(36px,6vw,62px);line-height:1.2}.hero h1 em{font-style:normal;background:var(--sel);color:var(--on-fill);padding:0 .14em;border-radius:12px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.lead{font-size:clamp(17px,2.2vw,20px);margin:20px 0 30px;max-width:52ch;font-weight:500}
.cta{display:flex;gap:16px;flex-wrap:wrap}.note{margin-top:18px;font-size:14px;color:var(--mut);font-weight:600}
.shot{justify-self:center;width:min(100%,290px);border-radius:30px;box-shadow:0 2px 0 var(--shd),0 18px 34px rgba(60,45,10,.28);background:var(--surface);overflow:hidden}
.shot img{display:block;width:100%;height:auto}.shot{position:relative}.shot span{position:absolute;transform:translate(-50%,-50%);padding:5px 12px;border-radius:var(--rp);background:var(--surface);color:var(--fg);font-size:13px;font-weight:900;white-space:nowrap;box-shadow:var(--sh)}
.brand span,nav.menu a{white-space:nowrap}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
section{margin-bottom:64px}.sh{max-width:60ch;margin-bottom:30px}.sh h2{font-size:clamp(28px,4vw,40px);line-height:1.08}.sh p{margin-top:12px;font-weight:500}
.mapel{margin-bottom:38px}.mapel h3{display:flex;align-items:center;gap:10px;font-size:22px;margin-bottom:14px}.mapel .dot{width:20px;height:20px;border-radius:50%;background:var(--c)}.mapel>p{font-size:15px;margin-bottom:16px;font-weight:600;color:var(--mut)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.card{background:var(--surface);border-radius:var(--r2);padding:20px;display:flex;flex-direction:column;gap:6px;text-decoration:none;box-shadow:var(--sh);transition:transform .1s,box-shadow .1s}
.card b{font-size:22px;letter-spacing:-.02em;font-weight:900}.card small{font-size:14px;font-weight:600;color:var(--mut)}
.card .go{margin-top:12px;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:var(--rp);background:var(--c);color:var(--on-fill);font-weight:900}
@media(hover:hover) and (pointer:fine){.card:hover{transform:translateY(-3px)}}
.card:active{transform:translateY(3px);box-shadow:0 0 0 var(--shd)}
.demo{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:center}
.q{background:var(--surface);border-radius:var(--r2);padding:22px;box-shadow:var(--sh)}.q .lab{font-size:13px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin-bottom:8px}
.q p.t{font-size:18px;font-weight:700}.opts{list-style:none;padding:0;margin:16px 0;display:grid;gap:10px}
.opts li{display:flex;gap:12px;align-items:center;border-radius:var(--r1);padding:10px 12px;font-size:16px;font-weight:700;background:var(--bg)}
.opts li i{font-style:normal;width:32px;height:32px;border-radius:50%;background:var(--pri-soft);display:grid;place-items:center;font-size:14px;font-weight:900;flex:0 0 auto}
.opts li.ok{background:var(--ok-bg);color:var(--on-fill);box-shadow:inset 0 0 0 2px var(--ok)}.opts li.ok i{background:var(--ok);color:#fff}
.opts li .k{margin-left:auto;font-size:13px;font-weight:900;color:var(--surface);background:var(--on-fill);padding:2px 10px;border-radius:var(--rp);white-space:nowrap}
.why{background:var(--sel);color:var(--on-fill);padding:12px 16px;border-radius:var(--r1);font-size:16px;font-weight:600}.why b:first-child{display:block;margin-bottom:2px;font-weight:900}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:16px}.duo>div{display:flex;flex-direction:column;align-items:flex-start;gap:12px;border-radius:var(--r2);padding:24px;box-shadow:var(--sh);color:var(--on-fill);background:var(--mint)}.duo>div+div{background:var(--sky)}.duo h2{font-size:24px}.duo ol{margin:0;padding-left:22px;font-weight:600;display:grid;gap:4px}.duo .btn{margin-top:auto;color:var(--fg)}
.faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:36px;align-items:start}.faq-l{position:sticky;top:24px}
details{background:var(--surface);border-radius:var(--r1);margin-bottom:14px;box-shadow:var(--sh)}
summary{cursor:pointer;list-style:none;padding:16px 52px 16px 18px;font-weight:800;position:relative;min-height:52px}summary::-webkit-details-marker{display:none}
summary::after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:26px;font-weight:900;color:var(--pri)}details[open] summary::after{content:"–"}details[open] summary{background:var(--sel);color:var(--on-fill);border-radius:var(--r1) var(--r1) 0 0}
details p{padding:14px 18px 16px;color:var(--fg);font-weight:500}
footer{background:var(--pri);color:var(--pri-ink);margin-top:24px}footer .wrap{padding-top:40px;padding-bottom:30px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:24px}
footer .brand b{background:var(--acc)}footer .mark rect{fill:var(--pri-ink)}footer .mark path{stroke:var(--pri)}
footer p.d{font-size:14.5px;margin-top:10px;max-width:38ch;font-weight:500}footer h3{margin:4px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:.06em}
footer a{display:flex;align-items:center;min-height:44px;text-decoration:none;font-size:15px;font-weight:600}footer a:hover{text-decoration:underline;text-decoration-thickness:2px}
footer .bot{grid-column:1/-1;border-top:1px solid currentColor;padding-top:14px;font-size:13.5px;font-weight:600}
@media(max-width:860px){.hero{grid-template-columns:1fr;gap:36px;padding-top:12px}.shot{width:min(100%,260px)}.duo{grid-template-columns:1fr}.demo,.faq{grid-template-columns:1fr}.faq-l{position:static}footer .wrap{grid-template-columns:1fr 1fr}footer .wrap>div:first-child{grid-column:1/-1}nav.menu a.hide{display:none}}
@media(max-width:520px){header.top{gap:6px}.brand{font-size:19px;gap:8px}nav.menu a:not(.btn){padding:0 8px}.cta .btn{flex:1 1 100%}.grid{gap:10px}.card{padding:14px 12px}.card b{font-size:19px}.card small{font-size:13px;line-height:1.35}.card .go{min-height:48px;margin-top:8px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@media print{.skip,nav.menu,.cta{display:none}.card,.btn,.shot,.q{box-shadow:none}}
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
<nav class="menu" aria-label="Menu utama"><a class="hide" href="#paket">Pilih soal</a><a class="hide" href="#pendamping">Orang tua dan guru</a><a class="hide" href="#faq">Tanya jawab</a><a class="btn" style="min-height:44px;padding:0 18px;font-size:15px" href="/masuk">Masuk</a></nav></header>
<main id="isi" tabindex="-1" style="outline:none">
<section class="hero" style="margin:0"><div><span class="tag">Latihan TKA SD kelas 6</span>
<h1>Latihan soal TKA SD, <em>ada pembahasannya</em></h1>
<p class="lead">Matematika dan Bahasa Indonesia untuk kelas 6. Anak mengerjakan soal, langsung tahu nilainya, lalu belajar dari jawaban yang salah.</p>
<div class="cta"><a class="btn pri" href="#paket">Kerjakan soal</a><a class="btn" href="/app">Belajar materi dulu</a></div>
<p class="note">Tanpa daftar. Soal latihan, bukan soal resmi TKA.</p></div>
<div class="shot"><img src="/img/peta-matematika.webp" width="640" height="799" alt="Peta petualangan Matematika di TKA Yuk: kampung, jembatan, pulau, dan gunung" fetchpriority="high">${LOKASI.filter((l) => l.x !== undefined).map((l) => `<span aria-hidden="true" style="left:${l.x}%;top:${l.y}%">${esc(l.nama)}</span>`).join("")}</div></section>
<section id="paket" aria-labelledby="hp"><div class="sh"><h2 id="hp">Pilih soal</h2><p>Setiap paket berisi ${perPaket} soal untuk ${menit} menit. Kalau baru mulai, pilih Paket 1.</p></div>
${MAPEL.map((m, mi) => `<div class="mapel" style="--c:${mi === 0 ? "var(--sky)" : "var(--pink)"}"><h3><span class="dot" aria-hidden="true"></span>${esc(m.name)}</h3>
<div class="grid">${m.pakets.map((p) => `<a class="card" data-m="${mi === 0 ? "mtk" : "bi"}" href="/app/tryout/${esc(p.id)}"><b><span class="sr">${esc(m.name)} </span>${esc(num(p))}</b><span class="go" aria-hidden="true">Mulai</span></a>`).join("")}</div></div>`).join("")}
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
<div><h3>Belajar</h3><a href="#paket">Kerjakan soal</a><a href="/app">Belajar materi</a><a href="/privasi">Kebijakan privasi</a></div>
<div><h3>Terhubung</h3><a href="${GROUP}" target="_blank" rel="noopener">Grup diskusi WhatsApp</a><a href="${CHANNEL}" target="_blank" rel="noopener">Saluran WhatsApp</a><a href="${TIKTOK}" target="_blank" rel="noopener">TikTok pak.choyy</a></div>
<div class="bot">© TKA Yuk by pak.choyy. Soal latihan disusun mengacu pada kisi-kisi TKA SD, bukan soal resmi.</div></div></footer>
</body></html>`;
}


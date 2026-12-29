// Halaman materi: penjelasan bergambar, dan video bila admin sudah mengunggahnya.
import type { Hono } from "hono";
import type { Env } from "../env";
import { appPage, icon } from "../app/layout";
import { esc } from "../util";
import { lokasiMateri, urlBagian } from "../app/data";
import { MATERI, materiOleh, type Materi } from "./isi";
import { pasangVideoPublik, videoMateri } from "./video";

const teks = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const CSS = `<style>.mlist{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:10px}main .mlist{padding:0}.mlist a{display:flex;align-items:center;gap:12px;min-height:64px;padding:10px 14px;border-radius:18px;background:var(--surface);box-shadow:var(--sh);color:var(--fg);text-decoration:none}.mlist a:active{transform:scale(.98)}.mlist i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--w);color:#1F3B36;font-style:normal;font-weight:900}.mlist span{flex:1;min-width:0}.mlist b{display:block;font-size:16px;line-height:1.3}.mlist small{display:block;color:var(--mut);font-size:13.5px}.mlist em{flex:none;font-style:normal;font-size:12.5px;font-weight:800;padding:3px 10px;border-radius:99px;background:#FFE9A8;color:#1F3B36}
.mbuka{font-size:18px;font-weight:700;margin:0 0 14px}.mvid{display:block;width:100%;max-height:70vh;border-radius:20px;background:#0C1F1C;margin:0 0 16px}
.mkunci{display:flex;align-items:center;gap:14px;margin:0 0 16px;padding:14px 16px;border-radius:20px;background:#0B4F4A;color:#fff}.mkunci p{flex:1;margin:0;font-size:15px;line-height:1.4}.mkunci b{display:block;font-size:17px}.mkunci svg{flex:none}.mkunci svg:first-child{width:46px;height:46px;padding:10px;border-radius:14px;background:#FFD15C;color:#3B2A05}
.mstep{counter-reset:s;list-style:none;margin:0 0 16px;padding:0;display:grid;gap:14px}main .mstep{padding:0}.mstep>li{counter-increment:s;padding:16px;border-radius:22px;background:var(--surface);box-shadow:var(--sh)}.mstep>li>.no{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--pri);color:var(--pri-ink);font-weight:900}.mstep>li>.no::before{content:counter(s)}.mgbr{margin:8px 0 12px}.mgbr svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}.mstep p{margin:0;font-size:17px;line-height:1.55}
.mbaca{padding:12px 14px;border-radius:14px;background:var(--pri-soft)}.mbaca p+p{margin-top:6px}.mbaca mark{background:#FFD978;color:#1F2A20;border-radius:5px;padding:1px 4px}.mbaca .cat{border-bottom:3px solid var(--pri)}
.mjalur{list-style:none;margin:0;padding:0;display:grid;gap:8px}main .mjalur{padding:0}.mjalur li{display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;border-radius:14px;background:var(--pri-soft)}.mjalur b{flex:none;min-width:30px;text-align:center;padding:3px 10px;border-radius:99px;background:#FFD978;color:#1F2A20}
.mtabel{width:100%;border-collapse:collapse}.mtabel th,.mtabel td{padding:9px 12px;border:2px solid var(--rule);text-align:left}.mtabel .on td{background:#FFD978;color:#1F2A20;font-weight:800}
.mingat{margin:0 0 16px;padding:16px;border-radius:22px;background:#123F3A;color:#F6F1E2}.mingat h2{display:inline-block;margin:0 0 10px;padding:4px 14px;border-radius:99px;background:#FFD978;color:#1F2A20;font-size:16px}.mingat dl{margin:0;display:grid;gap:8px}.mingat dl>div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 14px;padding:8px 0;border-top:1px solid rgba(255,255,255,.2)}.mingat dl>div:first-child{border-top:0}.mingat dt{font-weight:900}.mingat dd{margin:0}</style>`;

export function pasangMateri(app: Hono<{ Bindings: Env }>) {
  pasangVideoPublik(app);
  app.get("/js/kopi.js", (c) => c.body(KOPI_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }));
  app.get("/app/materi", async (c) => {
    const v = await videoMateri(c.env?.DB);
    const daftar = (mapel: Materi["mapel"], w: string) => `<h2 id="${mapel === "Matematika" ? "mtk" : "bi"}">${mapel}</h2><ul class="mlist" style="--w:${w}">${MATERI.filter((m) => m.mapel === mapel).map((m, i) => `<li><a href="/app/materi/${m.slug}"><i aria-hidden="true">${i + 1}</i><span><b>${esc(m.judul)}</b><small>${esc(m.buka)}</small></span>${v.has(m.slug) ? "<em>Video</em>" : ""}</a></li>`).join("")}</ul>`;
    return c.html(appPage({ title: "Penjelasan bergambar", active: "petualangan", body: `${CSS}<h1>Penjelasan bergambar</h1><p>Lihat gambarnya, baca penjelasan pendeknya, lalu coba soalnya.</p>${daftar("Matematika", "#FFE9A8")}${daftar("Bahasa Indonesia", "#BFE0FF")}` }));
  });
  app.get("/app/materi/:slug", async (c) => {
    const m = materiOleh(c.req.param("slug")); if (!m) return c.redirect("/app/materi", 302);
    const v = (await videoMateri(c.env?.DB)).get(m.slug), lok = lokasiMateri(m.slug)!;
    return c.html(appPage({ title: m.judul, active: "petualangan", body: `${CSS}<h1>${esc(m.judul)}</h1><p class="mbuka">${esc(m.buka)}</p>
${v ? `<video class="mvid" controls playsinline preload="metadata" src="/video/${v.id}" aria-label="Video penjelasan ${esc(m.judul)}"></video>` : `<div class="mkunci">${icon("video")}<p><b>Video penjelasan</b>Sedang dibuat. Sementara, lihat gambarnya di bawah.</p>${icon("kunci")}</div>`}
<ol class="mstep">${m.langkah.map((l) => `<li><span class="no" aria-hidden="true"></span><div class="mgbr">${l.gbr}</div><p>${teks(l.t)}</p></li>`).join("")}</ol>
<section class="mingat"><h2>Ingat ini</h2><dl>${m.ingat.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></section>
<a class="btn pri block" href="/app/latihan/${m.slug}/1/1">Coba soalnya</a><a class="btn block" href="${urlBagian(m.slug)}">Kembali ke ${esc(lok.nama)}</a>` }));
  });
}
export const tautMateri = (m: Materi | undefined) => (m ? `<a class="btn block" href="/app/materi/${m.slug}">${icon("cek")}Lihat gambarnya: ${esc(m.judul)}</a>` : "");

// Ajakan traktir: hanya di Dasbor, hasil tryout, dan akhir latihan. Paling sering sekali dalam 3 hari; 30 hari setelah menekan Traktir.
export const KOPI = `<style>#isi #kopi,body #kopi{margin:auto!important}#kopi .btn.pri{margin:18px 0 14px}#kopi{width:min(92vw,380px);padding:22px;border:0;border-radius:26px;background:var(--surface);color:var(--fg);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35)}#kopi::backdrop{background:rgba(8,28,25,.6)}#kopi svg{width:92px;height:92px;margin:0 auto 6px;display:block}#kopi h2{margin:0 0 6px;font-size:22px}#kopi p{margin:0 0 12px;font-size:16px;line-height:1.5}#kopi .btn{margin-top:8px}#kopi small{display:block;margin-top:12px;color:var(--mut);font-size:13.5px}</style>
<dialog id="kopi" aria-labelledby="kopi-j"><svg viewBox="0 0 92 92" aria-hidden="true"><path d="M34 10c-5 6 5 9 0 15M46 8c-5 6 5 10 0 17M58 10c-5 6 5 9 0 15" fill="none" stroke="#C9A36A" stroke-width="3.5" stroke-linecap="round"/><path d="M66 42h7a10 10 0 0 1 0 20h-8" fill="none" stroke="#087F79" stroke-width="6"/><path d="M20 34h48v24a18 18 0 0 1-18 18H38a18 18 0 0 1-18-18z" fill="#0FA39A"/><ellipse cx="44" cy="35" rx="24" ry="6" fill="#6B3F1D"/><path d="M36 54v1M52 54v1" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M39 61q5 5 10 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M14 82h60" stroke="#FFB53D" stroke-width="5" stroke-linecap="round"/></svg>
<h2 id="kopi-j">Traktir Pak Choy kopi?</h2><p>Semua anak boleh memakai TKA Yuk tanpa membayar. Kalau terbantu, boleh traktir seikhlasnya. Kalau tidak, semua tetap terbuka.</p><a class="btn pri block" href="/traktir">Traktir kopi</a><form method="dialog"><button class="btn block">Nanti saja</button></form><small>Pesan ini untuk orang tua dan guru.</small></dialog><script src="/js/kopi.js" defer></script>`;
const KOPI_JS = `(() => {
  const d = document.getElementById("kopi"), H = 86400000; if (!d || !d.showModal) return;
  let t = 0; try { t = Number(localStorage.getItem("kopi")) || 0; } catch { return; }
  const kini = Date.now(), atur = (h) => { try { localStorage.setItem("kopi", String(Date.now() + h * H)); } catch {} };
  // Kunjungan pertama ke Dasbor atau ruang orang tua tidak langsung ditawari; tunggu sampai besok.
  if (!t && /^\\/app(\\/ortu)?$/.test(location.pathname)) { atur(1); return; }
  if (kini < t) return;
  setTimeout(() => { if (document.querySelector("dialog[open]") || document.hidden) return; d.showModal(); atur(3); }, 2500);
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); if (e.target.closest('a[href="/traktir"]')) atur(30); });
})();`;

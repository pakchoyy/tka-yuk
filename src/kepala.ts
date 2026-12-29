// Kepala halaman bersama: ikon buku, tulisan TKA Yuk, akun, dan menu (mode gelap, diskusi, instal, Pro).
import { GROUP, MARK } from "./util";

// Tulisan merek: garis luar huruf Baloo 2 (lisensi SIL OFL 1.1), "Yuk" disusun bergoyang. Tidak memuat font. Nama terbaca ada di aria-label tautan.
const TULISAN = '<svg class="tulisan" viewBox="0 -720 3626 790" aria-hidden="true" focusable="false"><g fill="var(--wm-tka)"><g transform="translate(0 0) rotate(0 277 -300) translate(277 0) scale(1) translate(-277 0)"><path transform="scale(1 -1)" d="M185 466V606H518Q525 595 530 577Q536 559 536 538Q536 501 520 484Q503 466 475 466ZM369 606V466H36Q29 477 24 495Q18 513 18 534Q18 572 34 589Q51 606 79 606ZM187 493H362V1Q351 -2 328 -5Q305 -8 281 -8Q229 -8 208 10Q187 29 187 75Z"/></g><g transform="translate(546 0) rotate(0 331.5 -300) translate(331.5 0) scale(1) translate(-331.5 0)"><path transform="scale(1 -1)" d="M155 326 359 340Q436 255 498 188Q561 121 598 81Q598 38 569 14Q540 -11 502 -11Q461 -11 435 10Q409 30 385 58ZM360 265 131 248 448 612Q516 612 546 586Q575 561 575 526Q575 500 562 477Q549 454 520 425ZM65 442H240V1Q229 -2 206 -5Q183 -8 159 -8Q107 -8 86 10Q65 29 65 75ZM240 211H65V608Q77 610 100 614Q124 617 146 617Q196 617 218 600Q240 583 240 534Z"/></g><g transform="translate(1151 0) rotate(0 316.5 -300) translate(316.5 0) scale(1) translate(-316.5 0)"><path transform="scale(1 -1)" d="M320 459H314Q305 431 294 398Q283 365 271 328Q259 292 248 253L226 140Q220 120 216 101Q211 82 206 65Q202 48 198 32Q194 16 190 1Q177 -3 161 -7Q145 -11 123 -11Q73 -11 48 6Q23 24 23 55Q23 69 27 83Q31 97 36 116Q44 148 60 198Q76 249 96 308Q115 366 134 422Q154 478 170 522Q186 567 194 588Q211 598 246 607Q281 616 315 616Q365 616 404 602Q443 587 453 555Q471 504 492 436Q512 367 534 292Q555 218 575 148Q595 77 610 21Q598 8 574 -1Q550 -10 517 -10Q468 -10 449 6Q430 23 421 57L396 153L376 256Q366 295 356 331Q346 367 337 400Q328 432 320 459ZM151 126 220 261H440L461 126Z"/></g></g><g fill="var(--wm-yuk)"><g transform="translate(1873 -18) rotate(-10 283.5 -300) translate(283.5 0) scale(1.08) translate(-283.5 0)"><path transform="scale(1 -1)" d="M377 188H220Q195 225 164 274Q133 322 102 374Q72 426 46 474Q20 523 5 561Q18 579 40 594Q63 609 96 609Q135 609 160 593Q184 577 206 533Q217 511 228 489Q239 467 250 444Q261 422 272 400Q283 378 294 356H300Q319 398 334 433Q348 468 362 506Q377 543 396 590Q414 599 436 604Q458 609 478 609Q513 609 538 590Q562 572 562 535Q562 523 555 502Q548 482 528 444Q509 407 472 345Q436 283 377 188ZM212 248H383V1Q372 -2 350 -5Q327 -8 304 -8Q252 -8 232 10Q212 28 212 73Z"/></g><g transform="translate(2428 22) rotate(5 291 -300) translate(291 0) scale(1.04) translate(-291 0)"><path transform="scale(1 -1)" d="M52 193V259H222V193Q222 153 242 135Q263 117 300 117Q323 117 338 121Q353 125 360 129V259H530V104Q530 79 520 60Q509 42 488 29Q453 7 404 -4Q356 -16 299 -16Q227 -16 171 6Q115 27 84 73Q52 119 52 193ZM530 216H360V484Q371 487 392 490Q412 493 436 493Q486 493 508 476Q530 460 530 413ZM222 216H52V484Q63 487 84 490Q104 493 128 493Q178 493 200 476Q222 460 222 413Z"/></g><g transform="translate(3011 -26) rotate(10 290.5 -300) translate(290.5 0) scale(1.08) translate(-290.5 0)"><path transform="scale(1 -1)" d="M295 186 171 263 396 493Q448 493 480 470Q511 447 511 412Q511 382 490 359Q469 336 425 298ZM179 239 316 298 527 88Q523 42 500 16Q477 -9 434 -9Q403 -9 378 6Q352 22 323 59ZM54 264H224V1Q213 -2 192 -5Q172 -8 148 -8Q99 -8 76 9Q54 26 54 72ZM224 175H54V652Q65 655 86 658Q106 661 130 661Q180 661 202 644Q224 628 224 581Z"/></g></g></svg>';
export const merek = (href: string, label: string) => `<a class="brand" href="${href}" aria-label="${label}">${MARK}${TULISAN}</a>`;

const garis = (d: string) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
// Diganti inisial pengguna oleh perantara di index.ts bila sesi masih berlaku.
export const AKUN_TAMU = `<a class="hk" href="/masuk" aria-label="Masuk">${garis("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0")}<span>Masuk</span></a>`;
// Sudah masuk: di aplikasi hanya ruang guru yang diberi label; di halaman depan ada ikon akun.
export const akunMasuk = (guru: boolean, app: boolean) => (app ? (guru ? `<b class="lencana">Guru</b>` : "") : `<a class="siapa" href="/app/profil" aria-label="Akun saya">${garis("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0")}<span>Akun</span></a>`);
// Isi menu yang hanya ada setelah masuk.
export const MENU_AKUN = "<!--AKUN-->";
export const menuAkun = (csrf: string) => `<li><form method="post" action="/keluar"><input type="hidden" name="csrf" value="${csrf}"><button class="mi mi-k" type="submit">${baris("M10 4H5v16h5M14 8l4 4-4 4M18 12H9", "Keluar", "")}</button></form></li>`;
export const KONTROL = `<div class="kontrol">${AKUN_TAMU}<button class="hk burger" type="button" aria-label="Buka menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu">${garis("M4 7h16M4 12h16M4 17h16")}</button></div><noscript><style>.burger{display:none!important}</style></noscript>`;

const baris = (ic: string, judul: string, ket: string, id = "") => `${garis(ic)}<span class="mt"><b>${judul}</b><small${id ? ` id="${id}"` : ""}>${ket}</small></span>`;
// Hanya untuk guru yang sudah masuk.
export const menuAplikasi = `<li><a class="mi" href="/app/guru/aplikasi">${baris("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", "Aplikasi guru lainnya", "")}</a></li>`;
export const PANEL = `<dialog id="menu" class="menu-panel" aria-labelledby="menu-j"><div class="mp"><div class="mp-a"><h2 id="menu-j">Menu</h2><button class="hk" type="button" data-tutup aria-label="Tutup menu">${garis("M6 6l12 12M18 6L6 18")}</button></div>
<ul><li><a class="mi" href="/">${baris("M4 11l8-7 8 7v9h-5v-6H9v6H4z", "Halaman depan", "")}</a></li>
<li><button type="button" class="mi" role="switch" aria-checked="false" id="m-gelap" aria-labelledby="m-gelap-j">${garis("M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z")}<span class="mt"><b id="m-gelap-j">Mode gelap</b><small id="m-gelap-k" role="status"></small></span><i class="saklar" aria-hidden="true"></i></button></li>
<li><a class="mi" href="/app/diskusi">${baris("M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5", "Diskusi &amp; Bantuan", "")}</a></li>
<li><a class="mi" href="${GROUP}" target="_blank" rel="noopener">${baris("M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.4zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z", "Grup WA dukungan", "")}</a></li>
<li><button type="button" class="mi" id="m-instal" aria-describedby="m-instal-k">${baris("M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14", "Instal aplikasi", "", "m-instal-k")}</button><div id="m-cara" class="cara-instal" role="status"></div></li>
<li><a class="mi mi-t" href="/traktir">${baris("M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1.5 1 2.5 0 4M11.5 3c-1 1.5 1 2.5 0 4", "Traktir kopi pengembang", "")}</a></li>${MENU_AKUN}</ul></div></dialog><script src="/js/menu.js" defer></script>`;

export const KEPALA_CSS = `
.brand{display:inline-flex;align-items:center;gap:9px;min-height:44px;text-decoration:none;flex:none;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.mark{width:36px;height:36px}.tulisan{display:block;height:30px;width:auto}
.kontrol{display:flex;align-items:center;gap:2px;margin-left:auto;margin-right:-11px}
.hk{display:flex;align-items:center;justify-content:center;gap:5px;min-width:44px;min-height:44px;padding:0 6px;border:0;border-radius:12px;background:none;color:var(--fg);font:inherit;font-size:15px;line-height:1.2;font-weight:700;text-decoration:none;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.hk svg{display:block}.hk:active,.mi:active{opacity:.6}
.hk:focus-visible,.mi:focus-visible,.brand:focus-visible{outline:3px solid var(--pri);outline-offset:2px;border-radius:12px}
.siapa{display:inline-flex;align-items:center;gap:5px;padding:0 14px 0 10px;height:44px;margin-right:4px;border-radius:999px;background:var(--pri);color:var(--pri-ink);font-size:15px;font-weight:800;line-height:1.2;white-space:nowrap;text-decoration:none;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.siapa:active{opacity:.75}.siapa:focus-visible{outline:3px solid var(--pri);outline-offset:3px}
.menu-panel{position:fixed;inset:calc(60px + env(safe-area-inset-top,0px)) 10px auto auto;width:min(276px,calc(100vw - 20px));max-width:none;height:auto;max-height:calc(100dvh - 80px);margin:0;padding:0;border:0;border-radius:16px;box-shadow:0 10px 30px rgba(8,20,18,.22);background:var(--surface);color:var(--fg);overflow-y:auto;overscroll-behavior:contain}
.menu-panel[open]{animation:masuk .14s ease-out;transform-origin:top right}.menu-panel::backdrop{background:rgba(8,20,18,.25)}@keyframes masuk{from{opacity:0;transform:scale(.96)}}
html.terkunci{overflow:hidden}
.mp{padding:2px 6px 6px}.mp-a{display:flex;align-items:center;justify-content:space-between;padding-left:10px}.mp-a h2{margin:0;font-size:15px;font-weight:700;color:var(--mut)}
.mp ul{list-style:none;margin:0;padding:0}.mp li+li{border-top:0}
.mi{display:flex;align-items:center;gap:12px;width:100%;min-height:44px;padding:4px 10px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.mi>svg:first-child{flex:none;color:var(--pri)}.mt{flex:1;min-width:0}.mt b{display:block;font-size:16px;line-height:1.3;font-weight:700}.mi>svg:first-child{width:22px;height:22px}.panah{width:16px;height:16px}.mt small{display:block;font-size:14px;line-height:1.35;color:var(--mut)}.mt small:empty{display:none}.panah{flex:none;color:var(--mut)}
.mp form{margin:0}.mi-t{margin:4px 0;background:#FFE7A8;color:#3B2A05}.mi.mi-t>svg:first-child{color:#A34A00}.mi-k,.mi.mi-k>svg:first-child{color:var(--bad)}.lencana{margin-right:4px;padding:5px 12px;border-radius:999px;background:var(--surface);color:var(--pri);font-size:14px;font-weight:800}
.mi[aria-disabled=true]{cursor:default}.mi[aria-disabled=true]:active{opacity:1}
.saklar{flex:none;position:relative;width:52px;height:30px;border-radius:15px;background:var(--mut);transition:background .15s}.saklar::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:var(--surface);transition:transform .15s}[aria-checked=true] .saklar{background:var(--pri)}[aria-checked=true] .saklar::after{transform:translateX(22px)}
.cara-instal:not(:empty){margin:0 10px 14px;padding:12px 14px;border-radius:12px;background:var(--pri-soft);font-size:15px;line-height:1.5}.cara-instal ol{margin:6px 0 0;padding-left:20px}
@media(max-width:350px){.hk span{display:none}.siapa svg{display:none}.siapa{padding:0 12px;margin-right:0}.tulisan{height:26px}.mark{width:34px;height:34px}}
@media(prefers-reduced-motion:reduce){.menu-panel[open]{animation:none}.saklar,.saklar::after{transition:none}}
@media print{.kontrol,.menu-panel{display:none!important}}
`;

// Slide halaman depan: titik penunjuk. Tanpa skrip, slide tetap bisa digeser.
export const MENU_JS = `(() => {
  const d0 = (q) => [...document.querySelectorAll(q)];
  // Hitung klik Traktir kopi (jumlah saja, tanpa identitas).
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href="/traktir"],a[href="/img/qris.jpg"]');
    if (a && navigator.sendBeacon) navigator.sendBeacon("/klik/" + (a.hasAttribute("download") ? "qris" : "traktir"));
  });
  // Tombol salin (kode kelas dan pesan untuk orang tua).
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest("[data-salin]"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.salin); if (b.textContent !== "Tersalin") { const t = b.innerHTML; b.textContent = "Tersalin"; setTimeout(() => { b.innerHTML = t; }, 2000); } } catch { b.textContent = "Belum bisa. Tekan lama teksnya untuk menyalin."; }
  });
  // Tombol Bagikan membuka pilihan aplikasi di HP. Browser yang tidak mendukung: tombolnya disembunyikan, WhatsApp dan Salin tetap ada.
  d0("[data-bagi]").forEach((b) => { if (!navigator.share) { b.hidden = true; return; } b.addEventListener("click", () => navigator.share({ title: "TKA Yuk", text: b.dataset.bagi }).catch(() => {})); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  const logo = document.querySelector(".brand");
  if (logo) {
    // Ketukan dihitung sejak jari menyentuh dan tetap diingat walau halaman sempat berpindah: 5 kali dalam 8 detik.
    let jeda = 0, pindah = false;
    const ketuk = () => { let a = []; try { a = JSON.parse(sessionStorage.getItem("kt") || "[]"); } catch {} const t = Date.now(); a = a.filter((x) => t - x < 8000).concat(t); try { sessionStorage.setItem("kt", JSON.stringify(a)); } catch {} return a.length; };
    logo.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; clearTimeout(jeda); if (ketuk() >= 5) { pindah = true; try { sessionStorage.removeItem("kt"); } catch {} location.assign("/app/info"); } });
    logo.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault(); if (pindah) return; clearTimeout(jeda); jeda = setTimeout(() => location.assign(logo.href), 900);
    });
    addEventListener("pageshow", () => { pindah = false; });
  }
  const rel = document.querySelector(".rel"), titik = document.querySelector(".titik");
  if (rel && titik) {
    const isi = [...rel.children], diam = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const ke = (i) => rel.scrollTo({ left: ((i + isi.length) % isi.length) * rel.clientWidth, behavior: diam ? "auto" : "smooth" });
    const kini = () => Math.round(rel.scrollLeft / rel.clientWidth);
    // Berputar sendiri tiap 5 detik; berhenti selamanya begitu anak menggeser atau menekan tombol.
    let putar = diam ? 0 : setInterval(() => { if (!document.hidden) ke(kini() + 1); }, 5000);
    const manual = () => { clearInterval(putar); putar = 0; };
    const pasang = (n) => tb.forEach((t, i) => t.setAttribute("aria-current", String(i === n)));
    const tb = isi.map((_, i) => { const t = document.createElement("button"); t.type = "button"; t.setAttribute("aria-label", "Gambar " + (i + 1) + " dari " + isi.length); t.addEventListener("click", () => { manual(); ke(i); }); titik.append(t); return t; });
    const panah = (arah, label, d) => { const b = document.createElement("button"); b.type = "button"; b.className = "geser " + arah; b.setAttribute("aria-label", label); b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; b.addEventListener("click", () => { manual(); ke(kini() + (arah === "kiri" ? -1 : 1)); }); titik.parentNode.append(b); };
    panah("kiri", "Gambar sebelumnya", "M15 5l-7 7 7 7"); panah("kanan", "Gambar berikutnya", "M9 5l7 7-7 7");
    ["pointerdown", "keydown", "wheel"].forEach((e) => rel.addEventListener(e, manual, { passive: true }));
    pasang(0); titik.hidden = false;
    rel.addEventListener("scroll", () => pasang(kini()), { passive: true });
  }
})();
(() => {
  const d = document, akar = d.documentElement, menu = d.getElementById("menu"), burger = d.querySelector(".burger");
  if (!menu || !burger || !menu.showModal) { if (burger) burger.hidden = true, burger.style.display = "none"; return; }

  // ---- buka dan tutup ----
  const tutup = () => menu.close();
  burger.addEventListener("click", () => {
    const lebar = innerWidth - akar.clientWidth;
    akar.classList.add("terkunci"); if (lebar) d.body.style.paddingRight = lebar + "px";
    menu.showModal(); burger.setAttribute("aria-expanded", "true"); instalAwal();
    menu.querySelector("[data-tutup]").focus();
  });
  menu.addEventListener("close", () => {
    akar.classList.remove("terkunci"); d.body.style.paddingRight = "";
    burger.setAttribute("aria-expanded", "false"); burger.focus({ preventScroll: true });
  });
  menu.querySelector("[data-tutup]").addEventListener("click", tutup);
  menu.addEventListener("click", (e) => { if (e.target === menu) tutup(); });
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = [...menu.querySelectorAll("a[href],button")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  // ---- mode gelap: server membaca cookie yang sama, jadi tidak ada kilatan tema ----
  const saklar = d.getElementById("m-gelap"), ket = d.getElementById("m-gelap-k");
  const baca = () => (d.cookie.match(/(?:^|; )mode=(gelap|terang)/) || [])[1];
  const terapkan = (g) => {
    if (g) akar.dataset.mode = "gelap"; else delete akar.dataset.mode;
    saklar.setAttribute("aria-checked", String(g));
    const m = d.querySelector('meta[name="theme-color"]'); if (m) m.content = g ? "#141F1D" : "#FBF3E1";
    d.querySelectorAll('a[href^="/mode/"]').forEach((a) => a.setAttribute("aria-current", String(a.pathname.endsWith("gelap") === g)));
  };
  terapkan(akar.dataset.mode === "gelap");
  addEventListener("pageshow", (e) => { if (e.persisted && baca()) terapkan(baca() === "gelap"); });
  saklar.addEventListener("click", () => {
    const g = saklar.getAttribute("aria-checked") !== "true", n = g ? "gelap" : "terang";
    terapkan(g);
    try { d.cookie = "mode=" + n + ";path=/;max-age=31536000;samesite=lax" + (location.protocol === "https:" ? ";secure" : ""); } catch {}
    let ok = false; try { ok = baca() === n; } catch {}
    ket.textContent = ok ? "" : "Browser ini tidak menyimpan pilihan, jadi kembali seperti semula saat halaman dibuka lagi.";
  });

  // ---- instal: hanya dari ketukan pengguna; sukses hanya setelah dikonfirmasi browser ----
  const tombol = d.getElementById("m-instal"), info = d.getElementById("m-instal-k"), cara = d.getElementById("m-cara");
  let ajakan = null, sudah = false;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); ajakan = e; });
  const terpasang = () => { sudah = true; info.textContent = "Sudah terpasang"; cara.textContent = ""; tombol.setAttribute("aria-disabled", "true"); };
  addEventListener("appinstalled", terpasang);
  function instalAwal() { if (matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) terpasang(); }
  const pesan = (t) => { cara.textContent = t; };
  const langkah = (judul, isi) => {
    cara.textContent = ""; const p = d.createElement("b"), o = d.createElement("ol"); p.textContent = judul;
    isi.forEach((x) => { const l = d.createElement("li"); l.textContent = x; o.append(l); }); cara.append(p, o);
  };
  const manual = () => {
    const u = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1), android = /Android/.test(u);
    if (/FBAN|FBAV|Instagram|TikTok|musical_ly|BytedanceWebview|WhatsApp|Line\\/|; wv\\)/.test(u)) return langkah("Buka dulu di browser", ["Tekan menu di aplikasi ini, lalu pilih buka di browser.", "Buka menu TKA Yuk lagi, lalu tekan Instal aplikasi."]);
    if (ios) return langkah("Cara memasang di iPhone atau iPad", ["Tekan tombol Bagikan di browser.", "Pilih Tambah ke Layar Utama.", "Tekan Tambah."]);
    if (android) return langkah(/Firefox/.test(u) ? "Cara menaruh pintasan di layar utama" : "Cara memasang di Android", ["Buka menu browser.", "Pilih Instal aplikasi atau Tambahkan ke layar utama.", "Ikuti petunjuk yang muncul."]);
    if (/Firefox/.test(u)) return pesan("Firefox di komputer belum mendukung cara pasang ini. Buka TKA Yuk di Chrome atau Edge untuk memasangnya.");
    if (/Macintosh/.test(u) && /Safari/.test(u) && !/Chrome|Chromium|Edg/.test(u)) return langkah("Cara memasang di Mac", ["Buka menu File di Safari (perlu macOS Sonoma atau lebih baru).", "Pilih Tambahkan ke Dock."]);
    if (/Chrome|Edg/.test(u)) return langkah("Cara memasang di komputer", ["Cari ikon pasang di ujung kolom alamat, atau buka menu browser.", "Pilih Instal TKA Yuk.", "Kalau pilihan itu tidak ada, aplikasinya mungkin sudah terpasang."]);
    pesan("Browser ini tidak menyediakan pemasangan aplikasi. TKA Yuk tetap bisa dibuka seperti biasa.");
  };
  tombol.addEventListener("click", async () => {
    if (sudah) return;
    // Browser bisa diam tanpa jendela pemasangan; setelah 2,5 detik tampilkan langkah manual.
    pesan("Menunggu jendela pemasangan dari browser."); const tunggu = setTimeout(manual, 2500);
    try {
      if (navigator.install) { await navigator.install(); return terpasang(); }
      if (ajakan) {
        const a = ajakan; ajakan = null; a.prompt();
        const { outcome } = await a.userChoice;
        if (!sudah) pesan(outcome === "accepted" ? "Permintaan diterima. Tunggu sampai browser selesai memasang." : "Belum dipasang. Bisa dicoba lagi kapan saja.");
        return;
      }
    } catch (e) { if (e && e.name === "AbortError") return pesan("Belum dipasang. Bisa dicoba lagi kapan saja."); }
    finally { clearTimeout(tunggu); }
    manual();
  });
})();`;

// Layar pembuka: sekali tiap kali aplikasi dibuka (cookie sesi). Hilang sendiri lewat CSS, jadi tidak menahan halaman; tidak tampil bila gerak dikurangi.
export const PEMBUKA = `<div class="buka" aria-hidden="true"><style>.buka{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 20px calc(28px + env(safe-area-inset-bottom,0px));background:var(--bg);color:var(--fg);text-align:center;visibility:hidden;opacity:0;animation:buka 3s ease-out}.buka .bi{margin:auto 0;display:grid;justify-items:center;gap:16px;animation:bukai .45s cubic-bezier(.2,.8,.3,1)}.buka .mark{width:92px;height:92px}.buka .tulisan{height:52px}.buka p{margin:0;font-size:18px;font-weight:700;line-height:1.4}.buka .by{display:flex;align-items:center;gap:7px;font-size:15px;color:var(--mut)}@keyframes buka{0%,88%{visibility:visible;opacity:1}100%{visibility:hidden;opacity:0}}@keyframes bukai{from{transform:scale(.9);opacity:0}}@media(prefers-reduced-motion:reduce){.buka{animation-timing-function:step-end}.buka .bi{animation:none}}@media print{.buka{display:none}}</style><div class="bi">${MARK}${TULISAN}<p>Bantu Persiapan TKA</p></div><p class="by">TKA Yuk by <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.5 2h-3.4v13.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.2a6.2 6.2 0 1 0 5.3 6.1V8.6a7.6 7.6 0 0 0 4.4 1.4V6.6a4.4 4.4 0 0 1-4.4-4.6z"/></svg> pak.choyy</p></div>`;

// Aplikasi terpasang yang baru dibuka: layar pembuka disajikan langsung dari HP, jadi layar ikon bawaan Android cepat berganti.
// Selebihnya semua halaman tetap langsung dari server; tidak ada isi yang disimpan.
export const LAMA_BUKA = 2600;
const HAL_BUKA = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#FBF3E1"><title>TKA Yuk</title><style>:root{--bg:#FBF3E1;--fg:#1F3B36;--mut:#4F6661;--wm-tka:#0B4F4A;--wm-yuk:#C75B00}[data-mode=gelap]{--bg:#141F1D;--fg:#F3EBD6;--mut:#B5C4BE;--wm-tka:#F3EBD6;--wm-yuk:#FFB53D}*{box-sizing:border-box}body{margin:0;background:var(--bg);font-family:system-ui,sans-serif}body .buka{visibility:visible;opacity:1;animation:none}</style></head><body>${PEMBUKA}<script>if(/(^|; )mode=gelap/.test(document.cookie))document.documentElement.dataset.mode="gelap";document.cookie="buka=1; path=/; max-age=10800; SameSite=Lax; Secure";document.cookie="lihat=; path=/; max-age=0";setTimeout(function(){location.replace("/app")},${LAMA_BUKA})</script></body></html>`;
export const SW_JS = `const HAL = ${JSON.stringify(HAL_BUKA)};
addEventListener("install", () => skipWaiting());
addEventListener("activate", (e) => e.waitUntil(clients.claim()));
addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  // Hanya pembukaan baru: tanpa halaman asal dan belum ada jendela lain.
  if (r.mode !== "navigate" || r.method !== "GET" || r.referrer || u.pathname !== "/app" || u.search || r.cache === "reload" || r.cache === "no-cache") return;
  e.respondWith(clients.matchAll({ type: "window", includeUncontrolled: true }).then((w) => w.some((x) => x.id !== e.resultingClientId && x.url !== "about:blank") ? fetch(r) : new Response(HAL, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } })));
});
`;

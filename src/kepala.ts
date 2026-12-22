// Kepala halaman bersama: ikon buku, tulisan TKA Yuk, akun, dan menu (mode gelap, diskusi, instal, Pro).
import { MARK } from "./util";

// Lettering asli, digambar sebagai garis; tidak memakai font. Nama terbaca ada di aria-label tautan.
const TULISAN = '<svg class="tulisan" viewBox="0 8 146 28" fill="none" aria-hidden="true" focusable="false"><svg y="9.2" width="76" height="25.8" viewBox="0 9.2 76 25.8"><g stroke="var(--wm-tka)" stroke-width="6.2" stroke-linejoin="round"><path d="M3 12.3h19M12.5 12.3V36M29 8V36M46.5 7.5 31.5 22.5 47.5 37M51.7 37 62 11.8 72.3 37M56 28.2h12"/></g></svg><g stroke="var(--wm-yuk)" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round"><path d="M82.5 12.2 92.5 25M102.5 12.2 92.5 25C90 28.5 88 31.5 84 32"/><path d="M109 20V27.5C109 31 111.2 32.1 114 32.1 117.3 32.1 120 30 120 26.500M120 20V32M130 12V32M140 20 130.5 27.500M133.5 25.2 141 32"/></g></svg>';
export const merek = (href: string, label: string) => `<a class="brand" href="${href}" aria-label="${label}">${MARK}${TULISAN}</a>`;

const garis = (d: string) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
// Diganti inisial pengguna oleh perantara di index.ts bila sesi masih berlaku.
export const AKUN_TAMU = `<a class="hk" href="/masuk">${garis("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0")}<span>Masuk</span></a>`;
export const akunMasuk = (nama: string, esc: (s: string) => string) => `<a class="hk" href="/app/profil" aria-label="Akun ${esc(nama)}"><b class="inisial" aria-hidden="true">${esc([...nama.trim()][0]?.toUpperCase() ?? "A")}</b><span aria-hidden="true">Akun</span></a>`;
export const KONTROL = `<div class="kontrol">${AKUN_TAMU}<button class="hk burger" type="button" aria-label="Buka menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu">${garis("M4 6.500h16M4 12h16M4 17.500h16")}<span aria-hidden="true">Menu</span></button></div><noscript><style>.burger{display:none!important}</style></noscript>`;

const baris = (ic: string, judul: string, ket: string, id = "") => `${garis(ic)}<span class="mt"><b>${judul}</b><small${id ? ` id="${id}"` : ""}>${ket}</small></span>`;
const PANAH = '<svg class="panah" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
export const PANEL = `<dialog id="menu" class="menu-panel" aria-labelledby="menu-j"><div class="mp"><div class="mp-a"><h2 id="menu-j">Menu</h2><button class="hk" type="button" data-tutup aria-label="Tutup menu">${garis("M6 6l12 12M18 6L6 18")}</button></div>
<ul><li><button type="button" class="mi" role="switch" aria-checked="false" id="m-gelap" aria-labelledby="m-gelap-j">${garis("M20 14.500A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.500z")}<span class="mt"><b id="m-gelap-j">Mode gelap</b><small id="m-gelap-k" role="status"></small></span><i class="saklar" aria-hidden="true"></i></button></li>
<li><a class="mi" href="/app/diskusi">${baris("M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5", "Diskusi &amp; Bantuan", "Untuk orang tua dan guru")}${PANAH}</a></li>
<li><button type="button" class="mi" id="m-instal" aria-describedby="m-instal-k">${baris("M12 4v11M7.5 10.5 12 15l4.5-4.500M5 20h14", "Instal aplikasi", "Buka TKA Yuk dari layar utama", "m-instal-k")}</button><div id="m-cara" class="cara-instal" role="status"></div></li>
<li><a class="mi" href="/app/paket">${baris("M4 8l4.5 4L12 5l3.5 7L20 8l-1.5 10h-13z", "Akses Pro", "Info untuk orang tua dan guru")}${PANAH}</a></li></ul></div></dialog><script src="/js/menu.js" defer></script>`;

export const KEPALA_CSS = `
.brand{display:inline-flex;align-items:center;gap:9px;min-height:44px;text-decoration:none;flex:none}.mark{width:36px;height:36px}.tulisan{display:block;height:24px;width:auto}
.kontrol{display:flex;align-items:center;gap:4px;margin-left:auto;margin-right:-8px}
.hk{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:48px;min-height:48px;padding:2px 4px;border:0;border-radius:12px;background:none;color:var(--fg);font:inherit;font-size:12px;line-height:1.2;font-weight:700;text-decoration:none;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.hk svg{display:block}.hk:active,.mi:active{background:var(--pri-soft)}
.hk:focus-visible,.mi:focus-visible,.brand:focus-visible{outline:3px solid var(--pri);outline-offset:2px;border-radius:12px}
.inisial{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--pri);color:var(--pri-ink);font-size:15px;font-weight:800}
.menu-panel{position:fixed;inset:0 0 0 auto;width:min(340px,88vw);max-width:none;height:100%;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:var(--surface);color:var(--fg);overflow-y:auto;overscroll-behavior:contain}
.menu-panel[open]{animation:masuk .2s ease-out}.menu-panel::backdrop{background:rgba(8,20,18,.55)}@keyframes masuk{from{transform:translateX(100%)}}
html.terkunci{overflow:hidden}
.mp{min-height:100%;padding:calc(10px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(20px + env(safe-area-inset-bottom,0px)) 12px}.mp-a{display:flex;align-items:center;justify-content:space-between;padding-left:10px;margin-bottom:8px}.mp-a h2{margin:0;font-size:22px;font-weight:800}
.mp ul{list-style:none;margin:0;padding:0}.mp li+li{border-top:1px solid var(--rule)}
.mi{display:flex;align-items:center;gap:14px;width:100%;min-height:72px;padding:10px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.mi>svg:first-child{flex:none;color:var(--pri)}.mt{flex:1;min-width:0}.mt b{display:block;font-size:17px;line-height:1.3;font-weight:700}.mt small{display:block;font-size:14px;line-height:1.35;color:var(--mut)}.mt small:empty{display:none}.panah{flex:none;color:var(--mut)}
.mi[aria-disabled=true]{cursor:default}.mi[aria-disabled=true]:active{background:none}
.saklar{flex:none;position:relative;width:52px;height:30px;border-radius:15px;background:var(--mut);transition:background .15s}.saklar::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:var(--surface);transition:transform .15s}[aria-checked=true] .saklar{background:var(--pri)}[aria-checked=true] .saklar::after{transform:translateX(22px)}
.cara-instal:not(:empty){margin:0 10px 14px;padding:12px 14px;border-radius:12px;background:var(--pri-soft);font-size:15px;line-height:1.5}.cara-instal ol{margin:6px 0 0;padding-left:20px}
@media(max-width:340px){.tulisan{height:22px}.mark{width:34px;height:34px}}
@media(prefers-reduced-motion:reduce){.menu-panel[open]{animation:none}.saklar,.saklar::after{transition:none}}
@media print{.kontrol,.menu-panel{display:none!important}}
`;

export const MENU_JS = `(() => {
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

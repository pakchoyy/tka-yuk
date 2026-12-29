// Skrip peta Matematika dan Misi 1, dilayani di /js/kampung.js. Kunci jawaban tidak ikut dikirim ke peramban.
import { CERITA, KODE, SOAL } from "./data";

const PUBLIK = JSON.stringify({ kode: KODE, buka: CERITA.buka, langkah: CERITA.langkah, salah: CERITA.salah, dipelajari: CERITA.dipelajari, rencana: CERITA.rencana, soal: SOAL.map(({ kunci: _k, bahas: _b, ...s }) => s) });
export const KAMPUNG_JS = `(() => {
  const D = ${PUBLIK}, d = document, gerak = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- peta: posisi awal di lokasi pertama (bawah), posisi terakhir per mapel, pilih lokasi ----
  const pm = d.getElementById("pm"), gulir = d.getElementById("pm-gulir");
  if (pm && gulir) {
    const mulai = d.getElementById("pm-mulai"), tanda = [...pm.querySelectorAll(".tmp")];
    const img = pm.querySelector(".peta-art"), gagal = () => pm.classList.add("gagal");
    if (img) { img.addEventListener("error", gagal); if (img.complete && !img.naturalWidth) gagal(); }
    // Peta ikut gulir halaman dan selalu dibuka di tempat yang sedang dikerjakan (tempat Yuki berdiri).
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const kini = tanda.find((t) => t.getAttribute("aria-current") === "true") || tanda[0];
    const taruh = () => scrollTo(0, Math.max(0, kini.getBoundingClientRect().top + scrollY - innerHeight * 0.45));
    taruh();
    // ---- suara: pembaca teks bawaan HP. Hanya dipakai bila ada suara Indonesia, supaya pengucapannya benar. ----
    const TS = window.speechSynthesis || null, sapa = d.getElementById("sapa"), art = sapa.querySelector(".sapa-art"), sb = d.getElementById("sapa-s");
    const daftar = () => (TS ? TS.getVoices() : []), indo = () => daftar().find((v) => /^(id|in)([-_]|$)/i.test(v.lang));
    daftar();
    let nyala = true, kalimat = ""; try { nyala = localStorage.getItem("suara") !== "mati"; } catch (e) {}
    const diam = () => { if (TS) TS.cancel(); sapa.classList.remove("bicara"); };
    const bicara = () => {
      diam(); if (!TS || !nyala || (daftar().length && !indo())) return;
      const u = new SpeechSynthesisUtterance(kalimat), v = indo(); u.lang = "id-ID"; if (v) u.voice = v; u.rate = 0.95; u.pitch = 1.3;
      u.onstart = () => sapa.classList.add("bicara"); u.onend = u.onerror = () => sapa.classList.remove("bicara"); TS.speak(u);
    };
    const labelSuara = () => { sb.hidden = !TS || (daftar().length > 0 && !indo()); sb.style.visibility = sb.hidden ? "hidden" : ""; sb.setAttribute("aria-pressed", String(nyala)); sb.querySelector("span").textContent = nyala ? "Suara nyala" : "Suara mati"; };
    sb.addEventListener("click", () => { nyala = !nyala; try { localStorage.setItem("suara", nyala ? "nyala" : "mati"); } catch (e) {} labelSuara(); nyala ? bicara() : diam(); });
    const sambut = (t) => {
      const k = t.dataset.kotak.split(",").map(Number), r = img.getBoundingClientRect(), anak = gulir.dataset.anak;
      d.getElementById("sapa-j").textContent = t.dataset.nama; d.getElementById("sapa-t").textContent = "Halo" + (anak ? ", " + anak : "") + "! " + t.dataset.sapa;
      kalimat = "Halo" + (anak ? ", " + anak : "") + "! Aku Yuki. Selamat datang di " + t.dataset.nama + ". " + t.dataset.sapa + " Ayo mulai!";
      d.getElementById("sapa-go").href = t.href; labelSuara();
      sapa.classList.remove("jalan"); sapa.showModal(); d.documentElement.style.overflow = "hidden";
      const s0 = sapa.getBoundingClientRect(), W = s0.width, H = s0.height, w = r.width, h = r.height;
      art.style.width = w + "px"; art.style.height = h + "px";
      const s = Math.max(W / w, (W * 1.02) / (k[2] * w)), jepit = (v, a, b) => Math.min(b, Math.max(a, v));
      const x = jepit(W / 2 - k[0] * w * s, W - w * s, 0), y = jepit(H * 0.36 - k[1] * h * s, H - h * s, 0);
      const tuju = "translate(" + x + "px," + y + "px) scale(" + s + ")";
      if (gerak) { art.style.transform = "translate(" + (r.left - s0.left) + "px," + (r.top - s0.top) + "px) scale(1)"; art.getBoundingClientRect(); sapa.classList.add("jalan"); }
      art.style.transform = tuju; bicara();
    };
    sapa.addEventListener("close", () => { diam(); d.documentElement.style.overflow = ""; });
    d.getElementById("sapa-x").addEventListener("click", () => sapa.close());
    if (sapa.showModal) {
      const buka = (t) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || pm.classList.contains("gagal")) return; e.preventDefault(); sambut(t); };
      tanda.forEach((t) => t.addEventListener("click", buka(t)));
      mulai.addEventListener("click", buka(tanda.find((t) => t.dataset.id === mulai.dataset.id)));
    }
    addEventListener("pagehide", diam); addEventListener("pageshow", (e) => { if (e.persisted && sapa.open) sapa.close(); });
    return;
  }

  // ---- misi: intro -> penjelasan -> latihan -> hasil ----
  const akar = d.getElementById("misi"); if (!akar) return;
  akar.textContent = "";
  const el = (tag, kelas, teks) => { const e = d.createElement(tag); if (kelas) e.className = kelas; if (teks !== undefined) e.textContent = teks; return e; };
  const tombol = (teks, kelas, aksi) => { const b = el("button", "btn block " + kelas, teks); b.type = "button"; b.addEventListener("click", aksi); return b; };
  const bulat = (x, y, r, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>';
  const BENDA = {
    apel: (x, y) => bulat(x, y, 9, "#D7402B") + '<path d="M' + x + " " + (y - 8) + 'q1-6 7-6-1 6-7 6" fill="#3E8E5A"/>',
    jeruk: (x, y) => bulat(x, y, 9, "#F28C1B") + bulat(x + 2, y - 6, 2.5, "#3E8E5A"),
    kue: (x, y) => bulat(x, y, 9, "#C98A45") + bulat(x - 3, y - 2, 1.8, "#5A3418") + bulat(x + 3, y + 1, 1.8, "#5A3418") + bulat(x - 1, y + 4, 1.8, "#5A3418"),
  };
  const POS = { 2: [[30, 34], [52, 34]], 3: [[22, 34], [42, 34], [62, 34]], 4: [[30, 16], [52, 16], [30, 38], [52, 38]], 5: [[21, 18], [42, 18], [63, 18], [31, 39], [53, 39]] };
  const wadah = (benda, n, animasi) => {
    const isi = n ? POS[n].map((p, i) => '<g' + (animasi ? ' class="masuk-apel" style="animation-delay:' + i * 90 + 'ms"' : "") + ">" + BENDA[benda](p[0], p[1]) + "</g>").join("") : "";
    const badan = benda === "kue" ? '<ellipse cx="42" cy="44" rx="40" ry="18" fill="#FFF9EA" stroke="#B9AE93" stroke-width="2"/>' + isi : isi + '<path d="M6 44h72l-8 24H14z" fill="#B7794A"/><path d="M6 44h72v6H6z" fill="#8A5A33"/>';
    return '<svg viewBox="0 0 84 70" aria-hidden="true">' + badan + "</svg>";
  };
  const kelompok = (s, terisi, baru) => {
    const u = el("ul", "kel");
    for (let i = 0; i < s.grup; i++) {
      const ada = i < terisi, l = el("li", i === baru ? "sorot" : "");
      l.innerHTML = wadah(s.benda, ada ? s.isi : 0, i === baru && gerak);
      l.append(el("span", "", s.wadah + " " + (i + 1) + ": " + (ada ? s.isi + " " + s.benda : "kosong")));
      u.append(l);
    }
    return u;
  };
  const layar = (nama, anak) => {
    akar.dataset.layar = nama; akar.textContent = "";
    const w = el("div", gerak ? "halus" : ""); w.append(...anak); akar.append(w);
    const h = akar.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };

  const buka = () => layar("intro", [el("h2", "", "Bantu di kampung"), el("p", "", D.buka), tombol("Lanjut", "pri", () => jelas(0)), tombol("Lewati penjelasan", "", () => latih(0))]);

  const APEL = { grup: 3, isi: 4, benda: "apel", wadah: "Keranjang" };
  const jelas = (n) => {
    const l = D.langkah[n], akhir = n === D.langkah.length - 1;
    layar("explanation", [el("h2", "", "Penjelasan " + (n + 1) + " dari " + D.langkah.length), kelompok(APEL, l.isi, n >= 1 && n <= 3 ? n - 1 : -1), el("p", "hitung", l.hitung), el("p", "", l.teks),
      tombol(akhir ? "Coba latihan" : "Lanjut", "pri", () => akhir ? latih(0) : jelas(n + 1)), tombol("Ulangi", "", () => jelas(0)), ...(akhir ? [] : [tombol("Lewati penjelasan", "", () => latih(0))])]);
  };

  const minta = async (url) => { const r = await fetch(url, { cache: "no-store" }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const latih = (n) => {
    const s = D.soal[n]; let percobaan = 0, sibuk = false;
    const pesan = el("p", "callout"), pil = el("div", "pilihan"), aksi = el("div", "aksi-misi");
    pesan.hidden = true; pesan.setAttribute("role", "status");
    const lanjut = () => tombol(n + 1 < D.soal.length ? "Soal berikutnya" : "Lihat hasil", "pri", () => n + 1 < D.soal.length ? latih(n + 1) : hasil());
    const selesaiSoal = (j, benar) => {
      pil.querySelectorAll("button").forEach((b, i) => { b.disabled = true; if (i === j.kunci) { b.setAttribute("aria-pressed", "true"); b.textContent = "✓ " + s.opsi[i]; } });
      pesan.textContent = (benar ? "Benar. " : "") + j.bahas; pesan.hidden = false;
      aksi.textContent = ""; const b = lanjut(); aksi.append(b); b.focus();
    };
    const kirim = async (query, aksiBila) => {
      if (sibuk) return; sibuk = true;
      try { aksiBila(await minta("/app/misi/" + D.kode + "/periksa?s=" + n + query)); }
      catch { pesan.textContent = "Belum tersambung. Periksa internet, lalu pilih lagi."; pesan.hidden = false; }
      sibuk = false;
    };
    s.opsi.forEach((o, i) => {
      const b = tombol(o, "", () => kirim("&pilih=" + i + "&ke=" + (percobaan + 1), (j) => {
        percobaan++;
        if (j.benar) return selesaiSoal(j, true);
        b.disabled = true; pesan.textContent = D.salah; pesan.hidden = false;
        if (!aksi.childElementCount) aksi.append(tombol("Lihat pembahasan", "", () => kirim("&lihat=1", (x) => selesaiSoal(x, false))));
      }));
      pil.append(b);
    });
    layar("practice", [el("h2", "", "Latihan " + (n + 1) + " dari " + D.soal.length), el("p", "", s.q), kelompok(s, s.grup, -1), pil, pesan, aksi]);
  };

  const hasil = async () => {
    let j;
    try { j = await minta("/app/misi/" + D.kode + "/selesai"); }
    catch { return layar("result", [el("h2", "", "Hasil belum tersimpan"), el("p", "", "Periksa internet, lalu coba lagi."), tombol("Coba lagi", "pri", hasil), tombol("Ulangi latihan", "", () => latih(0))]); }
    const u = el("ul", ""); D.dipelajari.forEach((t) => u.append(el("li", "", t)));
    const r = el("ul", ""); D.rencana.forEach((t) => r.append(el("li", "", t)));
    const k = el("a", "btn pri block", "Kembali ke peta"); k.href = "/app/peta?dari=kampung";
    const rinci = el("details"); rinci.append(el("summary", "", "Rencana misi berikutnya (belum dibuat)"), r);
    layar("result", [el("h2", "", "Misi selesai"), el("p", "hitung", j.benar + " dari " + j.total), el("p", "", "jawaban benar pada percobaan pertama."), el("h3", "", "Yang sudah dipelajari"), u,
      el("p", "small muted", j.akun ? "Progres tersimpan di perangkat ini dan akan dikirim ke akun anak." : "Progres tersimpan di perangkat ini saja."), k, tombol("Ulangi latihan", "", () => latih(0)), rinci]);
  };
  buka();
})();`;

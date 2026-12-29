// Skrip peta Matematika dan Misi 1, dilayani di /js/kampung.js. Kunci jawaban tidak ikut dikirim ke peramban.
import { CERITA, KODE, SOAL } from "./data";

const PUBLIK = JSON.stringify({ kode: KODE, buka: CERITA.buka, langkah: CERITA.langkah, salah: CERITA.salah, dipelajari: CERITA.dipelajari, rencana: CERITA.rencana, soal: SOAL.map(({ kunci: _k, bahas: _b, ...s }) => s) });
export const KAMPUNG_JS = `(() => {
  const D = ${PUBLIK}, d = document, gerak = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- peta: posisi awal di lokasi pertama (bawah), posisi terakhir per mapel, pilih lokasi ----
  const pm = d.getElementById("pm"), gulir = d.getElementById("pm-gulir");
  if (pm && gulir) {
    const mulai = d.getElementById("pm-mulai"), tanda = [...pm.querySelectorAll(".tmp")], kunci = "peta-pos:" + gulir.dataset.mapel;
    const img = pm.querySelector(".peta-art"), gagal = () => pm.classList.add("gagal");
    if (img) { img.addEventListener("error", gagal); if (img.complete && !img.naturalWidth) gagal(); }
    // Peta ikut gulir halaman. Posisi disimpan per mapel sebagai perbandingan (0–1) supaya tetap pas bila lebar layar berubah.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const maksG = () => d.documentElement.scrollHeight - innerHeight;
    const taruh = () => {
      let r = null; try { r = sessionStorage.getItem(kunci) ?? localStorage.getItem(kunci); } catch (e) {}
      const maks = maksG(); if (maks <= 0) return;
      if (r !== null && !isNaN(Number(r))) { scrollTo(0, Number(r) * maks); return; }
      const awal = tanda.find((t) => t.dataset.urut === "1");
      if (awal) scrollTo(0, Math.min(maks, Math.max(0, awal.getBoundingClientRect().top + scrollY - innerHeight * 0.45)));
    };
    taruh(); if (img && !img.complete) img.addEventListener("load", taruh, { once: true });
    let tunda = 0;
    const simpan = () => { const maks = maksG(); if (maks <= 0) return; const v = String(Math.round((scrollY / maks) * 1000) / 1000); try { localStorage.setItem(kunci, v); sessionStorage.setItem(kunci, v); } catch (e) {} };
    addEventListener("scroll", () => { clearTimeout(tunda); tunda = setTimeout(simpan, 150); }, { passive: true });
    addEventListener("pagehide", simpan);
    const pilih = (t) => {
      tanda.forEach((x) => x.setAttribute("aria-current", String(x === t)));
      d.getElementById("pn").textContent = t.dataset.nama; d.getElementById("pf").textContent = t.dataset.fokus;
      d.getElementById("pk").textContent = t.dataset.kode ? (t.dataset.ket || "") : "Materi belum tersedia. Tempat ini sedang disiapkan.";
      mulai.hidden = !t.dataset.kode; if (t.dataset.kode) mulai.href = "/app/misi/" + t.dataset.kode;
      pm.style.setProperty("--ox", t.style.left); pm.style.setProperty("--oy", t.style.top);
    };
    tanda.forEach((t) => t.addEventListener("click", (e) => { e.preventDefault(); pilih(t); }));
    let jalan = false, jeda = 0;
    mulai.addEventListener("click", (e) => {
      if (mulai.hidden || !gerak) return;
      e.preventDefault(); if (jalan) return; jalan = true; simpan();
      requestAnimationFrame(() => pm.classList.add("dekat"));
      jeda = setTimeout(() => location.assign(mulai.href), 700);
    });
    // Kembali (tombol back / bfcache): peta kembali normal.
    addEventListener("pageshow", () => { clearTimeout(jeda); jalan = false; pm.classList.remove("dekat"); });
    if (new URL(location).searchParams.get("dari")) history.replaceState(null, "", location.pathname + (gulir.dataset.mapel === "bi" ? "?mapel=bi" : ""));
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

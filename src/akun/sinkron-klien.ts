// Skrip klien, dilayani Worker di /js/sinkron.js. Tanpa backtick atau ${ di dalamnya.
export const SINKRON_JS = String.raw`// Simpan progres di perangkat dulu, kirim ringkasan ke /app/progres belakangan (TAHAP3_RANCANGAN §2.6).
// Hanya dimuat bila wali sudah masuk dan memilih profil anak (cookie "anak"). Catatan tamu tidak pernah dikirim otomatis.
(() => {
  const JEDA = 5 * 60000, SEHARI = 86400000, KUNCI = "tka-sinkron";
  const cookie = (n) => (document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")) || [])[1];
  const [anak, sejak] = (cookie("anak") || "").split(".");
  if (!anak || !sejak) return;

  // IndexedDB, cadangan localStorage bila tidak tersedia (mis. mode privat).
  const toko = () => new Promise((ok, gagal) => {
    const r = indexedDB.open(KUNCI, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("s");
    r.onsuccess = () => ok(r.result); r.onerror = () => gagal(r.error);
  });
  const idb = async (mode, aksi) => {
    const db = await toko();
    return new Promise((ok, gagal) => {
      const t = db.transaction("s", mode), r = aksi(t.objectStore("s"));
      t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = () => gagal(t.error);
    });
  };
  const muat = async () => {
    let s;
    try { s = await idb("readonly", (o) => o.get("s")); } catch { try { s = JSON.parse(localStorage.getItem(KUNCI)); } catch {} }
    return s || { antre: [], sampai: 0, kirim: Date.now(), tunda: 0 };
  };
  const simpan = async (s) => {
    try { await idb("readwrite", (o) => o.put(s, "s")); } catch { try { localStorage.setItem(KUNCI, JSON.stringify(s)); } catch {} }
  };

  // Salin catatan baru dari cookie "buku" ke antrean milik anak yang sedang dipakai.
  const tangkap = (s) => {
    let buku = [];
    // Cookie ter-encode dua kali (tulisBuku lalu setCookie).
    try { buku = JSON.parse(decodeURIComponent(decodeURIComponent(cookie("buku") || "[]"))); } catch {}
    const baru = buku.filter((c) => c.t >= Number(sejak) && c.t > s.sampai).reverse();
    for (const c of baru) { s.antre.push({ anak, k: c.k, j: c.j, i: c.i, v: c.v, m: c.m, t: c.t }); s.sampai = c.t; }
    s.antre = s.antre.slice(-200);
  };

  const ringkas = (catatan) => {
    const misi = {};
    for (const c of catatan) {
      const m = (misi[c.k] ||= { misi: c.k, langkah: "latihan", skor_cek: null, t: c.t });
      if (c.j === "C") { m.langkah = "selesai"; m.skor_cek = c.v; }
      m.t = Math.max(m.t, c.t);
    }
    return Object.values(misi);
  };

  let sibuk = false;
  async function jalan() {
    if (sibuk) return;
    sibuk = true;
    try {
      const s = await muat(), now = Date.now();
      tangkap(s); await simpan(s);
      const kirim = s.antre.filter((c) => c.anak === anak).slice(0, 60);
      // Kirim saat misi selesai, atau paling cepat sekali per 5 menit.
      if (!kirim.length || now < s.tunda || !(kirim.some((c) => c.j === "C") || now - s.kirim >= JEDA)) return;
      const info = await (await fetch("/app/sinkron", { cache: "no-store" })).json();
      if (!info.aktif || info.anak !== anak) return;
      s.kirim = now;
      const catatan = kirim.map(({ anak: _, ...c }) => c);
      const r = await fetch("/app/progres", {
        method: "POST", keepalive: true,
        headers: { "content-type": "application/json", "x-csrf": info.csrf },
        body: JSON.stringify({ anak, misi: ringkas(catatan), catatan }),
      });
      if (r.status === 200) s.antre = s.antre.filter((c) => !kirim.includes(c));
      // 202 = sakelar darurat, 5xx = database/kuota: coba lagi besok. 400 = isi ditolak: buang agar antrean tidak macet.
      else if (r.status === 202 || r.status >= 500) s.tunda = now + SEHARI;
      else if (r.status === 400) s.antre = s.antre.filter((c) => !kirim.includes(c));
      await simpan(s);
    } catch { /* tanpa sinyal: antrean tetap ada, dicoba lagi di halaman berikutnya */ }
    finally { sibuk = false; }
  }
  addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") jalan(); });
  addEventListener("online", jalan);
  jalan();
})();
`;

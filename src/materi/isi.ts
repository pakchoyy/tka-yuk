// Penjelasan bergambar per materi: tiga langkah, satu ringkasan. Gambar dibuat dengan kode supaya tajam di semua layar.
export type Langkah = { gbr: string; t: string };
export type Materi = { slug: string; mapel: "Matematika" | "Bahasa Indonesia"; judul: string; buka: string; langkah: Langkah[]; ingat: Array<[string, string]>; latihan: string };

const BIRU = "#2F8FD8", KUNING = "#FFB53D", HIJAU = "#1FA97A", MERAH = "#E4572E", MUDA = "#BFE0FF";
const T = (x: number, y: number, s: string | number, o: { a?: string; z?: number; f?: string; b?: boolean } = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a ?? "middle"}" font-size="${o.z ?? 15}" fill="${o.f ?? "currentColor"}"${o.b === false ? "" : ' font-weight="800"'}>${s}</text>`;
const G = (h: number, aria: string, isi: string) => `<svg viewBox="0 0 320 ${h}" role="img" aria-label="${aria}">${isi}</svg>`;
const K = (x: number, y: number, w: number, h: number, f: string, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="currentColor" stroke-width="1.5"/>`;
// Pita pecahan: k dari n bagian diwarnai.
const pita = (y: number, n: number, k: number, warna: string, label: string) => T(26, y + 24, label, { z: 17 }) + Array.from({ length: n }, (_, i) => K(56 + (254 / n) * i, y, 254 / n, 36, i < k ? warna : "none", 0)).join("");
const petak = (x: number, y: number, k: number, b: number, s: number, f: string) => Array.from({ length: k * b }, (_, i) => K(x + s * (i % k), y + s * Math.floor(i / k), s, s, f, 0)).join("");
const pil = (x: number, y: number, w: number, s: string, f: string, c = "#10221F") => `<rect x="${x}" y="${y}" width="${w}" height="32" rx="16" fill="${f}"/>` + T(x + w / 2, y + 21, s, { f: c });
const panah = (x1: number, y: number, x2: number) => `<path d="M${x1} ${y}H${x2 - 2}m-7-6 7 6-7 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
// Kubus isometrik.
const kubus = (x: number, y: number, s: number, f: string) => `<g stroke="#10221F" stroke-width="1.2" stroke-linejoin="round"><path d="M${x} ${y}l${s} ${s / 2}v${s}l${-s} ${-s / 2}z" fill="${f}"/><path d="M${x + s} ${y + s / 2}l${s} ${-s / 2}v${s}l${-s} ${s / 2}z" fill="${f}" opacity=".78"/><path d="M${x} ${y}l${s} ${-s / 2} ${s} ${s / 2}-${s} ${s / 2}z" fill="${MUDA}"/></g>`;
const susun = (x: number, y: number, p: number, l: number, t: number, s: number, f: string) => { let o = ""; for (let c = 0; c < t; c++) for (let b = 0; b < l; b++) for (let a = 0; a < p; a++) o += kubus(x + s * (a - b), y + (s / 2) * (a + b) - s * c, s, f); return o; };
const lengkung = (x: number, y: number, r: number, sudut: number, warna: string) => { const a = (sudut * Math.PI) / 180, X = (n: number) => (x + n * Math.cos(a)).toFixed(1), Y = (n: number) => (y - n * Math.sin(a)).toFixed(1); return `<path d="M${x} ${y}L${x + r} ${y}A${r} ${r} 0 0 0 ${X(r)} ${Y(r)}Z" fill="${warna}" opacity=".55"/><path d="M${x + 58} ${y}H${x}L${X(58)} ${Y(58)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`; };
// Potongan bacaan dengan bagian penting diberi warna: {..} menjadi stabilo.
const baca = (...b: string[]) => `<div class="mbaca">${b.map((x) => `<p>${x.replace(/\{(.+?)\}/g, "<mark>$1</mark>").replace(/\[(.+?)\]/g, '<b class="cat">$1</b>')}</p>`).join("")}</div>`;
const jalur = (...b: Array<[string, string]>) => `<ol class="mjalur">${b.map(([a, c]) => `<li><b>${a}</b><span>${c}</span></li>`).join("")}</ol>`;
const M = "Matematika" as const, B = "Bahasa Indonesia" as const;

export const MATERI: Materi[] = [
  { slug: "pecahan-senilai", mapel: M, judul: "Pecahan senilai dan membandingkan", buka: "Mana yang lebih besar, 2/3 atau 3/4?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(100, "Setengah sama panjang dengan dua per empat", pita(6, 2, 1, BIRU, "1/2") + pita(54, 4, 2, BIRU, "2/4")), t: "Warnanya sama panjang. Jadi **1/2 = 2/4**. Kalikan atas dan bawah dengan angka yang sama, nilainya tetap." },
    { gbr: G(100, "Delapan per dua belas lebih pendek daripada sembilan per dua belas", pita(6, 12, 8, KUNING, "2/3") + pita(54, 12, 9, HIJAU, "3/4")), t: "Samakan banyak potongannya. 2/3 menjadi **8/12**, 3/4 menjadi **9/12**. Jadi **3/4 lebih besar**." },
    { gbr: G(86, "Seperempat, nol koma dua lima, dan 25 persen", pil(6, 26, 84, "1/4", MUDA) + T(104, 48, "=") + pil(118, 26, 84, "0,25", KUNING) + T(216, 48, "=") + pil(230, 26, 84, "25%", "#9FE3C8")), t: "Kalau bentuknya campur, ubah semua ke bentuk yang sama dulu. Baru urutkan." }],
    ingat: [["1/2", "0,5 = 50%"], ["1/4", "0,25 = 25%"], ["3/4", "0,75 = 75%"], ["1/5", "0,2 = 20%"]] },
  { slug: "hitung-pecahan", mapel: M, judul: "Menghitung pecahan", buka: "Berapa 1/2 + 1/4?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(100, "Dua per empat ditambah satu per empat menjadi tiga per empat", T(26, 30, "1/2", { z: 17 }) + [0, 1, 2, 3].map((i) => K(56 + 63.5 * i, 6, 63.5, 36, i < 2 ? BIRU : "none", 0)).join("") + T(26, 78, "3/4", { z: 17 }) + [0, 1, 2, 3].map((i) => K(56 + 63.5 * i, 54, 63.5, 36, i < 2 ? BIRU : i < 3 ? KUNING : "none", 0)).join("")), t: "Tambah dan kurang: **samakan potongannya dulu**. 1/2 = 2/4. Lalu 2/4 + 1/4 = **3/4**. Bagian bawah tidak ikut dijumlah." },
    { gbr: G(104, "Dua belas bulatan dibagi empat kelompok, tiga kelompok diwarnai", [0, 1, 2, 3].map((g) => K(8 + 78 * g, 8, 70, 88, "none", 12) + [0, 1, 2].map((i) => `<circle cx="${43 + 78 * g}" cy="${27 + 25 * i}" r="10" fill="${g < 3 ? KUNING : "none"}" stroke="currentColor" stroke-width="1.5"/>`).join("")).join("")), t: "**3/4 dari 12**: bagi 12 menjadi 4 kelompok, isinya 3. Ambil 3 kelompok: 3 × 3 = **9**." },
    { gbr: G(100, "Setengah dibagi tiga menjadi satu per enam", pita(6, 2, 1, BIRU, "1/2") + pita(54, 6, 1, HIJAU, "1/6")), t: "**1/2 dibagi 3 orang**: potong bagian birunya menjadi 3. Tiap orang mendapat **1/6**. Caranya: 1/2 × 1/3." }],
    ingat: [["+ dan −", "samakan penyebut dulu"], ["×", "atas kali atas, bawah kali bawah"], [": 3", "sama dengan × 1/3"]] },
  { slug: "persen-diskon", mapel: M, judul: "Persen dan diskon", buka: "Harga Rp80.000, diskon 25%. Bayar berapa?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(74, "Harga dibagi empat bagian, satu bagian adalah diskon", [0, 1, 2, 3].map((i) => K(8 + 76 * i, 8, 76, 40, i < 1 ? MERAH : "#9FE3C8", 0) + T(46 + 76 * i, 34, "25%", { f: i < 1 ? "#fff" : "#10221F" })).join("") + T(46, 68, "diskon", { z: 14 }) + T(198, 68, "yang dibayar", { z: 14 })), t: "Seluruh harga adalah **100%**. Diskon 25% berarti satu dari empat bagian." },
    { gbr: G(74, "Empat bagian masing-masing 20.000 rupiah", [0, 1, 2, 3].map((i) => K(8 + 76 * i, 8, 76, 40, i < 1 ? MERAH : "#9FE3C8", 0) + T(46 + 76 * i, 34, "20.000", { f: i < 1 ? "#fff" : "#10221F", z: 14 })).join("") + T(160, 68, "80.000 : 4 = 20.000", { z: 14 })), t: "Bagi harganya menjadi 4. Satu bagian **Rp20.000**. Itulah besar diskonnya." },
    { gbr: G(60, "80.000 dikurangi 20.000 sama dengan 60.000", pil(4, 14, 92, "80.000", MUDA) + T(110, 36, "−") + pil(124, 14, 82, "20.000", "#FFC9B8") + T(219, 36, "=") + pil(232, 14, 84, "60.000", "#9FE3C8")), t: "Harga dikurangi diskon. Jadi yang dibayar **Rp60.000**." }],
    ingat: [["10%", "bagi 10"], ["25%", "bagi 4"], ["50%", "bagi 2"], ["Jebakan", "yang ditanya diskon atau harga bayar?"]] },
  { slug: "operasi-hitung", mapel: M, judul: "Urutan operasi hitung", buka: "Berapa 3 + 4 × 2?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(92, "Tiga kotak ditambah dua baris berisi empat kotak", petak(20, 32, 3, 1, 26, KUNING) + T(118, 52, "+") + petak(140, 18, 4, 2, 26, BIRU) + T(292, 50, "4 × 2", { z: 14 })), t: "**4 × 2** artinya 2 baris berisi 4 kotak. Itu satu kelompok, jadi hitung dulu: **8**." },
    { gbr: G(60, "Tiga ditambah delapan sama dengan sebelas", pil(40, 14, 56, "3", KUNING) + T(114, 36, "+") + pil(132, 14, 56, "8", MUDA) + T(206, 36, "=") + pil(224, 14, 56, "11", "#9FE3C8")), t: "Baru ditambah 3. Hasilnya **11**, bukan 14." },
    { gbr: jalur(["1", "Yang di dalam kurung"], ["2", "Kali dan bagi, dari kiri"], ["3", "Tambah dan kurang, dari kiri"]), t: "Pada soal cerita, tulis dulu kalimat hitungnya. Lalu kerjakan sesuai urutan ini." }],
    ingat: [["3 + 4 × 2", "= 11"], ["(3 + 4) × 2", "= 14"], ["Cek", "kira-kira masuk akal tidak?"]] },
  { slug: "kpk-fpb", mapel: M, judul: "KPK dan FPB", buka: "Kapan memakai KPK, kapan memakai FPB?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(110, "Kelipatan 4 dan kelipatan 6 bertemu di 12", [4, 6].map((k, r) => T(14, 34 + 50 * r, k, { z: 18, f: r ? BIRU : MERAH }) + Array.from({ length: 12 }, (_, i) => `<circle cx="${42 + 23.5 * i}" cy="${28 + 50 * r}" r="${(i + 1) % k ? 4 : 11}" fill="${(i + 1) % k ? "currentColor" : i === 11 ? KUNING : r ? BIRU : MERAH}" opacity="${(i + 1) % k ? 0.3 : 1}"/>${(i + 1) % k ? "" : T(42 + 23.5 * i, 32.5 + 50 * r, i + 1, { z: 12, f: i === 11 ? "#10221F" : "#fff" })}`).join("")).join("")), t: "Lampu A berkedip tiap 4 detik, lampu B tiap 6 detik. Keduanya **bertemu lagi di 12**. Itulah **KPK**." },
    { gbr: G(112, "Dua belas pensil dan delapan belas buku dibagi ke enam kotak", Array.from({ length: 6 }, (_, g) => K(6 + 52 * g, 8, 46, 96, "none", 10) + [0, 1].map((i) => `<rect x="${19 + 52 * g}" y="${16 + 16 * i}" width="20" height="9" rx="3" fill="${KUNING}"/>`).join("") + [0, 1, 2].map((i) => `<rect x="${17 + 52 * g}" y="${50 + 17 * i}" width="24" height="12" rx="2" fill="${BIRU}"/>`).join("")).join("")), t: "12 pensil dan 18 buku dibagi rata, paket sebanyak-banyaknya. Paling banyak **6 paket**: 2 pensil dan 3 buku. Itulah **FPB**." },
    { gbr: jalur(["KPK", "bersamaan lagi, bertemu lagi, setiap … hari"], ["FPB", "dibagi rata, sebanyak-banyaknya, tanpa sisa"]), t: "Cari kata kuncinya di dalam soal. Kata itu memberi tahu cara yang dipakai." }],
    ingat: [["KPK 4 dan 6", "12 (membesar)"], ["FPB 12 dan 18", "6 (mengecil)"]] },
  { slug: "sudut-bangun", mapel: M, judul: "Sudut dan bangun datar", buka: "Berapa sudut yang belum diketahui?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(100, "Sudut lancip, siku-siku, dan tumpul", lengkung(16, 72, 26, 45, HIJAU) + lengkung(124, 72, 26, 90, KUNING) + lengkung(250, 72, 26, 125, MERAH) + T(46, 94, "lancip", { z: 13 }) + T(150, 94, "siku-siku 90°", { z: 13 }) + T(266, 94, "tumpul", { z: 13 })), t: "Kurang dari 90° disebut **lancip**. Tepat 90° **siku-siku**. Lebih dari 90° **tumpul**." },
    { gbr: G(132, "Segitiga dengan sudut 60 derajat, 70 derajat, dan tanda tanya", `<path d="M40 112H280L150 14Z" fill="${MUDA}" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>` + T(150, 48, "?", { z: 20, f: "#C43C16" }) + T(78, 106, "60°", { f: "#10221F" }) + T(236, 106, "70°", { f: "#10221F" })), t: "Tiga sudut segitiga selalu berjumlah **180°**. Jadi ? = 180° − 60° − 70° = **50°**." },
    { gbr: jalur(["Garis lurus", "180°"], ["Segitiga", "180°"], ["Segi empat", "360°"]), t: "Tulis jumlah seluruhnya, lalu kurangi sudut yang sudah diketahui." }],
    ingat: [["Persegi", "4 sisi sama, 4 siku-siku"], ["Belah ketupat", "4 sisi sama, tanpa siku-siku"], ["Trapesium", "sepasang sisi sejajar"]] },
  { slug: "keliling-luas", mapel: M, judul: "Keliling dan luas", buka: "Pagar pakai keliling, rumput pakai luas.", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(118, "Persegi panjang 5 kali 3 dengan tepi tebal", `<rect x="85" y="10" width="150" height="90" fill="none" stroke="${MERAH}" stroke-width="7"/>` + T(160, 60, "5 + 3 + 5 + 3", { z: 15 }) + T(160, 115, "5 m", { z: 13 }) + T(258, 60, "3 m", { z: 13 })), t: "**Keliling** adalah panjang tepinya. Jalan memutar satu kali: 5 + 3 + 5 + 3 = **16 m**." },
    { gbr: G(118, "Persegi panjang berisi 15 petak", petak(85, 8, 5, 3, 30, "#9FE3C8") + T(160, 115, "5 petak × 3 baris", { z: 13 })), t: "**Luas** adalah banyak petak di dalamnya. 5 × 3 = **15 m²**." },
    { gbr: G(118, "Bangun gabungan dipotong menjadi dua persegi panjang", K(60, 48, 200, 56, "#9FE3C8", 0) + K(60, 8, 80, 40, KUNING, 0) + T(100, 33, "A", { f: "#10221F" }) + T(160, 82, "B", { f: "#10221F" })), t: "Bangunnya aneh? **Potong** menjadi bangun yang kamu kenal. Hitung satu per satu, lalu jumlahkan." }],
    ingat: [["Persegi panjang", "p × l"], ["Segitiga", "alas × tinggi : 2"], ["Jajargenjang", "alas × tinggi"], ["Trapesium", "jumlah sisi sejajar × tinggi : 2"]] },
  { slug: "volume", mapel: M, judul: "Volume dan bangun ruang", buka: "Berapa kubus kecil yang muat di dalam kotak?", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(118, "Satu lapis berisi 4 kali 3 kubus", susun(135, 26, 4, 3, 1, 24, HIJAU)), t: "Lihat **satu lapis** dulu. Isinya 4 × 3 = **12 kubus**." },
    { gbr: G(142, "Dua lapis berisi 24 kubus", susun(135, 50, 4, 3, 2, 24, BIRU)), t: "Ada 2 lapis. 12 × 2 = **24 kubus**. Jadi volume = panjang × lebar × tinggi." },
    { gbr: G(76, "Seribu sentimeter kubik sama dengan satu liter", pil(12, 22, 122, "1.000 cm³", MUDA) + T(160, 44, "=") + pil(186, 22, 122, "1 liter", KUNING)), t: "Soal air di bak: hitung cm³, lalu bagi 1.000 supaya menjadi **liter**." }],
    ingat: [["Balok", "p × l × t"], ["Kubus", "s × s × s"], ["1 dm³", "1 liter"], ["1 liter", "1.000 ml"]] },
  { slug: "satuan-waktu", mapel: M, judul: "Satuan, waktu, dan kecepatan", buka: "Samakan satuannya dulu, baru dihitung.", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(150, "Tangga satuan panjang dari km sampai mm", ["km", "hm", "dam", "m", "dm", "cm", "mm"].map((s, i) => `<path d="M${10 + 43 * i} ${20 + 17 * i}h43v${130 - 17 * i}h-43z" fill="${i % 2 ? KUNING : MUDA}" stroke="currentColor" stroke-width="1.5"/>` + T(31 + 43 * i, 37 + 17 * i, s, { z: 14, f: "#10221F" })).join("") + T(230, 30, "turun: × 10", { z: 14 })), t: "Turun satu anak tangga **dikali 10**. Naik satu anak tangga **dibagi 10**. Dari km ke m turun 3 kali: × 1.000." },
    { gbr: G(84, "Garis waktu dari 07.50 ke 08.00 lalu ke 08.35", `<path d="M30 44H290" stroke="currentColor" stroke-width="3"/>` + [30, 95, 290].map((x) => `<circle cx="${x}" cy="44" r="7" fill="${KUNING}" stroke="currentColor" stroke-width="2"/>`).join("") + T(34, 72, "07.50", { z: 14 }) + T(98, 72, "08.00", { z: 14 }) + T(284, 72, "08.35", { z: 14 }) + T(62, 28, "10 menit", { z: 12 }) + T(192, 28, "35 menit", { z: 13 })), t: "Hitung lama waktu dengan **melompat ke jam bulat**. 10 menit + 35 menit = **45 menit**." },
    { gbr: G(84, "Mobil menempuh 60 kilometer setiap jam selama 2 jam", `<path d="M20 48H300" stroke="currentColor" stroke-width="3"/>` + [20, 160, 300].map((x) => `<path d="M${x} 40v16" stroke="currentColor" stroke-width="3"/>`).join("") + pil(46, 6, 88, "60 km", MUDA) + pil(186, 6, 88, "60 km", MUDA) + T(90, 74, "1 jam", { z: 14 }) + T(230, 74, "1 jam", { z: 14 })), t: "60 km/jam artinya **60 km setiap 1 jam**. Selama 2 jam: 60 × 2 = **120 km**." }],
    ingat: [["1 jam", "60 menit, bukan 100"], ["0,5 jam", "30 menit"], ["Jarak", "kecepatan × waktu"], ["1 kg", "1.000 g"]] },
  { slug: "membaca-data", mapel: M, judul: "Membaca diagram, piktogram, dan tabel", buka: "Baca keterangannya dulu, baru angkanya.", latihan: "/app/latihan?m=mtk", langkah: [
    { gbr: G(136, "Diagram batang dengan garis bantu ke angka 30", [0, 10, 20, 30].map((v) => `<path d="M44 ${116 - 3.2 * v}H306" stroke="currentColor" opacity=".25"/>` + T(34, 121 - 3.2 * v, v, { a: "end", z: 13 })).join("") + [[20, "Sen"], [30, "Sel"], [10, "Rab"]].map(([v, l], i) => K(74 + 78 * i, 116 - 3.2 * (v as number), 42, 3.2 * (v as number), i === 1 ? KUNING : BIRU, 3) + T(95 + 78 * i, 132, l as string, { z: 13 })).join("") + `<path d="M44 20H152" stroke="${MERAH}" stroke-width="3" stroke-dasharray="6 4"/>`), t: "Dari puncak batang, **tarik garis ke kiri**. Hari Selasa sampai di angka **30**." },
    { gbr: G(90, "Dua setengah lingkaran, satu lingkaran bernilai 10", [0, 1].map((i) => `<circle cx="${40 + 48 * i}" cy="32" r="19" fill="${KUNING}"/>`).join("") + `<path d="M136 13a19 19 0 0 0 0 38z" fill="${KUNING}"/>` + T(230, 38, "= 25") + `<circle cx="40" cy="74" r="9" fill="${KUNING}"/>` + T(56, 79, "= 10 buah", { a: "start", z: 14 })), t: "Satu gambar bernilai 10, jadi setengah gambar bernilai **5**. Dua setengah gambar: 10 + 10 + 5 = **25**." },
    { gbr: jalur(["Selisih", "besar dikurangi kecil"], ["Jumlah", "tambahkan semua"], ["Persen", "bagian : seluruhnya × 100%"]), t: "Tulis angka di atas setiap batang. Setelah itu, lihat kata yang ditanyakan." }],
    ingat: [["1", "Baca judul dan satuannya"], ["2", "Baca nilai satu garis atau satu gambar"], ["3", "Tulis angkanya, baru jawab"]] },
  { slug: "informasi-tersurat", mapel: B, judul: "Mencari informasi di teks", buka: "Jawabannya tertulis di teks. Tinggal dicari.", latihan: "/app/latihan/informasi-tersurat/1/1", langkah: [
    { gbr: baca("Soal: Mengapa {tanaman Beni layu}?"), t: "Tandai **kata kunci** di dalam soal. Kata itu yang kamu cari di teks." },
    { gbr: baca("Beni menanam cabai. {Tanaman itu layu}. [Air menggenang di dalam pot.] Beni lalu melubangi potnya."), t: "Cari kata yang sama di teks. Baca **satu kalimat sebelum dan sesudahnya**." },
    { gbr: jalur(["✓", "Air menggenang di dalam pot"], ["✕", "Beni lupa menyiram (tidak ada di teks)"]), t: "Pilih jawaban yang **ada buktinya**. Jangan memakai kira-kira sendiri." }],
    ingat: [["Siapa", "cari nama"], ["Kapan", "cari hari, tanggal, jam"], ["Mengapa", "cari kata karena, sebab, akibatnya"]] },
  { slug: "ide-pokok", mapel: B, judul: "Ide pokok dan ikhtisar", buka: "Paragraf ini sebenarnya membahas apa?", latihan: "/app/latihan/ide-pokok-watak-dan-amanat/1/1", langkah: [
    { gbr: baca("{Kucing pandai menjaga kebersihan.} Ia menjilati bulunya. Ia mengubur kotorannya. Ia juga membersihkan kakinya."), t: "Cari kalimat yang **paling umum**. Kalimat lain biasanya hanya contoh." },
    { gbr: jalur(["Payung", "Kucing menjaga kebersihan"], ["Isi", "menjilati bulu"], ["Isi", "mengubur kotoran"], ["Isi", "membersihkan kaki"]), t: "Ide pokok seperti **payung**. Semua kalimat harus muat di bawahnya." },
    { gbr: jalur(["Paragraf 1", "satu inti"], ["Paragraf 2", "satu inti"], ["Digabung", "menjadi ikhtisar"]), t: "**Ikhtisar** adalah gabungan inti semua paragraf. Kalau hanya memuat satu paragraf, itu belum lengkap." }],
    ingat: [["Letaknya", "sering di awal, kadang di akhir"], ["Jebakan", "contoh kecil yang memang ada di teks"]] },
  { slug: "makna-kata", mapel: B, judul: "Makna kata dan ungkapan", buka: "\"Panjang tangan\" bukan tangan yang panjang.", latihan: "/app/latihan/makna-ungkapan/1/1", langkah: [
    { gbr: baca("Dina {berat hati} meninggalkan kampung. [Ia akan rindu pada neneknya.]"), t: "Jangan artikan kata demi kata. Baca **kalimat di sekitarnya** untuk mencari petunjuk." },
    { gbr: jalur(["Coba", "Dina enggan meninggalkan kampung"], ["Cocok?", "Ya, karena ia akan rindu"]), t: "**Ganti** ungkapan itu dengan pilihan jawaban. Kalau kalimatnya tetap masuk akal, itulah maknanya." },
    { gbr: baca("Nektar {adalah} cairan manis pada bunga.", "Pengikisan pantai {disebut} abrasi."), t: "Untuk **istilah**, cari kata \"adalah\", \"yaitu\", atau \"disebut\". Artinya ada di dekat kata itu." }],
    ingat: [["Rendah hati", "tidak sombong"], ["Panjang tangan", "suka mencuri"], ["Buah tangan", "oleh-oleh"], ["Kata umum dan khusus", "buah → mangga, apel"]] },
  { slug: "tokoh-amanat", mapel: B, judul: "Watak tokoh, perubahan, dan amanat", buka: "Lihat yang dilakukan tokoh, bukan yang kamu kira.", latihan: "/app/latihan/ide-pokok-watak-dan-amanat/1/1", langkah: [
    { gbr: baca("Rara menemukan dompet. {Ia mencari pemiliknya sampai sore.}"), t: "Watak terlihat dari **ucapan dan perbuatan**. Rara mengembalikan dompet, jadi ia **jujur**." },
    { gbr: jalur(["Awal", "Tono malas menyiram tanaman"], ["Kejadian", "Tanamannya hampir mati"], ["Akhir", "Tono menyiram setiap pagi"]), t: "Untuk **perubahan**, bandingkan awal dan akhir. Cari kejadian yang membuatnya berubah." },
    { gbr: jalur(["Akibat", "Tanaman hidup lagi karena dirawat"], ["Amanat", "Rawatlah tanggung jawabmu"]), t: "**Amanat** adalah pesan untuk pembaca. Lihat apa yang dipelajari tokoh di akhir cerita." }],
    ingat: [["Watak", "ada bukti perbuatannya"], ["Amanat", "berupa nasihat, bukan isi cerita"]] },
  { slug: "tabel-bagan", mapel: B, judul: "Mencocokkan teks dengan tabel dan bagan", buka: "Dua sumber dibaca bergantian.", latihan: "/app/latihan/kesesuaian-teks-dan-gambar/1/1", langkah: [
    { gbr: `<table class="mtabel"><tr><th>Hari</th><th>Kegiatan</th></tr><tr><td>Selasa</td><td>Lomba puisi</td></tr><tr class="on"><td>Rabu</td><td>Lomba bercerita</td></tr></table>`, t: "Baca **judul kolomnya** dulu. Lalu cari baris yang sesuai dengan soal." },
    { gbr: baca("Lomba bercerita diadakan {hari Rabu} di [aula].") , t: "Cocokkan satu per satu: **harinya**, tempatnya, jamnya. Satu saja berbeda berarti tidak sesuai." },
    { gbr: jalur(["1", "Cuci telur"], ["2", ". . . . ."], ["3", "Bungkus telur"]), t: "Kotak bagan kosong? Lihat langkah **sebelum dan sesudahnya**, lalu cari langkah di antaranya pada teks." }],
    ingat: [["Sesuai", "semua keterangan cocok"], ["Tidak sesuai", "ada satu saja yang berbeda"]] },
  { slug: "menanggapi-teks", mapel: B, judul: "Menanggapi teks", buka: "Hubungkan bacaan dengan kehidupanmu.", latihan: "/app/latihan/kaitan-dengan-kehidupan/1/1", langkah: [
    { gbr: baca("Ani meminjamkan payung kepada {teman yang kehujanan}."), t: "Sebutkan **inti perbuatannya** dulu: menolong teman yang sedang kesulitan." },
    { gbr: jalur(["✓", "Berbagi pensil dengan teman yang pensilnya patah"], ["✕", "Membeli payung baru untuk diri sendiri"]), t: "Cari perbuatan yang **intinya sama**, walaupun benda atau tempatnya berbeda." },
    { gbr: baca("{Jantungnya berdebar.} {Tangannya dingin.} Namanya belum juga dipanggil."), t: "Untuk **perasaan**, cari kata yang menggambarkan tubuh dan suasana. Contoh ini menunjukkan rasa cemas." }],
    ingat: [["Relevan", "intinya sama dengan bacaan"], ["Perasaan", "ada buktinya di teks"]] },
];
export const materiOleh = (slug: string) => MATERI.find((m) => m.slug === slug);

const BI: Record<string, string> = { "A.1": "makna-kata", "A.2": "informasi-tersurat", "A.3": "tabel-bagan", "A.4": "informasi-tersurat", "B.1": "tokoh-amanat", "B.2": "tokoh-amanat", "B.3": "makna-kata", "C.1": "menanggapi-teks", "C.2": "tabel-bagan", "C.3": "menanggapi-teks" };
// Materi yang paling dekat dengan sebuah soal, untuk tautan "Lihat penjelasan bergambar".
export function materiUntuk(b: { mapel: string; elemen: string; pertanyaan: string; pembahasan: string }): Materi | undefined {
  if (b.mapel !== M) {
    if (/Ide pokok|Ikhtisar/i.test(b.elemen)) return materiOleh("ide-pokok");
    if (/^C\.2/.test(b.elemen) && !/tabel|bagan|gambar|poster|diagram|denah/i.test(b.elemen)) return materiOleh("informasi-tersurat");
    return materiOleh(BI[b.elemen.slice(0, 3)] ?? "");
  }
  if (/Data/.test(b.elemen)) return materiOleh("membaca-data");
  const s = `${b.pertanyaan} ${b.pembahasan}`;
  if (/Bilangan/.test(b.elemen)) {
    const q = b.pertanyaan, pecahan = /\d\/\d/.test(q);
    if (!pecahan && /KPK|FPB|faktor/i.test(s)) return materiOleh("kpk-fpb");
    if (/diskon|persentase/i.test(q)) return materiOleh("persen-diskon");
    if (!/hasil dari|sama rata/i.test(q) && /urutan|senilai|nilainya|sederhana|membandingkan|terpanjang|tertinggi|garis bilangan|menunjukkan bilangan/i.test(q)) return materiOleh("pecahan-senilai");
    return materiOleh(pecahan ? "hitung-pecahan" : /\d%/.test(s) ? "persen-diskon" : "operasi-hitung");
  }
  return materiOleh(/volume|kubus|balok|dadu|jaring|cm³|dm³/i.test(s) ? "volume" : /sudut|belah ketupat|segitiga siku/i.test(s) && !/luas|keliling/i.test(s) ? "sudut-bangun" : /luas|keliling/i.test(s) ? "keliling-luas" : /km\/jam|menit|pukul|liter|\bkg\b|gram|\bdam\b|\bkm\b|detik|ons|kuintal|ton\b|\bcm\b/i.test(s) ? "satuan-waktu" : "sudut-bangun");
}

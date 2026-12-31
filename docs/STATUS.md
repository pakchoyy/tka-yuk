# STATUS TKA Yuk

**Stage:** 1 (Visual). Selesai, menunggu review visual pemilik. **Belum di-deploy** (aturan paket: tidak deploy tanpa perintah).

**Completed:**
- 1.1 Token desain di `src/tokens.ts` (teal `#087570`, kuning `#FFC94D`, tiga radius, mode terang dan gelap). Landing diselaraskan dari `#0F766E`
- 1.2 Kerangka aplikasi tanpa login dan tanpa JavaScript: bilah bawah di HP (Petualangan, Latihan, Tryout, Profil), rel samping di layar ≥900px, area aman perangkat berponi
- 1.3 Enam layar dengan data sintetis, semuanya berstrip "Contoh data": S01 Beranda anak, S02 Peta (+ tampilan Daftar), S03 Latihan, S04 Pembahasan, S05 Hasil, S06 Laporan guru. Tryout dan Profil hanya halaman "Belum dibuka"; `/app/indeks` mendaftar semua layar untuk review
- 1.4 Diagram pecahan sebagai SVG (teks angka di HTML, SVG hanya menggambar bagian pita)
- 1.5 Klaim landing dengan label "acuan latihan": "75 menit sama seperti TKA", "kisi-kisi resmi", dan nomor BSKAP dihapus atau diganti; aturan skor "semua pilihan harus tepat" kini diberi label "aturan skor latihan, bukan aturan skor resmi TKA"
- 1.6 Gambar base64 dipindah ke `public/img/` (Workers Static Assets), `src/shots.ts` dihapus
- Tambahan yang searah PRD §5: Google Fonts dihapus (font sistem), layar `/app/*` hanya tampil di alamat pratinjau (404 di `tka-yuk.web.id` kecuali `APP_PREVIEW=1`), selalu `noindex`, `Disallow` di robots, tidak masuk sitemap

**Files changed:**
- Baru: `src/tokens.ts`, `src/util.ts`, `src/landing.ts` (dipindah dari `index.ts`), `src/app/{data,pita,layout,screens}.ts`, `public/img/tka-gambar.webp`, `public/_headers`, `docs/tahap-1/*`
- Diubah: `src/index.ts` (rute saja), `wrangler.toml` (`[assets]`), `test/latihan.test.ts`, `docs/IMPLEMENTATION_BACKLOG.md`, `docs/SOURCE_AUDIT.md`
- Dihapus: `src/shots.ts` (164 KB base64), dua tangkapan layar yang tidak dirujuk (`tka-kategori`, `tka-nilai`)

**Checks actually run + results:**
- `npx tsc --noEmit`: lulus. `npm test`: **119 lulus, 0 gagal** (15 tes TKA Yuk, tadinya 2). Tes mencakup: gerbang pratinjau, label "Contoh data" di 12 rute, satu `h1`, tanpa `<script>`, tanpa sumber luar, bilah bawah (4 tab, satu `aria-current`), S04 (benar, salah, kosong, nilai tidak sah), radio S03, peta vs daftar, hitungan sesi dan kelas contoh dengan aritmetika terpisah, SVG pita, tidak ada blob base64 di `src/`, kontras 13 pasangan token (terang dan gelap)
- Uji mutasi: token `--pri` dirusak jadi `#67C4BE` → dua tes gagal; dikembalikan
- Browser (Chromium, 11 halaman × 6 lebar × terang/gelap = **132 kombinasi**): tanpa geser samping, tanpa teks <12px (terkecil 12,5px), label bilah bawah tidak terpotong di 320px, node peta tidak bertumpuk, konten terakhir tidak tertutup bilah, **semua target sentuh ≥44px**, **axe-core (WCAG 2.0/2.1/2.2 A dan AA + best-practice): 0 pelanggaran**
- Yang ditemukan lalu diperbaiki: strip "Contoh data" di luar landmark; label "Kunci" dan teks putih pada lingkaran hijau kurang kontras (mode gelap); tautan "Semua layar" 20px; tabel siswa menyempit di desktop; tombol "Semua layar" tidak sejajar; jarak daftar langkah; tautan merek landing 34px; judul footer landing loncat h2→h4
- Keyboard (S03): urutan Tab lewati-ke-isi → merek → Semua layar → radio (satu grup = satu perhentian) → petunjuk → Periksa → 4 tab; semua punya garis fokus ≥2px; panah memilih radio; Enter membuka petunjuk dan mengirim; kirim tanpa memilih ditahan; tautan "Lewati ke isi" memindahkan fokus ke `main`
- Reduced motion: normal 2 animasi berjalan dan transisi 0,15 dtk; `reduce` → 0 animasi, 0 transisi
- Performa (Slow 4G, CPU 4× lebih lambat, server lokal): **LCP 236–552 ms** (maks di landing, laptop), **CLS 0 di semua halaman**, TBT maks 47 ms. HTML layar aplikasi 13,5–19,4 KB (gzip 4,1–4,9 KB), 1 permintaan per layar, tanpa JS, tanpa font luar
- INP: tidak ada JavaScript. Satu-satunya interaksi di halaman adalah S03 (radio, petunjuk); perkiraan dengan CPU 4×: interaksi terlama **72–88 ms** (batas baik 200 ms). Ini perkiraan, bukan INP lapangan
- Bundel Worker (`wrangler deploy --dry-run`): **441,9 KiB (gzip 199,1) → 312,9 KiB (gzip 85,1)**, ditambah gambar 34 KiB sebagai aset terpisah

**Not tested:**
- Perangkat nyata (iPhone, Android), pembaca layar (VoiceOver, TalkBack, NVDA): hanya diperiksa otomatis (axe) dan lewat keyboard di Chromium
- Firefox dan Safari belum dijalankan. Pilihan jawaban memakai `:has()`; ada cadangan `@supports` yang menampilkan radio asli di peramban tanpa `:has()`, tetapi cadangan itu hanya diuji sebagai teks CSS, belum di peramban lama
- Lighthouse belum dijalankan; LCP/CLS di atas diukur sendiri lewat PerformanceObserver
- Ukuran dari tepi Cloudflare (belum deploy); alamat pratinjau `tka-yuk.pulsachoy.workers.dev` **masih menayangkan versi lama** (sebelum Tahap 1)
- `PREVIEW_LAYAR.html` dan `design-tokens.css` dari paket **tidak ada di kontainer**: warna utama dan aksen dari backlog, nilai lain (netral, radius, status) adalah pilihan saya (PROVISIONAL). Layar dirancang dari PRD dan backlog, jadi belum dibandingkan dengan tampilan yang Anda bayangkan
- Sumber resmi Pusmendik tidak diperiksa ulang di Tahap 1; durasi, nomor regulasi, dan aturan skor masih tanpa sumber primer (karena itu label "acuan latihan")

**Pending owner decisions (CONFIRMED / PROVISIONAL / BLOCKED):**
- CONFIRMED: label "acuan latihan" untuk durasi dan jumlah soal per paket (perintah pemilik, Tahap 1)
- PROVISIONAL: warna netral dan radius selain teal/kuning; font sistem sampai lisensi font dicek; nama lima lokasi peta (hanya dua misi bersifat nyata: `MATH-FRAC-01`, `INDO-EVIDENCE-01`); ambang contoh 60 dan 80; nama tab bilah bawah (mengikuti backlog)
- BLOCKED (tidak berubah): B02 pembayaran, B03 kredensial dan admin, B05 verifikasi primer durasi dan skoring, B06 jumlah bab; Workers Paid sebelum Tahap 3
- Butuh dari pemilik sebelum Tahap 2: penelaah pendidik untuk dua misi seed

**Known risks:**
1. Layar dibangun tanpa `PREVIEW_LAYAR.html`; bisa berbeda dari rancangan yang dimaksud
2. Landing masih mengarahkan tombol paket ke `cbt-yuk.web.id/latihan/...`; halaman itu (milik CBT Yuk, tidak diubah) masih menulis "BSKAP 47/H/AN/2025" dan "75 menit seperti TKA"
3. Kuota tulis D1 per akun Cloudflare (lihat ARCHITECTURE_PROPOSAL §6); Tahap 1 tidak menulis ke database
4. `public/_headers` menyimpan gambar 7 hari tanpa hash nama berkas; mengganti gambar bisa tertunda sampai 7 hari
5. 180 butir lama belum ditelaah pendidik; butir contoh S03/S04 berstatus DRAFT

**Next stage prompt:**
> Lanjut Tahap 2 saja (Belajar lengkap: impor dua misi seed `MATH-FRAC-01` dan `INDO-EVIDENCE-01` berstatus DRAFT, alur materi, contoh, latihan bertingkat petunjuk, independent check, hasil, tips, Buku Ulanganku lokal berlabel demo). Berhenti untuk review. Keputusan saya: [penelaah pendidik: …] [koreksi desain Tahap 1: …]


## Revisi visual Tahap 1: gaya buku cerita (menggantikan neo-brutalism)
Atas pilihan pemilik setelah melihat pratinjau 9 gaya dan ilustrasi peta buatannya. Token, CSS aplikasi, dan CSS landing ditulis ulang: kertas krem, kartu lembut berbayangan hangat, tombol teal "berlantai", jawaban terpilih kuning hangat, skor sebagai medali. Tanpa gradien sebagai gaya (hanya bayangan), tanpa kaca/glow, font sistem.
- **Peta Matematika bergambar:** `public/img/peta-matematika.webp` (640x799, 110 KB, dari ilustrasi pemilik; tulisan bawaan gambar dihapus dengan inpainting, label dan tautan dibuat dari HTML). Empat lokasi: Kampung Bilangan, Pulau Pecahan (berjalan), Gunung Geometri, Danau Data. Nama lokasi lain (Rumah Bukti, Menara Cerita) hanya di tampilan daftar. Misi contoh sekarang bernama Pulau Pecahan.
- **Tema warna utama:** Teal (bawaan), Ungu, Oranye, Biru. Dipilih di Profil, disimpan lewat cookie `tema` (tanpa JavaScript), diterapkan sebagai `data-tema` pada `<html>`. Kontras tiap tema dites di terang dan gelap. Landing tetap teal (di-cache publik).
- **Pemeriksaan:** 120 tes lolos; audit 132 kombinasi (11 halaman x 6 lebar x 2 mode) 0 masalah; axe 0 pelanggaran; target sentuh >= 44px.
- **Perlu diketahui:** hak pakai gambar (bila dibuat dengan AI) belum dikonfirmasi; gambar final sebaiknya dibuat tanpa tulisan dan dengan gaya seragam untuk semua lokasi. Peta Bahasa Indonesia belum ada. Belum dideploy, main tidak disentuh.

**Pratinjau:** dideploy ke https://tka-yuk.pulsachoy.workers.dev (versi 2d9a0ae3), atas perintah pemilik. Domain tka-yuk.web.id belum dihubungkan.


## Tahap 2: Belajar lengkap (selesai, menunggu review)
**Selesai:**
- Dua misi seed dengan kode paket desain: `MATH-FRAC-01` (Pulau Pecahan) dan `INDO-EVIDENCE-01` (Rumah Bukti, dengan teks bacaan). Semua butir berstatus **DRAFT, belum ditelaah pendidik**. File: `src/app/konten.ts`.
- Alur per misi, server-render tanpa JavaScript: ringkasan, materi, contoh dikerjakan, latihan 4 butir dengan petunjuk bertingkat (petunjuk 1, petunjuk 2, langkah), cek mandiri 3 butir baru tanpa petunjuk, hasil (skor latihan, per keterampilan, saran diulang dengan aturan sederhana di bawah 60%, tips). File: `src/app/misi.ts`, rute di `src/index.ts`.
- Jejak "mandiri" vs "dibantu" per butir (parameter `h`), dicatat di **Buku Ulanganku** (`/app/buku`): cookie di perangkat, tanpa akun, berlabel demo, bisa dihapus. File: `src/app/buku.ts`.
- Kunci jawaban hanya dipakai di server: halaman soal tidak memuat kunci, pembahasan, atau petunjuk tingkat berikutnya (dites).
- Skrip impor 180 butir lama menjadi seed berstatus DRAFT: `scripts/impor-butir-lama.ts` -> `seed/butir-lama.json` (90 Matematika, 90 Bahasa Indonesia; semua punya kunci, pembahasan, elemen, level). Tidak menulis ke database.
- Peta, beranda, dan daftar lokasi kini menautkan ke misi nyata.

**Pemeriksaan:** tsc bersih; 127 tes lolos (7 baru: kelengkapan konten, tanpa JS dan tanpa kebocoran kunci, petunjuk bertahap, periksa jawaban dan cookie, hitungan hasil, tautan peta, seed 180 butir); audit 264 kombinasi (24 halaman x 6 lebar x 2 mode): 0 masalah, axe 0 pelanggaran, target sentuh >= 44px.

**Belum / perlu diketahui:**
- **Penelaah pendidik belum ada**: seluruh butir (6 latihan, 6 cek mandiri, 180 butir lama) masih DRAFT. Jangan diterbitkan sebagai konten resmi sebelum ditelaah.
- Buku Ulanganku di cookie (maks 30 catatan): hanya di satu perangkat, hilang bila data situs dihapus. Sinkron antarperangkat menunggu Tahap 3.
- Tidak ada penghitung waktu, akun, atau skor TKA di tahap ini. Hanya "skor latihan".
- Belum dideploy; main tidak disentuh. Pratinjau workers.dev masih versi Tahap 1.
- Belum diuji di perangkat nyata atau pembaca layar.

**Next stage prompt:**
> Lanjut Tahap 3 saja (Akun dan progres: D1 `tka-yuk` + migrasi, Google OIDC, sesi, peran, profil anak, sinkron progres). Syarat: Workers Paid aktif dan kredensial Google tersedia. Berhenti untuk review. Keputusan saya: [penelaah pendidik: …] [Workers Paid: …] [koreksi Tahap 2: …]

**Rancangan Tahap 3:** lihat `docs/TAHAP3_RANCANGAN.md` (skema, alur login, anggaran tulis, syarat dari pemilik).

## Tahap 3 (sebagian): kerangka akun, belum aktif
Dikerjakan tanpa database sungguhan; semua diuji dengan D1 palsu (`test/fake-d1.ts`, node:sqlite) dari berkas migrasi yang sama.
- Ada: migrasi `db/migrations/0001_akun.sql` + `.down.sql` (dites naik dan turun); sesi (hanya hash SHA-256 token disimpan, cookie HttpOnly, perpanjang paling sekali per jam); repositori profil anak (maksimal 5 per wali, atomik, dites dengan 8 permintaan bersamaan); kiriman ringkasan `POST /app/progres` (idempoten, langkah hanya maju, skor terbaru, validasi ketat, sakelar `SYNC_ENABLED=0`); impor catatan tamu atas konfirmasi; keluar dan keluar dari semua perangkat; hapus profil (30 hari lalu dibersihkan permanen); CSRF + cek Origin di semua POST.
- Belum ada: login Google (`/auth/google` menjawab 501 "belum diaktifkan"), D1 `tka-yuk` (belum dibuat dan belum di-bind di `wrangler.toml`), klien JavaScript penyimpanan lokal dan pengiriman ringkasan, kebijakan privasi. Tanpa binding DB, semua rute akun menjawab ramah (503 atau pesan "Akun belum aktif"), jadi pratinjau yang sekarang tayang tidak berubah perilakunya.
- `/auth/dev` (masuk uji coba) hanya hidup bila `DEV_LOGIN=1`; tidak boleh pernah diatur di produksi.
- Temuan: token Cloudflare yang tersedia di sesi ini ditolak API D1 (`Authentication error 10000` pada `wrangler d1 list`): izin **D1 Edit** belum ada pada token itu.
- Tes: 138 lulus (11 tes akun baru). Belum di-deploy.

## Tahap 3 langkah 2: simpan lokal dan kirim ringkasan
- `public/js/sinkron.js`: antrean di IndexedDB (cadangan localStorage), kirim ke `/app/progres` saat misi selesai atau paling cepat 5 menit sekali; gagal karena kuota/sakelar darurat ditunda sehari.
- Hanya dimuat bila wali masuk dan memilih profil anak; hanya catatan sejak profil dipilih yang dikirim (catatan tamu tetap lewat impor dengan konfirmasi).
- Baru: tombol "Pakai" di Profil, `POST /app/anak/:id/pakai`, `GET /app/sinkron`.
- Diuji: `npm test` 35 lulus, tsc bersih, uji Chromium + D1 lokal lebar 320 (2 catatan dan skor masuk database, tanpa lebar berlebih).
- Belum: audit tampilan penuh layar akun; D1 sungguhan (jaringan sesi memblokir api.cloudflare.com).

## Tahap 3 langkah 3: audit layar akun
- Layar tamu, masuk, Google (belum aktif), profil kosong, profil penuh (5 anak, nama panjang), impor tamu: 6 lebar (320-1280) x terang/gelap, axe, target sentuh 44px.
- Ditemukan: profil penuh dan impor melebar di HP karena nama panjang tanpa spasi; diperbaiki. Hasil akhir 72 kombinasi, 0 masalah.
- Diuji dengan D1 lokal; D1 sungguhan belum (token Cloudflare belum punya akses akun).

## Tahap 3 langkah 4: login Google (kode siap, belum aktif)
- `src/auth/google.ts`: OIDC kode otorisasi + PKCE + state + nonce, tanpa pustaka; klaim token diperiksa (penerbit, audiens, kedaluwarsa, nonce, email terverifikasi).
- Aktif hanya bila D1 terpasang dan secret `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` diisi; tanpa itu `/auth/google` tetap 501.
- Diuji dengan jawaban Google tiruan (36 tes lulus, tsc bersih). Belum dicoba dengan Google sungguhan.
- Belum: batas laju per IP, kebijakan privasi (wajib sebelum dibuka untuk umum).

## D1 `tka-yuk` dibuat
- Region APAC, di-bind di `wrangler.toml` sebagai `DB`, migrasi `0001_akun` sudah dijalankan (remote). `cbt-yuk` tidak disentuh.
- Belum di-deploy. Deploy berikutnya membuat fitur akun terlihat di pratinjau.

## Tampilan: selalu terang, ada sakelar Gelap (belum di-deploy)
- Tidak lagi mengikuti mode gelap perangkat. Pilihan Terang/Gelap di Profil, disimpan di cookie `mode` (perintah pemilik).
- Alamat uji `tka-yuk.pulsachoy.workers.dev` sudah punya akun dan login Google, tetapi belum memuat perubahan tampilan ini.

## Tahap 3: penutup (menunggu review, belum di-deploy)
- Pembatas login 10 per menit per IP (binding `BATAS_MASUK`), halaman `/privasi` berstatus DRAF, cron harian penghapus permanen profil terhapus.
- Tampilan terang sudah di-deploy ke alamat uji.
- Belum: kontak di kebijakan privasi, hapus akun wali, tes progres dengan profil anak sungguhan (database: 1 wali, 0 anak saat terakhir dicek).

## Tahap 4: Tryout (menunggu review, belum di-deploy)
- 6 paket x 30 soal (dari `seed/butir-lama.json`, semua DRAFT), 75 menit (usulan, disetujui pemilik; bukan blueprint resmi, B05 belum terverifikasi).
- Waktu dan nilai di server; jawaban tersimpan tiap pindah soal; kirim sekali jalan; lewat waktu dinilai otomatis; hasil per elemen + pembahasan. Perlu wali masuk + profil anak.
- Diuji: `npm test` 40 lulus, tsc bersih, D1 lokal + Chromium: 180 soal di lebar 320 tanpa melebar, axe pada sebagian layar tanpa pelanggaran. Audit penuh semua lebar dan mode gelap belum.
- **Saat deploy:** jalankan dulu `wrangler d1 execute tka-yuk --remote --file db/migrations/0002_tryout.sql`.

## Label DRAFT dan "Contoh data" (keputusan pemilik)
- Dihilangkan dari layar sungguhan (misi, buku, akun, tryout, guru). Konten tetap belum ditelaah pendidik; keterangan "latihan, bukan TKA resmi" dipertahankan. Layar rancangan berdata karangan tetap berlabel.

## Tahap 5: Guru (menunggu review, belum di-deploy)
- Kelas + kode 8 huruf; wali memasukkan kode dan menyetujui; guru melihat nama panggilan, progres misi, skor tryout saja. Wali bisa keluar, guru bisa mengeluarkan/hapus kelas.
- Siapa pun yang masuk bisa membuat kelas (tanpa verifikasi guru).
- Belum dibuat dari backlog: tugas untuk kelas, kode anak buatan guru, token penautan sekali pakai.
- Diuji: 41 tes lulus, tsc bersih, 30 kombinasi tampilan (320/768/1280, terang/gelap, axe) 0 masalah.
- **Saat deploy:** jalankan juga `0003_guru.sql`.

## Tahap 6: Admin (menunggu review, belum di-deploy)
- Lapor soal dari halaman soal/pembahasan tryout; panel `/app/admin`: laporan, ubah/sembunyikan 180 soal tryout (versi baru, percobaan lama tidak berubah), tangguhkan akun, catatan audit.
- Admin ditentukan secret `ADMIN_EMAILS` (alamatnya tidak disimpan di repo).
- Belum: draf/tinjau sebelum terbit, regrade, ubah isi dua misi, pengaturan akses gratis.
- Diuji: 43 tes lulus, tsc bersih, 30 kombinasi tampilan 0 masalah.
- **Saat deploy:** migrasi `0002`, `0003`, `0004` (remote), lalu secret `ADMIN_EMAILS`.

## Tahap 7: Pembayaran manual (MATI bawaan, belum di-deploy)
- Panel `/app/admin/bayar`: nyala/mati, harga, lama aktif, cara bayar, paket terbuka (bawaan Matematika 1 dan Bahasa Indonesia 1; harga bawaan Rp25.000 / 180 hari, bisa diubah), aktifkan/cabut akses per email.
- Yang dikunci hanya paket tryout; misi tetap terbuka. Tanpa penyedia pembayaran atau webhook.
- Diuji: 44 tes lulus, tsc bersih, 48 kombinasi tampilan 0 masalah.
- **Saat deploy:** migrasi `0002` sampai `0005`, secret `ADMIN_EMAILS`.
- Sebelum menyalakan pembayaran: syarat pengembalian dana dan kebijakan privasi final; soal masih belum ditelaah guru.

## Tahap 8: Diskusi, cetak PDF, sertifikat (belum di-deploy)
- Diskusi khusus akun masuk (lapor, hapus milik sendiri, moderasi admin); lembar cetak soal + pembahasan (PDF lewat peramban); sertifikat latihan dengan QR dan halaman `/cek/:kode` minimal. Ketergantungan baru: `qrcode-generator`.
- Diuji: 45 tes lulus, tsc bersih, tampilan diskusi dan sertifikat 12 kombinasi 0 masalah.
- **Saat deploy:** migrasi `0002` sampai `0006`, secret `ADMIN_EMAILS`.

## Deploy ke alamat uji (perintah pemilik)
- Migrasi `0002`–`0006` diterapkan ke D1 `tka-yuk`, secret `ADMIN_EMAILS` dipasang, Tahap 3–8 tayang di `tka-yuk.pulsachoy.workers.dev`. Domain resmi belum disambungkan, pembayaran MATI.
- Dicek dari luar: halaman publik 200, halaman akun meminta masuk, `/app/admin` 404 tanpa masuk, `/auth/google` mengarah ke Google. Fitur setelah masuk belum dicoba di situs sungguhan.

## Lepas dari CBT Yuk + perapian UI/UX (sudah tayang di alamat uji; tryout tamu dicoba langsung di sana)
- Tidak ada lagi tautan atau penyebutan CBT Yuk di halaman. Tombol paket membuka `/app/tryout/<paket>` di situs ini; tryout bisa tanpa daftar (cookie perangkat, tanpa tulisan D1), hasil tersimpan bila wali masuk.
- Layar rancangan berdata contoh dihapus. Beranda, Peta, Latihan memakai progres akun atau catatan perangkat. `/app` kini terbuka juga di domain utama (tetap noindex); `LATIHAN_BASE` dan `APP_PREVIEW` dihapus.
- Soal tryout: sisa waktu selalu terlihat, menu bawah disembunyikan, daftar nomor dilipat, tombol simpan dan keluar. Klaim halaman depan disesuaikan dengan fitur yang ada.
- Diperiksa: 320/390/768/1280 px, terang dan gelap, axe.

## Halaman depan diringkas + bahasa orang tua dan guru (tayang di alamat uji)
- Dihapus dari halaman depan: kotak angka, "Cara kerja", daftar keunggulan, 2 pertanyaan. Ditambah kartu "Untuk orang tua" dan "Untuk guru" berisi 3 langkah.
- Istilah diganti: cek mandiri = kuis akhir, Buku Ulanganku = Catatan latihan, elemen/keterampilan = materi/bagian, butir = soal, dibantu = memakai petunjuk, wali = orang tua.
- `/masuk?ke=guru` membawa guru ke halaman kelas setelah masuk. Pengguna yang sudah masuk tidak melihat halaman masuk lagi.
- Diperiksa: depan, masuk, latihan, misi, guru, profil di 320/390/768/1280 px, terang dan gelap, axe: 0 masalah. Belum diuji ke orang tua atau guru sungguhan.

## Soal disesuaikan dengan kerangka TKA SD (sudah tayang di alamat uji)
- 7 soal Matematika diganti, 14 teks Bahasa Indonesia ditulis ulang, Geometri dan Pengukuran digabung. Kunci dan bentuk soal per nomor tidak berubah. Rincian di `docs/SOURCE_AUDIT.md` §7.
- Uji: 41 tes lulus, tsc bersih, gambar baru dicek di lebar 390 px dan tidak melebar di 320 px (halaman uji lepas, bukan aplikasi penuh).

## Halaman depan: revisi petualangan sesuai naskah pemilik (sudah tayang di alamat uji)
- Urutan: pembuka dengan dunia petualangan, satu misi, cara belajar, tryout, orang tua dan guru, Gratis dan Pro, acuan materi, tanya jawab.
- Gambar `src/img/dunia.webp` (640x616) turunan `public/img/peta-matematika.webp`: bekas tulisan buram dan papan pecahan dihapus. Ikut Worker lewat aturan Data dan disajikan di `/img/dunia.webp`, karena unggah aset baru dari sesi ini ditolak.
- Label misi pertama memakai Pulau Pecahan, bukan Kampung Bilangan, karena misi Kampung Bilangan belum ada.
- Keterangan Gratis/Pro mengikuti pengaturan admin (pembayaran tetap mati).
- Kata "gratis" dipakai di isi halaman atas permintaan pemilik; judul dan deskripsi mesin pencari tetap tanpa kata itu.
- Uji lokal: 320/360/390/430/768/1280 px tidak melebar, axe 0 pelanggaran, 7 tautan benar, tryout tamu sampai hasil, misi tamu terbuka, CLS 0, 41 tes lulus. Belum diuji: login Google sungguhan dan HP fisik.

## Halaman depan: bagian bawah dibuat lebih hidup (sudah tayang di alamat uji)
- Masukan pemilik: tampilan jadi polos. Misi kini kartu bergambar, cara belajar jalur bernomor di latar teal, tryout dan orang tua/guru berblok warna dengan ikon, kaki halaman berpemandangan kampung.
- Gambar `src/img/tempat.webp` adalah potongan peta lama untuk tempat yang sedang disiapkan.
- Rasa sentuh HP: tanpa kilatan abu-abu, tombol merespons saat ditekan, label tombol tidak terseleksi, jarak aman layar berponi.
- Uji lokal: 320/360/390/430/768/1280 px tidak melebar, axe 0 pelanggaran, 7 tautan benar, tryout tamu sampai hasil, CLS 0, 41 tes lulus. Belum diuji di HP fisik.

## Ikon final TKA Yuk (sudah tayang di alamat uji)
- Ikon buku tersenyum kiriman pemilik dipasang apa adanya di `src/icons`, disajikan di `/icons/*` lewat `src/ikon.ts`. `favicon.ico` dibungkus dari PNG 16/32/48 karena berkas aslinya tidak ikut terunggah.
- Proyek belum punya manifest, jadi dibuat `/manifest.webmanifest` (id dan start_url `/app`, scope `/`, standalone, ikon any dan maskable terpisah). Tidak ada service worker, dan tidak ditambahkan.
- Alamat lama `/icon.svg` dialihkan ke ikon baru. Logo di kepala dan kaki halaman memakai ikon yang sama.
- Uji lokal: semua ikon 200 dengan jenis dan ukuran benar, manifest terbaca Chromium tanpa galat pemasangan, 41 tes lulus. Belum diuji: pemasangan di Android dan iPhone sungguhan.

## Header, menu, dan mode gelap menyeluruh (sudah tayang di alamat uji)
- `src/kepala.ts`: kepala bersama untuk halaman depan dan aplikasi. Lettering SVG asli tanpa font, kapsul kuning dihapus, "Yuk" versi kalem atas masukan pemilik.
- Kontrol: akun (ikon + "Masuk", atau inisial ke Profil) dan menu. Isi menu hanya Mode gelap, Diskusi & Bantuan, Instal aplikasi, Akses Pro.
- Mode gelap berlaku juga di `/`, `/masuk`, `/privasi`; dibaca server dari cookie `mode`, jadi tanpa kilatan. Bawaan tetap terang. Halaman depan kini `private, no-cache` karena memuat status akun.
- `/masuk?ke=` memakai daftar tetap (guru, diskusi, paket). `/app/paket` selalu punya penjelasan; cara bayar hanya tampil untuk pendamping yang sudah masuk, dan pembayaran tetap mati.
- Instal: `navigator.install` lalu `beforeinstallprompt`, hanya dari ketukan; selain itu langkah manual. Manifest tidak diubah, tidak ada service worker.
- Uji lokal: 42 tes, tsc bersih, axe 0 pada 8 halaman di 320/360/390/430/1280 terang dan gelap, menu (fokus, Escape, klik luar, gulir), kembali setelah masuk, tema bertahan. Skenario instal memakai peristiwa tiruan; belum dicoba di HP sungguhan. Login Google sungguhan belum diuji ulang.
- Setelah tayang: tombol instal diam bila `navigator.install` tidak memunculkan jendela; kini langkah manual muncul setelah 2,5 detik.

## Logo dan ikon warna teal (sudah tayang di alamat uji)
- Semua berkas `src/icons/` dibuat ulang dari gambar teal kiriman pemilik (hanya potong dan ubah ukuran). Favicon 16/32/48 dipotong lebih rapat. Versi ikon naik ke `?v=2`. Manifest (id, scope, start_url) tetap.
- Uji lokal: semua ikon terbuka, manifest tanpa galat, 42 tes, tsc bersih. Belum dicoba dipasang di HP sungguhan.

## Tulisan merek "TKA Yuk" baru (sudah tayang di alamat uji)
- Pilihan pemilik: huruf A (Baloo 2, SIL OFL 1.1), variasi A2 yang dikembangkan. Dipasang sebagai garis luar SVG di `src/kepala.ts`, tanpa memuat font.
- "TKA" teal tua, "Yuk" oranye bergoyang. Kontras "Yuk" di krem 3,86 (tulisan logo besar), di gelap 9,59.
- Uji lokal: 42 tes, tsc bersih, header 320 sampai 1280 terang dan gelap tanpa tabrakan, axe 0.

## Slide gambar, tombol ajakan, hamburger, dan footer ringkas (sudah tayang di alamat uji, migrasi 0007 diterapkan)
- Slide halaman depan diatur di `/app/admin/slide` (maks 6): tambah, ubah, urutkan, sembunyikan, hapus, dan pilih tujuan dari daftar tetap. Foto dikecilkan di perangkat admin; server membatasi 900 KB dan membaca jenis dari isi berkas. Gambar disimpan di D1.
- **Perlu migrasi `0007_slide.sql` saat deploy.** Tanpa tabel itu halaman depan tetap jalan dengan gambar bawaan.
- "Mulai petualangan" ke `/masuk?ke=peta` (ada "Coba dulu tanpa masuk"); yang sudah masuk langsung ke peta. "Langsung tryout" tetap tanpa daftar.
- Hamburger tanpa tulisan dan lebih kecil, area sentuh tetap 44 px. Footer tinggal merek, 3 tautan, dan satu baris hak cipta.
- Uji lokal: 43 tes, tsc bersih, axe 0, 320 sampai 1280 terang dan gelap, unggah dua foto lewat halaman admin.

## Prototipe Misi 1 Kampung Bilangan "Tiga Keranjang Apel" (sudah tayang di alamat uji)
- Peta Matematika SVG dengan 5 lokasi (Pasar Ukur baru), zoom ke kampung, penjelasan, 3 latihan, hasil, kembali ke peta. Kode di `src/kampung/`.
- Kunci di server. Progres memakai catatan cookie yang sama dengan misi lain; percobaan pertama (`m`) terpisah dari berhasil setelah mencoba lagi (`d`).
- Sekalian diperbaiki: cookie catatan dipangkas agar tidak melewati batas peramban (~4 KB).
- Peta dan misi kini memakai JavaScript (`/js/kampung.js`). Halaman depan belum diubah.
- Uji lokal: 45 tes, tsc bersih, alur penuh di 390, peta dan latihan di 320/360/430/1280, reduced motion, refresh. Belum diuji di HP sungguhan dan belum dengan akun Google.
- Aset yang belum ada: ilustrasi peta final tanpa tulisan (potret 4:5, min 1200x1500) dan latar kampung (min 1200x400). SVG sementara dipakai.

## Menu ringkas, diskusi gaya obrolan, efek tekan, catatan sumber (sudah tayang di alamat uji)
- Menu jadi panel kecil di kanan atas: Beranda, Mode gelap, Diskusi & Bantuan, Grup WA dukungan, Instal aplikasi, Akses Pro.
- Tautan grup WhatsApp diganti ke grup dukungan baru (menu dan footer).
- Efek kotak saat ditekan dihapus (sorotan peramban dan latar kotak di header/menu); diganti redup sebentar.
- Diskusi tampil seperti obrolan grup: semua anggota membaca pesan yang sama, terbaru di bawah, pesan sendiri di kanan.
- Catatan di halaman depan menyebut acuan kerangka Pusmendik, tetap jelas bukan soal resmi.
- Uji: 45 tes, tsc bersih; dua akun uji saling melihat pesan di ukuran HP.

## Aturan baru dari pemilik (22 Des 2026)
- Setiap perubahan yang lolos tes **langsung di-deploy ke alamat uji** `tka-yuk.pulsachoy.workers.dev`, tanpa menunggu persetujuan. Ini menggantikan aturan "jangan deploy tanpa perintah" untuk alamat uji.
- Yang tetap perlu izin pemilik: domain resmi, pembayaran, AI, perubahan database yang menghapus data, dan apa pun yang menyentuh CBT Yuk.

## Halaman depan dirapikan, domain resmi tersambung (tayang)
- "Coba satu misi" dihapus; gambaran misi pindah ke slide di gambar atas (Pulau Pecahan, Kampung Bilangan) bersama slide dari admin.
- Paket tryout jadi baris bernomor dengan "30 soal · 75 menit". Kartu orang tua dan guru diringkas.
- Menu tanpa tanda panah, jarak antar baris lebih rapat.
- `tka-yuk.web.id` aktif di Cloudflare dan dipasang di `wrangler.toml` sebagai custom domain.

## Slide otomatis, stabilo, kartu orang tua/guru, footer (tayang)
- Slide halaman depan berputar tiap 5 detik, ada panah kiri/kanan; berhenti begitu digeser atau ditekan. Tidak berputar bila pengguna memilih kurangi gerakan.
- Stabilo kuning pada "materinya" dan judul langkah "Cara belajarnya".
- Kartu orang tua dan guru: teks diperjelas, tombol berwarna dengan panah.
- Footer: "Bukan soal resmi TKA" dihapus (sudah ada di catatan atas), "pak.choyy" menuju TikTok.

## Tryout layar penuh ala ujian, halaman depan dan profil dirapikan (tayang)
- Layar soal tryout tanpa header dan tab: bilah atas (paket, nomor, sisa waktu, daftar soal), ukuran tulisan A/A/A, tombol bawah Kembali / Ragu-ragu / Lanjut (soal terakhir: Selesai). Ragu-ragu dan ukuran tulisan disimpan di perangkat (localStorage); jawaban tetap di server.
- Daftar tryout dikelompokkan per mapel (Bahasa Indonesia dulu), ditambah kartu "Survei karakter dan lingkungan belajar: segera hadir". Teks: "Soal latihan disusun mengacu pada kisi-kisi TKA SD dari Pusmendik."
- Halaman depan: garis bawah oranye pada "Jelajahi", titik slide lebih kecil, bagian Gratis dan Pro dihapus, orang tua/guru dijelaskan per langkah, tanya jawab dengan tombol grup WA dan "Sampaikan ke pengembang" (WA 0815701005745).
- Profil: kartu "Mulai dari sini" (4 langkah), pilihan terang/gelap dipindah ke menu saja, tombol keluar di paling bawah, "Tanya dan diskusi" untuk siapa saja.
- Latihan: kartu berwarna per mapel dengan ikon.
- Lanjutan: tombol bawah sama lebar (Kembali / Ragu-ragu / Lanjut); celah di atas bilah dihapus. Layar penuh sungguhan: ajakan "Kerjakan dengan layar penuh?" + tombol di bilah atas (Fullscreen API). Pindah soal memakai fetch lalu mengganti isi halaman, jadi layar penuh tidak lepas; tanpa JavaScript tetap jalan seperti biasa. iPhone Safari tidak mendukung layar penuh untuk halaman web.
- Pojok kanan bilah soal: satu tombol berlabel "Daftar" (putih). Tombol layar penuh dipindah ke dalam panel Daftar soal.
- Tombol pojok kanan diganti nama jadi "Nomor soal" (permintaan pemilik: "Daftar" membingungkan).

## Footer, halaman masuk per peran, tryout tamu fokus (tayang)
- Footer: Tentang, Ketentuan pengguna (DRAF), Privasi. Grup WhatsApp dan TikTok dihapus dari footer (pak.choyy tetap ke TikTok).
- Halaman /tentang dan /ketentuan baru, tanpa tab bawah, dengan tautan kembali ke halaman depan; /privasi juga.
- /masuk: dua kartu "Orang tua" dan "Guru", masing-masing tombol Google sendiri (/auth/google?ke=ortu|guru menentukan tujuan setelah masuk).
- Tamu di tryout (daftar, mulai, kirim, hasil) tanpa tab Petualangan/Latihan/Profil; ada tautan "Halaman depan". Halaman mulai tryout berwarna per mapel dengan ikon.
- Keterangan "Mulai petualangan": "Belajar materi lewat misi". Grup WA: "Diskusi, kritik, dan saran".

## Hasil tryout lebih mudah dibaca, ringkasan kemajuan, 6 warna (tayang)
- Hasil tryout: "Perlu dipelajari lagi" jadi label berwarna (tanpa kode A.3 dst., urut dari nilai terendah). Pembahasan per soal: tanda benar/salah, pilihan berwarna (Kunci hijau, Jawabanmu merah), kotak "Pembahasan" dan kotak "Tips (bukan soal)" terpisah.
- Profil: ringkasan "Kemajuan" (misi selesai, tryout selesai, skor tertinggi, skor terakhir) untuk anak yang dipakai atau perangkat tamu.
- Cookie tryout tamu pindah ke path /app (cookie lama di /app/tryout dihapus saat ditulis ulang) supaya ringkasan bisa membacanya.
- Warna aplikasi: ditambah Hijau dan Merah muda (6 pilihan), kontras dicek tes.

## Dasbor, lapor kendala di web, analisis guru, tryout langsung layar penuh (tayang)
- Menu bawah 5 tab: Dasbor (/app: ringkasan kemajuan, misi berikutnya, peta, pintasan), Petualangan (/app/peta, ada petanya), Latihan, Tryout, Profil. Ringkasan dipindah dari Profil ke Dasbor.
- Profil anak dipilih otomatis bila wali punya profil tapi pilihannya hilang (mis. setelah masuk ulang); dulu tryout meminta "Pilih profil anak".
- Diskusi punya dua ruang: "Tanya jawab" dan "Lapor kendala". Kendala bisa dibaca semua pengguna; pesan admin berlabel "Pengembang". Migrasi 0008 (tambah kolom posts.ruang, tidak menghapus data) diterapkan ke D1 tka-yuk. Kartu "Sampaikan ke pengembang" di halaman depan kini ke ruang kendala, bukan WhatsApp.
- Guru: langkah 3 "Pantau kemajuan siswa dan lihat materi yang perlu diperdalam". Halaman kelas menampilkan materi lemah (< 60%) gabungan semua tryout siswa, dan per siswa.
- Tryout: "Mulai sekarang" / "Lanjutkan" langsung masuk layar penuh lalu memuat soal tanpa muat ulang (Fullscreen API butuh sentuhan pengguna). iPhone Safari tetap tidak mendukung.
- Kartu Akun: avatar, nama, email, tombol Keluar merah. Warna aplikasi: "Merah muda" jadi "Pink", tata 2 kolom rata.

## Tab Latihan jadi latihan soal per materi (tayang)
- /app/latihan: 13 materi (Matematika: Bilangan, Geometri dan Pengukuran, Data; Bahasa Indonesia: 10 kelompok subkompetensi A.1–C.3), soal dari bank tryout (180 soal, perbaikan admin ikut, soal tersembunyi tidak muncul).
- Satu soal per halaman, tanpa waktu; "Periksa jawaban" dinilai di server (GET, tanpa menyimpan data), lalu tampil Benar/Belum tepat, kunci, pembahasan, dan Tips (bukan soal). Kunci dan pembahasan tidak ada di halaman sebelum menjawab (dites).
- Urutan materi: nilai tryout terendah di atas (anak yang dipakai, atau perangkat tamu); tanpa riwayat, urutan bawaan.
- Daftar misi lama di tab Latihan dihapus; materi tetap di Petualangan.

## Tryout dan Latihan ditata ulang (tayang)
- Tryout: paket jadi kotak berwarna 3 kolom (nomor, jumlah soal, waktu atau skor terakhir, tombol Mulai/Lanjutkan/Ulangi). Kotak kuning besar diganti kalimat pendek; jarak antarbagian 20px.
- Latihan: pilih mapel (Bahasa Indonesia | Matematika) → Bab → sub-bab → Latihan 1, 2, 3 … (sekitar 5 soal, dibagi rata). BI: 3 bab (Menemukan informasi, Memahami isi teks, Menilai dan menanggapi teks) dengan 10 sub-bab; Matematika: 3 bab (Bilangan, Geometri dan Pengukuran, Data) tanpa sub-bab karena data soal tidak punya sub-materi.
- Bilah kemajuan per soal; selesai → "Lanjut ke Latihan berikutnya". Nilai terbaik tiap latihan disimpan di cookie perangkat (lt) dan tampil sebagai "✓ 4 dari 5".
- Tautan lama /app/latihan/:materi/:n dialihkan ke Latihan 1.

## Peta /app/peta pakai gambar final (sudah tayang, perintah pemilik)
- Latar: `public/img/peta-mtk.webp` dan `public/img/peta-bi.webp` (724×2172, dari gambar pemilik, tidak diubah). Thumbnail Dasbor tetap `peta-matematika.webp`.
- Pilihan peta: Matematika (`/app/peta`), Bahasa Indonesia (`?mapel=bi`), Semua materi (`?lihat=daftar`, daftar per mapel, bisa dengan keyboard).
- Matematika 5 lokasi (Kampung Bilangan, Pulau Pecahan, Gunung Geometri, Pasar Ukur, Danau Data). BI 3 lokasi (Rumah Bukti, Menara Cerita, Balai Pendapat; Balai Pendapat hanya tampil di peta sebagai "Segera hadir").
- Lokasi tanpa materi berupa `<button>` tanpa Mulai ("Materi belum tersedia"). Penanda min 44×44 px, aria-label berisi urutan, nama, dan status.
- Posisi awal di lokasi 1 (bawah); posisi gulir disimpan per mapel (localStorage), kembali saat refresh/back. Gambar gagal: pesan + penanda tetap. prefers-reduced-motion: tanpa animasi.
- Bahan `Panduan_Penanda.json` dan `Prompt_Claude_Peta_Final.txt` tidak ada di repo/sesi; posisi penanda ditaksir dari gambar.
- Cek: 46 tes lulus, tsc bersih; Playwright 360/390/430/1280: tanpa tumpang tindih, tanpa geser samping, 0 galat skrip.
- Deploy: unggah aset baru ke Cloudflare ditolak 401 (header otorisasi unggahan aset tertimpa token dari proxy). Dua gambar peta dipindah ke `src/img` dan dilayani lewat Worker (aturan Data, sama seperti `dunia.webp`). Alamat `/img/peta-mtk.webp` dan `/img/peta-bi.webp` tetap.
- Cek langsung di tka-yuk.web.id (390 px): kedua gambar termuat 724 px, MTK 5 lokasi, BI 3 lokasi, lokasi 1 terlihat, lokasi tanpa materi tanpa Mulai, 0 galat skrip. Halaman lain 200.

## Cek logika menyeluruh (perintah pemilik "cek, ada logika yang belum bisa")
- Telusur otomatis: 88 halaman tamu dan 220 halaman setelah masuk, tanpa 4xx/5xx dan tanpa galat skrip.
- Alur diuji di server lokal (akun uji): tryout sampai hasil, sertifikat, cetak; misi Kampung Bilangan, Pulau Pecahan, Rumah Bukti sampai hasil; latihan per set; catatan; lapor soal; guru buat kelas, orang tua gabung dengan persetujuan, guru melihat hasil tanpa email orang tua; diskusi tanya dan kendala terpisah; admin laporan, ubah soal, bayar (tetap MATI), slide.
- Diperbaiki: hasil tryout yang dikerjakan sebelum masuk sekarang ikut dipindah ke profil anak lewat "Pindahkan hasil belajar" (sekali saja, tidak dobel, cookie tamu dihapus; skor tetap dihitung server). Tes baru di test/akun.test.ts.
- Diperbaiki: tamu yang membuka /app/kelas diarahkan ke halaman masuk lalu kembali ke kelas (sebelumnya ke Profil). Mencari kode kelas yang sudah diikuti menampilkan "sudah bergabung", bukan tombol gabung lagi.
- 47 tes lulus, sudah tayang di tka-yuk.web.id.

## Gambar peta lama diganti (halaman depan dan Dasbor)
- `src/img/dunia.webp` diganti potongan gambar peta Matematika final (pulau, jembatan, kampung), ukuran tetap 640×616, dilayani lewat Worker.
- Halaman depan: penanda "Misi pertama" sekarang Kampung Bilangan → /app/misi/MATH-BIL-01 (dulu Pulau Pecahan, padahal letaknya di kampung). Slide bawaan tinggal 2 (gambar utama dan Pulau Pecahan); kode gambar lama yang tidak terpakai dihapus.
- Dasbor: gambar kecil peta memakai potongan baru yang sama.
- 47 tes lulus, sudah tayang, dicek langsung di tka-yuk.web.id (390 px).

## Gratis + Traktir kopi (perintah pemilik)
- Menu "Akses Pro" diganti "Traktir kopi" → halaman `/traktir` berisi QRIS pemilik (berkas JPG asli `src/img/qris.jpg`, tidak diolah; dicek terbaca sama dengan aslinya), tombol simpan gambar, dan cara bayar.
- Tautan Traktir kopi juga di footer halaman depan dan satu kalimat kecil di halaman hasil tryout. Tidak ada pop-up; tidak di layar soal.
- Semua fitur tetap gratis; pembayaran di aplikasi tetap MATI (pengaturan admin tidak diubah). Traktir tidak dicatat aplikasi dan tidak membuka fitur.
- 47 tes lulus, sudah tayang.

## Peta: gulir tidak tertahan
- Masalah: peta punya gulir sendiri (kotak dengan tinggi terbatas), jadi menggeser di atas peta tidak menggulir halaman.
- Perbaikan: peta ikut gulir halaman; kotak keterangan tempat + tombol Mulai menempel di atas menu bawah (di desktop 16 px dari bawah). Posisi awal tetap di lokasi 1, posisi terakhir per mapel tetap diingat (sekarang posisi halaman).
- Cek Playwright 360/390/430/1280 (layar sentuh): gulir di atas peta menggerakkan halaman, panel selalu terlihat, lokasi 1 tidak tertutup panel, refresh mengembalikan posisi, tanpa geser samping, 0 galat. 47 tes lulus, sudah tayang.

## Pintu admin: ketuk logo 5 kali
- Ketuk logo di header 5 kali berturut-turut (jeda < 0,45 detik) membuka /app/admin. Satu ketukan tetap ke tujuan biasa (halaman depan atau Dasbor), dengan jeda 0,45 detik.
- Hak admin tetap diperiksa server dari ADMIN_EMAILS: tamu diarahkan ke /masuk?ke=admin lalu kembali ke panel; akun bukan admin mendapat 404.
- 47 tes lulus, sudah tayang.
- Perbaikan pintu admin: ADMIN_EMAILS dipasang ulang (choiruddin2410@gmail.com); logo diberi touch-action:manipulation supaya ketukan cepat tidak dibaca zoom; jeda antar-ketukan 0,65 detik; /js/menu.js tidak lagi disimpan lama di HP (no-cache).

## Panel admin dirapikan
- Halaman /app/admin: 4 angka ringkasan (akun, profil anak, tryout selesai, misi selesai), "Perlu dicek" (laporan soal, tulisan dilaporkan, kendala 7 hari) dengan jumlah, "Soal tryout" per mapel, "Kelola", dan "Akun pengguna". Fungsi dan hak akses tidak berubah.
- Cek Playwright 360 gelap dan 390 terang dengan akun uji: tanpa geser samping, semua tautan 200, 0 galat. 47 tes lulus, sudah tayang.

## Audit 180 soal, tampilan admin terpisah, penghitung Traktir kopi
- Audit: 180 soal dibaca satu per satu dan kuncinya dihitung/dicocokkan ulang oleh Claude terhadap kerangka Pusmendik SD (salinan 22 Des 2026). Bukan telaah guru; status soal tetap DRAFT.
- Hasil: tidak ada kunci yang salah. Diperbaiki: 4 soal di luar kerangka diganti (MTK 2 no. 18-19 skala peta; MTK 3 no. 12-13 koordinat denah); MTK 1 no. 15 satuan cm jadi dm; BI 2 no. 3 pengecoh, no. 9 huruf pada pembahasan, no. 24 "sebelum" jadi "paling lambat"; BI 3 no. 22 pengecoh "hektare" ambigu diganti.
- Catatan terbuka: angka/konteks mirip antar paket (piktogram MTK 1 no. 27-28 = MTK 2 no. 25-26; FPB 42/56 MTK 2 no. 6 = MTK 3 no. 6). Fiksi BI memakai sudut pandang orang ketiga, kerangka menyebut orang pertama.
- Admin: `adminPage` dengan menu Ringkasan, Soal, Diskusi, Gambar, Bayar, dan tombol Kembali ke aplikasi. Halaman baru /app/admin/soal.
- Klik: tabel `klik` (migrasi 0009), POST /klik/traktir dan /klik/qris; hanya jumlah per hari, tanpa identitas.

## Ruang per peran, paket 4–5, penjelasan bergambar, video, ajakan traktir (sudah tayang)
- Tiga ruang dengan menu, warna, dan pita nama sendiri (`src/ruang/`): anak (teal), orang tua `/app/ortu` (biru), guru `/app/guru` (ungu). Admin tetap terpisah. Pindah lewat `/app/ruang` (huruf di kanan atas). Ruang hanya urusan tampilan; hak akses tetap diperiksa server.
- Guru: pesan undangan siap kirim, angka ringkas, daftar siswa bisa dibuka-tutup, halaman Panduan. Kode dari tautan guru diingat 1 jam walau orang tua belum masuk atau belum membuat profil anak.
- Jarak antarbagian diseragamkan di `src/app/layout.ts`.
- Soal: paket 4 dan 5 per mapel (120 butir, dibuat dengan `scripts/paket/buat.py`), 4 butir lama yang mirip diganti. Total 300. Status tetap DRAFT, belum ditelaah guru.
- 16 penjelasan bergambar `/app/materi`; admin bisa mengunggah satu video per materi (MP4/WebM, 15 MB, disimpan di D1 karena R2 belum aktif). Migrasi `0010` sudah diterapkan.
- Ajakan traktir: Dasbor, ruang orang tua, hasil tryout, akhir latihan; paling sering sekali per 3 hari, 30 hari setelah menekan Traktir.
- Bukti: 50 tes lulus; uji browser 360/390/1280, terang dan gelap; unggah dan putar video di lokal. Situs asli dicek sebagai tamu saja. Belum diuji di HP sungguhan.

## Paket 6–10 dan pengecil video otomatis (sudah tayang)
- 300 soal baru (`scripts/paket/mtk2.py`, `bi2.py`), total 10 paket Matematika dan 10 Bahasa Indonesia (600 soal). Kunci Matematika dihitung ulang oleh skrip; paket 1–5 tidak berubah. Semua masih DRAFT, belum dicek guru.
- Teks Bahasa Indonesia nonpuisi 167–192 kata, rata-rata 4,5–5,9 kata per kalimat; ke-10 subkompetensi ada di tiap paket.
- Video admin dikecilkan di browser sebelum diunggah (Mediabunny, MPL-2.0; sumber `scripts/kompres/kompres.js`, buat ulang `npm run kompres`). Batas server tetap 15 MB.
- Bukti: 50 tes lulus, tsc bersih, 300 soal baru dibuka satu per satu di lebar 360 tanpa meluber. Video uji 18,3 MB menjadi 3,9 MB dan bisa diputar (jalur WebM). Jalur MP4/H.264 belum diuji karena Chromium uji tidak punya pengubahnya: perlu dicoba di HP sungguhan.
- Pilihan paket di halaman depan diringkas menjadi kotak nomor; daftar tryout 2 kolom di HP, 5 di laptop.

## Halaman orang tua dan guru disederhanakan (sudah tayang)
- Pita "Ruang …/Ganti ruang" dan huruf inisial di kepala diganti satu tombol berisi peran (Anak / Orang tua / Guru) menuju `/app/ruang`.
- Akun tidak lagi mengulang isi menu bawah; ditambah "Traktir kopi pengembang". Judul halaman orang tua: "Anak saya".
- Garis bawah pada tautan dan tombol dihapus (termasuk coretan di judul halaman depan); label Kampung Bilangan tidak terpotong lagi di HP.
- Bukti: 50 tes lulus, tsc bersih, semua halaman tiga peran, admin, dan tamu diperiksa di lebar 320 dan 360 tanpa meluber.

## Halaman guru dan layar pembuka (sudah tayang)
- Menu guru: Kelas saya, Soal, Tanya, Akun. `/app/guru/soal` menampilkan 20 paket beserta kunci dan pembahasan tanpa profil anak (wajib masuk). Panduan pindah ke Akun.
- Membuat kelas langsung membuka kelasnya; nama yang tidak sah diberi pesan. Kelas berisi siswa menampilkan hasil dulu, kode di "Tambah siswa". Mengeluarkan siswa perlu dua langkah.
- Laporan kelas dan halaman orang tua membaca perbaikan soal satu kueri untuk semua tryout (`pembaca`).
- Pembahasan soal Benar/Salah kini menampilkan pernyataannya, untuk anak dan guru.
- Layar pembuka "TKA Yuk, Bantu Persiapan TKA, by TikTok pak.choyy": sekali per kunjungan (cookie sesi `buka`), 1,8 detik, CSS saja, tidak tampil bila gerak dikurangi.
- Bukti: 52 tes lulus, tsc bersih, diperiksa di lebar 320, 360, dan 1280.

## Satu beranda keluarga, tempat berisi banyak misi (sudah tayang)
- Ruang anak dan orang tua digabung jadi `keluarga` (`src/ruang/kulit.ts`). Menu: Beranda, Petualangan, Tryout, Traktir, Akun. Guru: Kelas, Soal, Tanya, Traktir, Akun. Halaman pilih ruang dihapus; `/app/ruang` dan `/app/ortu` dialihkan.
- `/app/tempat/:id` untuk 8 tempat: misi pembuka (3 tempat), penjelasan bergambar, dan misi 5 soal dari bank tryout. `/app/latihan` dialihkan ke daftar materi. Tidak ada lagi "Segera hadir".
- Skor misi dihitung ulang di server dari jawaban di alamat (dulu angka benar ikut di alamat). Disimpan di `mission_progress` sebagai `m-<materi>:<nomor>`; tamu di cookie `mis`, ikut pindah lewat impor tamu.
- Menu garis tiga: Halaman depan, Warna aplikasi, pindah halaman guru/orang tua, Keluar; Traktir berwarna kuning.
- Kelas guru: Salin tautan dan Bagikan (menu berbagi HP; disembunyikan bila browser tidak mendukung).
- Pembuka memakai logo TikTok; nama di manifest "TKA Yuk | Bantu Persiapan TKA", ikon v=3.
- Bukti: 52 tes lulus, tsc bersih; telusur tamu 360px, keluarga 320 dan 1280px, guru dan admin 320px tanpa luapan. Belum diuji di HP sungguhan.

## Yuki, hitung mundur TKA, ulasan, dan batas tamu (sudah tayang)
- Peta: selalu terbuka di tempat yang sedang dikerjakan (sebelumnya memakai posisi gulir lama). Tempat diketuk: gambar mendekat, Yuki menyapa, suara lewat pembaca teks bawaan perangkat (hanya bila ada suara Indonesia).
- Kartu jadwal TKA SD 2027 (`src/jadwal.ts`) di halaman depan, beranda, dan kelas guru; hari dihitung WIB. Tanggal hasil berbeda antarsumber (10 dan 14 Mei), jadi hanya ditulis "Mei". Rincian sesi berasal dari kiriman pemilik.
- Tamu: 3 paket (`TAMU_BEBAS`), dijaga di server. Percobaan yang sedang berjalan tetap bisa dilanjutkan.
- Ulasan (`src/ulasan.ts`, migrasi 0011): satu per akun, langsung tampil, admin bisa menyembunyikan. Tidak ada ulasan contoh.
- Menu garis tiga tanpa halaman guru dan warna aplikasi (keduanya ada di Akun). Video per materi terkunci sampai diunggah.
- Bukti: 54/54 tes, tsc bersih, tidak ada halaman melebar di 320, 360, dan 1280. Suara belum diuji di HP sungguhan.

## Pratinjau isi aplikasi, kartu anak baru, misi bertahap (sudah tayang)
- Halaman depan: 10 gambar (1 peta, 9 tangkapan layar asli dengan data contoh, `src/img/pv-1..9.webp`). Catatan "data contoh" tertulis di halaman.
- Beranda: sapaan memakai nama anak, kartu bergambar tempat yang sedang dikerjakan, kartu "Kelas dari guru" beserta penjelasan pemantauan. Yuki dihapus dari kartu jadwal.
- Kemampuan per materi (`src/tryout/kemampuan.ts`) selalu menampilkan dua mapel; Bahasa Indonesia dikelompokkan menurut kompetensi A, B, C.
- Misi tiap materi dibagi paling banyak 3 tahap. Kelas guru: tombol Salin kode terpisah, WhatsApp hijau.
- Pintu admin dengan akun lain sekarang menampilkan email yang dipakai dan tombol Ganti akun.
- Bukti: 55/55 tes, tsc bersih, tidak ada halaman melebar.

## Tiap tempat dibagi 2 atau 3 bagian (sudah tayang)
- "Kampung Bilangan 1, 2, 3": satu materi satu bagian, materi yang misinya banyak dipecah (`bagian` di `src/app/data.ts`). Kunci progres tidak berubah, jadi hasil lama tetap terbaca.
- Alamat baru `/app/tempat/:id/:no`. Nomor misi di halaman soal mengikuti nomor di bagian.
- Semua materi memakai gambar tempat dan bilah kemajuan. Halaman kelas menampilkan kelas yang sudah diikuti lebih dulu. Tabel soal sedikit lebih besar di HP.
- Pemilik memastikan suara Yuki keluar di HP. Bukti: 55/55 tes, tidak ada halaman melebar.

## Tabel/diagram soal dibuat ulang, akun orang tua dan guru dipisah, nomor WA wajib
- 100 gambar soal (215 pemakaian) diolah `scripts/gambar/ubah.cjs`: tabel, alur, piktogram, pengumuman jadi HTML; diagram batang digambar ulang; huruf gambar bangun diperbesar. Gaya di `src/tryout/gambar-css.ts`.
- Migrasi `0012_kontak`: satu peran per akun, nomor WhatsApp wajib, izin info aplikasi lain terpisah dan tidak wajib. Peran akun menentukan menu; halaman peran lain dialihkan.
- Pintu admin: ketuk logo 5x ke `/app/info`. Penyebab gagal: tombol di halaman masuk menimpa tujuan admin. Panel tidak lagi disebut di Akun; bukan admin mendapat 404 tanpa kata "admin".
- Admin: halaman Pengguna (orang tua, guru, belum isi WA) dengan tombol WhatsApp dan unduhan CSV.
- Guru: "Aplikasi guru lainnya" di menu garis tiga dan Akun, alamat dicek dari bantuguruyuk.web.id.
- Bukti: 58 tes lulus, 20 paket dicek di lebar 320 dan 360. Belum dicoba: HP sungguhan, masuk Google sungguhan.

## Kebijakan privasi disetujui pemilik
- Label DRAF dihapus dari `/privasi`. `/ketentuan` masih berlabel DRAF, belum disetujui.

## Pintu admin memakai peran di database
- Akun pemilik ditandai `admin` di `user_roles` (D1), secret ADMIN_EMAILS tetap jadi cadangan. Halaman masuk dari ketukan logo hanya satu tombol.
- Yuki dihapus dari slide pertama halaman depan, tetap ada di kartu jadwal TKA. Paket terkunci tampil lebih redup untuk tamu. Label DRAF `/ketentuan` dihapus atas persetujuan pemilik.

## Batas tanpa masuk
- Tamu: tryout paket 1 dan 2 tiap mapel (`TAMU_BEBAS`), misi pertama dan kedua tiap mapel (`MISI_TAMU`). Sisanya dialihkan server ke `/masuk`. Penjelasan bergambar tetap terbuka.
- Halaman depan menampilkan tombol "Akun" bila sesi masih berlaku, "Masuk" bila tidak.

## Layar pembuka langsung dari perangkat
- `/sw.js` menyajikan layar pembuka saat aplikasi terpasang baru dibuka (hanya `/app`, tanpa halaman asal, tanpa jendela lain), sekitar 2,6 detik. Halaman lain tidak disimpan. Dari browser: 3 detik, muncul lagi setelah 3 jam.
- Layar ikon bawaan Android tidak bisa dihapus dari kode, hanya dipersingkat. Belum dicoba di HP sungguhan.

## Admin tetap di panel
- Akun admin yang membuka `/app`, `/app/guru`, `/app/profil`, atau `/app/data` dibawa ke `/app/admin`. Keluar hanya lewat "Kembali ke aplikasi" (cookie `lihat`, berakhir saat panel dibuka lagi, masuk ulang, atau dibuka dari ikon).

## Panel admin: angka bisa dibuka
- Empat kartu ringkasan menjadi tautan (`/app/admin/pengguna`, `/app/admin/aktivitas?t=anak|tryout|misi`) dan menampilkan tambahan hari ini (WIB).
- Pencarian akun pindah ke halaman Pengguna (nama, email, nomor WA), termasuk tangguhkan akun. Kotak centang kosong tidak lagi bertanda centang. Kebijakan privasi menyebut akses pengembang. 62 tes lulus.

## Soal didekatkan ke contoh Pusmendik (masukan penguji)
- Pembanding: 30 contoh Matematika dan 30 contoh Bahasa Indonesia di halaman kerangka TKA SD Pusmendik.
- Temuan: kunci menjadi pilihan terpanjang pada 107 dari 180 soal PG Bahasa Indonesia. Sekarang 10. Pengecoh ditulis ulang pada sekitar 100 soal.
- Matematika: 81 soal di 10 paket diganti soal cerita 2–4 langkah. Kunci dihitung di `scripts/paket/revisi_mtk.py`; penerapan lewat `scripts/paket/revisi.py`. Uji otomatis menjaga keduanya.
- Halaman depan memuat bagian Biaya (Rp0). Belum ditelaah guru.

## Soal bergambar (permintaan pemilik)
- 21 soal Matematika (papan arah, denah, timbangan, wadah, jam, piza, dadu, tumpukan kubus, peta) dan 7 infografis Bahasa Indonesia. Gambar SVG buatan sendiri di `scripts/paket/revisi_gambar.py`; kunci dihitung di berkas yang sama.
- Materi soal tetap, kecuali matematika-7-16 yang kini tercatat sebagai keliling dan luas. Belum ditelaah guru.

## Tiga tingkat paket (disetujui pemilik)
- Pemanasan (1-3), Setara TKA (4-7), Tantangan (8-10). "Setara TKA" adalah perkiraan sendiri, bukan pernyataan resmi; belum ditelaah guru.
- Matematika: soal tanpa stimulus dipindah menurut skor kesulitan di dalam kelompok tipe dan materi yang sama (`scripts/paket/tingkat.py`, sekali jalan), lalu 28 soal baru. Soal tingkat tersulit: 34%, 63%, 93%.
- Bahasa Indonesia: 27 soal baru di paket 8-10. Paket 1-3 tidak diubah; paket 4-7 lihat bagian berikutnya.
- `seed/arsip.json` menyimpan isi lama; percobaan yang dimulai sebelum penggantian tetap memakai soal lamanya.
- Paket tanpa daftar sekarang nomor 1 dan 4 tiap mata pelajaran.

## Bahasa Indonesia paket 4-7 dinaikkan (disetujui pemilik)
- 41 dari 72 soal pilihan ganda ditulis ulang (`scripts/paket/naik_bi.py`): menyimpulkan, mengurutkan, menerapkan, dan menggabungkan teks dengan tabel. Bacaannya tetap. Belum ditelaah guru.

## Kelompok kesiapan siswa di halaman kelas (disetujui pemilik)
- `src/guru/kesiapan.ts`: Perlu didampingi (<50), Hampir siap (50-74), Siap (75+ dan sudah mencoba paket 4 ke atas di kedua mapel), Belum cukup data. Rata-rata 3 paket terakhir per mapel, mengikuti mapel terendah; tryout dengan kurang dari 15 jawaban tidak dihitung.
- Batas nilai awal adalah pilihan sendiri, bukan ketentuan resmi. Hanya guru pemilik kelas yang melihat.
- Guru bisa mengubah batas per kelas (Atur kelas, Batas nilai kesiapan; migrasi `0013_batas`). Ringkasan kelompok tampil di dasbor Kelas saya.

## Tes di kelas (disetujui pemilik)
- `src/tes/`: guru menulis nama panggilan (maks 60) dan memilih paket; murid membuka /app/tes/KODE, memilih nama, mengerjakan tanpa akun. Halaman soal dan hasil sama dengan tryout (`halamanSoal`, `isiHasil`).
- Satu nama satu perangkat (kunci acak di cookie, server hanya menyimpan sidiknya). Guru bisa mengizinkan pindah HP atau mengulang.
- Pembahasan untuk murid baru terbuka setelah tes ditutup. Laporan orang tua disusun dari nilai, tanpa AI.
- Guru wajib menyatakan izin sekolah/orang tua. Terhapus otomatis 90 hari setelah dibuat (cron harian). Migrasi `0014_tes`. Privasi dan ketentuan diperbarui.
- Diuji dengan akun tiruan di ukuran HP; belum dicoba di kelas sungguhan.

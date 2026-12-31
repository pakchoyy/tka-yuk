// Kebijakan privasi (disetujui pemilik 29 Desember 2026). Hanya menulis hal yang benar-benar dilakukan kode.
import { appPage } from "./app/layout";

const BALIK = `<a href="/" style="display:inline-flex;align-items:center;min-height:44px;color:var(--pri);font-weight:800;text-decoration:none">‹ Halaman depan</a>`;
const bagian = (judul: string, isi: string[]) => `<section class="card"><h2>${judul}</h2><ul>${isi.map((x) => `<li>${x}</li>`).join("")}</ul></section>`;
export const privasi = () => appPage({ title: "Kebijakan privasi", active: "profil", nav: false, body: `${BALIK}<h1>Kebijakan privasi</h1>
${bagian("Data yang disimpan di server", [
  "Ulasan yang Anda tulis: nama tampilan, peran, bintang, dan isinya. Ulasan tampil untuk umum di halaman depan dan bisa Anda hapus kapan saja.",
  "Orang tua atau guru yang masuk: nama, email, nomor pengenal akun Google, peran (orang tua atau guru), dan nomor WhatsApp.",
  "Sesi masuk: kode acak (yang disimpan hanya sidiknya) dan jenis peramban.",
  "Anak: nama panggilan saja, tanpa tanggal lahir, foto, atau sekolah.",
  "Belajar: misi, jawaban benar atau belum, skor latihan, dan waktunya.",
  "Tryout: jawaban, skor latihan, dan waktu pengerjaan.",
  "Tes di kelas: nama panggilan murid yang ditulis guru, jawaban, nilai, dan waktunya. Guru menyatakan sudah ada izin sekolah atau orang tua. Data ini terhapus otomatis 90 hari setelah tes dibuat.",
  "Laporan soal yang dikirim, beserta akun pengirimnya.",
  "Tulisan di ruang diskusi. Orang lain yang masuk melihat kata pertama nama akun penulis.",
  "Sertifikat: siapa pun yang punya kode atau QR bisa melihat nama panggilan, paket, dan tanggal.",
  "Catatan peristiwa akun, misalnya hapus profil dan pemindahan catatan.",
])}
${bagian("Data di perangkat", [
  "Cookie penanda murid saat mengerjakan Tes di kelas.",
  "Cookie untuk sesi masuk, profil anak yang dipakai, catatan latihan, warna, dan tampilan terang atau gelap.",
  "Antrean catatan yang belum terkirim disimpan di peramban.",
  "Tanpa masuk, catatan latihan hanya ada di perangkat ini.",
])}
${bagian("Penggunaan dan pihak lain", [
    "Jumlah klik tombol Traktir kopi dihitung per hari, tanpa akun, alamat internet, atau data perangkat.",
  "Data belajar anak dipakai hanya untuk menyimpan progres. Data tidak dijual dan tidak diberikan ke pengiklan.",
  "Pengembang bisa melihat nama panggilan anak, nama orang tuanya, dan hasil latihannya untuk mengelola aplikasi dan membantu kendala.",
  "Nomor WhatsApp hanya dilihat pengembang, untuk membantu kendala dan memberi kabar tentang TKA Yuk. Info aplikasi lain hanya dikirim kalau Anda mencentang izinnya, dan izin itu bisa dicabut di Akun, Data diri.",
  "Halaman guru memuat tautan ke aplikasi lain buatan pengembang. Tautan itu tidak membawa data Anda.",
  "Guru hanya melihat nama panggilan, progres misi, dan skor tryout (termasuk kelompok kesiapan yang dihitung dari skor itu) anak yang orang tuanya memasukkan kode kelas dan menyetujui. Orang tua bisa keluar dari kelas kapan saja.",
  "Tes di kelas: hasilnya dilihat guru yang membuat tes. Siapa pun yang punya tautan tes bisa melihat daftar nama panggilan di tes itu, tetapi tidak bisa melihat nilai.",
  "Server dan database memakai Cloudflare. Masuk akun memakai Google.",
])}
${bagian("Menghapus data", [
  "Guru bisa menghapus Tes di kelas kapan saja. Orang tua bisa meminta hasil anaknya dihapus lewat guru atau lewat WhatsApp di bawah.",
  "Orang tua bisa menghapus profil anak di halaman Profil. Data profil dan progresnya dihapus permanen setelah 30 hari.",
  "Penghapusan akun belum tersedia di aplikasi. Untuk minta hapus akun atau data, hubungi WhatsApp 0815701005745.",
])}
<a class="btn block" href="/app/profil">Kembali ke Profil</a>` });

// Tentang dan ketentuan pengguna (disetujui pemilik 29 Desember 2026). Hanya menulis hal yang benar-benar dilakukan aplikasi.
export const tentang = () => appPage({ title: "Tentang TKA Yuk", active: "profil", nav: false, body: `${BALIK}<h1>Tentang TKA Yuk</h1>
<section class="card"><p>TKA Yuk adalah tempat latihan persiapan Tes Kemampuan Akademik (TKA) untuk murid kelas 6 SD/MI. Ada dua mapel: Matematika dan Bahasa Indonesia.</p></section>
${bagian("Yang bisa dilakukan", [
  "Belajar materi lewat misi bergambar, dengan petunjuk bertahap dan pembahasan.",
  "Mengerjakan tryout 30 soal dengan waktu, lalu melihat skor latihan dan pembahasan.",
  "Orang tua menyimpan hasil anak. Guru memantau nilai latihan satu kelas setelah orang tua setuju.",
])}
${bagian("Tentang soal", [
  "Soal dibuat sendiri oleh TKA Yuk dengan mengacu pada kerangka TKA SD/MI dari Pusmendik.",
  "Ini bukan soal resmi TKA, dan skor di sini adalah skor latihan, bukan skor TKA.",
  "Soal masih ditelaah guru. Kalau menemukan soal keliru, laporkan lewat tombol di halaman soal atau WhatsApp di bawah.",
])}
${bagian("Pengembang", [
  "Dikembangkan oleh pak.choyy.",
  "Saran dan kendala: WhatsApp 0815701005745.",
])}<p class="small muted"><a href="/ketentuan">Ketentuan pengguna</a> · <a href="/privasi">Kebijakan privasi</a></p>` });

export const ketentuan = () => appPage({ title: "Ketentuan pengguna", active: "profil", nav: false, body: `${BALIK}<h1>Ketentuan pengguna</h1>
${bagian("Penggunaan", [
  "TKA Yuk dipakai untuk latihan belajar. Skor latihan tidak sama dengan skor TKA resmi dan tidak menjamin hasil ujian.",
  "Anak bisa belajar dan mengerjakan tryout tanpa akun. Hasilnya hanya tersimpan di perangkat itu.",
  "Akun hanya untuk orang tua dan guru, dibuat dengan akun Google. Orang tua bertanggung jawab atas profil anak yang dibuatnya.",
])}
${bagian("Ruang diskusi dan kelas", [
  "Tulis dengan sopan. Jangan menulis data pribadi anak, nomor telepon, atau alamat.",
  "Tulisan yang melanggar bisa dihapus admin. Akun yang menyalahgunakan layanan bisa ditangguhkan.",
  "Di kelas, guru hanya melihat nilai latihan anak yang orang tuanya sudah setuju bergabung.",
  "Tes di kelas hanya boleh dibuat guru untuk muridnya sendiri, dengan izin sekolah atau orang tua. Tulis nama panggilan saja, tanpa NISN atau nomor telepon.",
])}
${bagian("Isi dan layanan", [
  "Soal, materi, dan tampilan bisa diperbarui atau diperbaiki sewaktu-waktu.",
  "Selama uji coba, layanan bisa sesekali terganggu. Kami berusaha menjaga data tetap aman.",
  "Saat ini tidak ada yang perlu dibayar.",
])}
${bagian("Kontak", ["Pertanyaan tentang ketentuan ini: WhatsApp 0815701005745."])}<p class="small muted"><a href="/privasi">Kebijakan privasi</a></p>` });

// Traktir kopi: dukungan sukarela lewat QRIS pemilik. Tidak membuka fitur apa pun dan tidak dicatat aplikasi.
export const traktir = () => appPage({ title: "Traktir kopi", active: "traktir", body: `<style>
.qris{display:block;width:100%;max-width:360px;height:auto;margin:14px auto 0;border-radius:18px;background:#fff;box-shadow:var(--sh)}
.qaksi{display:grid;gap:10px;max-width:360px;margin:14px auto 0}.langkah-q{margin:0;padding-left:22px}.langkah-q li+li{margin-top:6px}
</style><h1>Traktir kopi pengembang</h1>
<p>TKA Yuk gratis untuk semua anak, orang tua, dan guru. Kalau terbantu, boleh traktir kopi seikhlasnya untuk Pak Choy, pembuatnya.</p>
<img class="qris" src="/img/qris.jpg" width="1135" height="1600" alt="Kode QRIS atas nama PAK CHOY KREACY, DIGITAL &amp; KREATIF">
<div class="qaksi"><a class="btn pri block" href="/img/qris.jpg" download="qris-tka-yuk.jpg">Simpan gambar QRIS</a></div>
<section class="card"><h2>Caranya</h2><ol class="langkah-q"><li>Simpan gambar QRIS, atau ambil tangkapan layar.</li><li>Buka aplikasi bank atau e-wallet, pilih <b>Bayar</b> atau <b>Scan QRIS</b>, lalu ambil gambar dari galeri.</li><li>Isi nominal seikhlasnya, lalu bayar.</li></ol><p class="small muted">Kalau membuka halaman ini di laptop, pindai QRIS langsung dengan HP.</p></section>
<p class="small muted">Traktir tidak membuka fitur tambahan. Aplikasi hanya menghitung jumlah klik tombol ini, tanpa mencatat siapa yang menekan atau membayar. Semua fitur tetap gratis. Terima kasih.</p>` });

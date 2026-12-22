// Kebijakan privasi (DRAF, menunggu persetujuan pemilik). Hanya menulis hal yang benar-benar dilakukan kode.
import { appPage } from "./app/layout";

const bagian = (judul: string, isi: string[]) => `<section class="card"><h2>${judul}</h2><ul>${isi.map((x) => `<li>${x}</li>`).join("")}</ul></section>`;
export const privasi = () => appPage({ title: "Kebijakan privasi", active: "profil", body: `<h1>Kebijakan privasi</h1>
<p class="callout"><b>DRAF.</b> Belum final. TKA Yuk masih uji coba.</p>
${bagian("Data yang disimpan di server", [
  "Orang tua atau guru yang masuk: nama, email, dan nomor pengenal akun Google.",
  "Sesi masuk: kode acak (yang disimpan hanya sidiknya) dan jenis peramban.",
  "Anak: nama panggilan saja, tanpa tanggal lahir, foto, atau sekolah.",
  "Belajar: misi, jawaban benar atau belum, skor latihan, dan waktunya.",
  "Tryout: jawaban, skor latihan, dan waktu pengerjaan.",
  "Laporan soal yang dikirim, beserta akun pengirimnya.",
  "Tulisan di ruang diskusi. Orang lain yang masuk melihat kata pertama nama akun penulis.",
  "Sertifikat: siapa pun yang punya kode atau QR bisa melihat nama panggilan, paket, dan tanggal.",
  "Catatan peristiwa akun, misalnya hapus profil dan pemindahan catatan.",
])}
${bagian("Data di perangkat", [
  "Cookie untuk sesi masuk, profil anak yang dipakai, catatan latihan, warna, dan tampilan terang atau gelap.",
  "Antrean catatan yang belum terkirim disimpan di peramban.",
  "Tanpa masuk, catatan latihan hanya ada di perangkat ini.",
])}
${bagian("Penggunaan dan pihak lain", [
  "Data dipakai hanya untuk masuk dan menyimpan progres belajar. Tidak dijual dan tidak dipakai untuk iklan.",
  "Guru hanya melihat nama panggilan, progres misi, dan skor tryout anak yang orang tuanya memasukkan kode kelas dan menyetujui. Orang tua bisa keluar dari kelas kapan saja.",
  "Server dan database memakai Cloudflare. Masuk akun memakai Google.",
])}
${bagian("Menghapus data", [
  "Orang tua bisa menghapus profil anak di halaman Profil. Data profil dan progresnya dihapus permanen setelah 30 hari.",
  "Penghapusan akun belum tersedia di aplikasi. Untuk minta hapus akun atau data, hubungi WhatsApp 0815701005745.",
])}
<a class="btn block" href="/app/profil">Kembali ke Profil</a>` });

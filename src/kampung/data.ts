// Misi 1 Kampung Bilangan: isi (cerita, soal, kunci, pembahasan) terpisah dari tampilan. Kunci hanya dipakai di server.
export const KODE = "MATH-BIL-01";
export const JUDUL = "Tiga Keranjang Apel";
export const TOPIK = "Operasi hitung, faktor, dan kelipatan";
export type Soal = { id: string; q: string; opsi: string[]; kunci: number; bahas: string; benda: "apel" | "jeruk" | "kue"; wadah: string; grup: number; isi: number };
export const SOAL: Soal[] = [
  { id: `${KODE}-A`, q: "Ada 4 keranjang. Setiap keranjang berisi 3 apel. Berapa jumlah apel semuanya?", opsi: ["7", "12", "16"], kunci: 1, bahas: "3 + 3 + 3 + 3 = 12. Ada 4 kelompok berisi 3, jadi 4 × 3 = 12.", benda: "apel", wadah: "Keranjang", grup: 4, isi: 3 },
  { id: `${KODE}-B`, q: "Ada 5 kantong. Setiap kantong berisi 2 jeruk. Pilih perkalian yang menunjukkan 5 kelompok, masing-masing berisi 2.", opsi: ["5 × 2", "5 + 2", "2 + 2"], kunci: 0, bahas: "Lima kelompok berisi 2 ditulis 5 × 2. Jumlahnya 2 + 2 + 2 + 2 + 2 = 10 jeruk.", benda: "jeruk", wadah: "Kantong", grup: 5, isi: 2 },
  { id: `${KODE}-C`, q: "Di meja ada 4 piring. Setiap piring berisi 5 kue. Berapa jumlah semua kue?", opsi: ["9", "15", "20"], kunci: 2, bahas: "5 + 5 + 5 + 5 = 20. Ada 4 kelompok berisi 5, jadi 4 × 5 = 20.", benda: "kue", wadah: "Piring", grup: 4, isi: 5 },
];
export const CERITA = {
  buka: "Bantu menyiapkan tiga keranjang apel. Setiap keranjang berisi empat apel.",
  langkah: [
    { isi: 0, teks: "Ini tiga keranjang kosong.", hitung: "" },
    { isi: 1, teks: "Keranjang pertama diisi 4 apel.", hitung: "4" },
    { isi: 2, teks: "Keranjang kedua juga diisi 4 apel.", hitung: "4 + 4" },
    { isi: 3, teks: "Keranjang ketiga juga diisi 4 apel.", hitung: "4 + 4 + 4" },
    { isi: 3, teks: "Kalau dijumlahkan, ada 12 apel.", hitung: "4 + 4 + 4 = 12" },
    { isi: 3, teks: "Ada 3 kelompok. Setiap kelompok berisi 4 apel. Jadi, ada 12 apel.", hitung: "3 × 4 = 12" },
  ],
  salah: "Coba hitung jumlah kelompok dan isi setiap kelompok.",
  dipelajari: ["Menghitung benda per kelompok yang sama banyak", "Penjumlahan berulang, misalnya 4 + 4 + 4", "Menulisnya sebagai perkalian, misalnya 3 × 4"],
  rencana: ["Perkalian dalam cerita yang lebih panjang", "Pembagian", "Kelipatan dan faktor", "KPK dan FPB"],
};

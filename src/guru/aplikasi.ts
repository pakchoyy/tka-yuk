// Aplikasi lain (punya versi berbayar) buatan Pak Choy, hanya tampil untuk guru. Harga tidak ditulis karena bisa berubah. Alamat dicek dari daftar alat di bantuguruyuk.web.id.
import { appPage, icon } from "../app/layout";
const TOKO = "https://bantuguruyuk.web.id/";
const APP: Array<[nama: string, ket: string, warna: string, url: string]> = [
  ["Wali Kelas PRO", "Presensi, nilai, dan jurnal kelas. Data sama di HP dan laptop.", "#0F766E", "https://wkelas.web.id"],
  ["Buat Soal", "Buat soal PG, isian, dan uraian lengkap dengan kunci dan kisi-kisi.", "#0D7A8A", TOKO + "soal/"],
  ["Modul Ajar", "Buat modul ajar Kurikulum Merdeka, KBC Madrasah, dan K13. Unduh Word atau PDF.", "#047857", TOKO + "modul-ajar/"],
  ["LKPD Pro", "Buat LKPD, poster, infografis, dan flashcard.", "#5B4BC4", TOKO + "lkpd/"],
  ["Modul Kokurikuler Pro", "Bantu guru SD menyusun modul kokurikuler.", "#A34A00", TOKO + "kokurikuler/"],
  ["Presensi", "Absen siswa lewat QR atau tautan, dan absen guru dengan selfie.", "#1D4ED8", TOKO + "presensi/"],
  ["SPMB Zone", "Halaman pendaftaran siswa baru. Calon siswa daftar dari HP.", "#8C2F4F", "https://spmbz.web.id"],
];
export const layarAplikasi = () => appPage({ title: "Aplikasi guru lainnya", active: "profil", body: `<style>.apl{list-style:none;display:grid;gap:12px}main .apl{padding:0;margin-top:14px}.apl a{display:grid;grid-template-columns:52px minmax(0,1fr) 20px;gap:14px;align-items:center;min-height:84px;padding:14px 16px;border-radius:22px;background:var(--surface);color:var(--fg);box-shadow:var(--sh);text-decoration:none;touch-action:manipulation}.apl a:active{transform:scale(.98)}.apl i{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:var(--c);color:#fff;font:800 24px/1 "Baloo TKA",system-ui,sans-serif}.apl b{display:block;font-size:18px;line-height:1.3}.apl small{display:block;margin-top:2px;font-size:14.5px;line-height:1.4;color:var(--mut)}.apl svg{width:20px;height:20px;color:var(--mut)}@media(min-width:900px){.apl{grid-template-columns:1fr 1fr}}</style><h1>Aplikasi guru lainnya</h1><p>Aplikasi lain buatan Pak Choy untuk pekerjaan guru, ada versi berbayarnya. TKA Yuk tetap bisa dipakai tanpa membelinya.</p>
<ul class="apl">${APP.map(([n, k, w, s]) => `<li><a href="${s}" target="_blank" rel="noopener" style="--c:${w}"><i aria-hidden="true">${n[0]}</i><span><b>${n}</b><small>${k}</small></span>${icon("panah")}</a></li>`).join("")}</ul><a class="btn pri block" href="${TOKO}" target="_blank" rel="noopener">Buka bantuguruyuk.web.id</a>` });

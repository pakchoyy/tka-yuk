import { esc } from "../util";
import { TEMA } from "../tokens";
import { appPage, icon } from "../app/layout";
import { AVATAR, MAKS_ANAK, type Anak } from "./repo";
import type { Pengguna } from "../auth/sesi";

const kartuWarna = (tema: string) => `<section class="card"><h2>Warna aplikasi</h2><p class="muted">Pilih warna utama yang kamu suka. Pilihan tersimpan di perangkat ini.</p><ul class="warna">${Object.entries(TEMA).map(([k, v]) => `<li><a href="/tema/${k}?kembali=/app/profil" style="--c:${v.swatch}"${k === tema ? ' aria-current="true"' : ""}><i></i>${esc(v.nama)}${k === tema ? '<span class="sr"> (dipakai)</span>' : ""}</a></li>`).join("")}</ul></section>`;
export const kartuMode = (gelap: boolean) => `<section class="card"><h2>Tampilan</h2><ul class="warna">${([["terang", "Terang", "#FBF3E1"], ["gelap", "Gelap", "#141F1D"]] as const).map(([k, n, w]) => `<li><a href="/mode/${k}?kembali=/app/profil" style="--c:${w}"${(k === "gelap") === gelap ? ' aria-current="true"' : ""}><i></i>${n}${(k === "gelap") === gelap ? '<span class="sr"> (dipakai)</span>' : ""}</a></li>`).join("")}</ul></section>`;
const pesanKartu = (t: string) => t ? `<p class="callout" role="status">${esc(t)}</p>` : "";

export type StateProfil = { dbAktif: boolean; devLogin: boolean; pengguna: Pengguna | null; anak: Anak[]; csrf: string; dipakai?: string; admin?: boolean; ruang?: "anak" | "ortu" | "guru"; tema: string; gelap?: boolean; pesan?: string; adaCatatanTamu: number };
export function layarProfil(s: StateProfil): string {
  let akun: string;
  if (!s.dbAktif) akun = `<section class="card"><p class="status mut">${icon("kunci")} Akun belum aktif</p><p>Akun dan simpan progres belum diaktifkan di versi pratinjau ini. Kamu tetap bisa belajar; catatan latihan tersimpan di perangkat ini.</p></section>`;
  else if (!s.pengguna) akun = `<section class="card"><h2>Masuk</h2><p>Orang tua masuk untuk menyimpan hasil anak. Guru masuk untuk membuat kelas.</p><a class="btn pri block" href="/masuk">Masuk</a></section>`;
  else return layarAkun(s, s.pengguna);
  return appPage({ title: "Profil", active: "profil", body: `<h1>Profil</h1>${pesanKartu(s.pesan ?? "")}${akun}<a class="btn block" href="/app/buku">Catatan latihan</a>${kartuWarna(s.tema)}<p class="small muted"><a href="/privasi">Kebijakan privasi</a></p>` });
}

const LIST = `<style>.lis{list-style:none;margin:0}main .lis{padding:6px 0}.lis a{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:8px 18px;text-decoration:none;font-weight:700}.lis li+li{border-top:1px solid var(--rule)}.lis a:active{background:var(--pri-soft)}.lis svg{flex:none;width:20px;height:20px;color:var(--mut)}.lis small{display:block;font-weight:500;font-size:14px;line-height:1.4;color:var(--mut)}</style>`;
const lis = (x: Array<[string, string, string]>) => `<ul class="card lis">${x.map(([h, j, k]) => `<li><a href="${h}"><span>${j}${k ? `<small>${k}</small>` : ""}</span>${icon("panah")}</a></li>`).join("")}</ul>`;
const AKUN_CSS = `<style>.akun{padding:0;overflow:hidden}main .akun>*+*{margin-top:0}.akun .ats{display:flex;align-items:center;gap:12px;padding:16px 18px;background:var(--pri-soft)}.akun .ats i{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--pri);color:var(--pri-ink);font-style:normal;font-weight:900;font-size:20px}.akun .ats h2{font-size:19px;line-height:1.3}.akun .ats small{color:var(--mut);overflow-wrap:anywhere}.akun form{margin:0}.akun .isi{display:grid;gap:12px;padding:18px}.akun button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;border-radius:999px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.akun .klr{border:0;background:var(--bad);color:#fff;box-shadow:0 3px 0 #7F1D1D}.akun .klr:active{transform:translateY(2px);box-shadow:0 1px 0 #7F1D1D}.akun .smua{border:2px solid var(--rule);background:transparent;color:var(--fg)}.akun .smua:active{opacity:.7}</style>`;
// Sudah masuk. Ruang anak: hanya hal milik anak. Ruang orang tua dan guru: akun Google dan bantuan.
function layarAkun(s: StateProfil, u: Pengguna): string {
  const h = `<input type="hidden" name="csrf" value="${esc(s.csrf)}">`, nama = u.nama || "Akun Google";
  if (s.ruang === "anak") {
    const kini = s.anak.find((a) => a.id === s.dipakai), lain = s.anak.filter((a) => a.id !== s.dipakai);
    return appPage({ title: "Profil", active: "profil", body: `${LIST}<h1>${kini ? esc(kini.nama_panggilan) : "Profil"}</h1>
${kini ? "" : `<p>Pilih siapa yang belajar.</p>`}${lain.length ? `<section class="card"><h2>${kini ? "Ganti anak" : "Siapa yang belajar?"}</h2><div class="row">${lain.map((a) => `<form method="post" action="/app/anak/${esc(a.id)}/pakai">${h}<button class="btn" type="submit" aria-label="Pakai profil ${esc(a.nama_panggilan)}">${esc(a.nama_panggilan)}</button></form>`).join("")}</div></section>` : ""}
${lis([["/app/buku", "Catatan latihan", "Hasil latihan yang pernah dikerjakan"], ["/app/materi", "Penjelasan bergambar", "Kalau ada materi yang belum paham"]])}
${kartuWarna(s.tema)}
<h2>Untuk orang tua</h2>${lis([["/app/ortu", "Ruang orang tua", "Lihat hasil anak, kelas, dan akun"]])}` });
  }
  const guru = s.ruang === "guru";
  return appPage({ title: "Akun", active: "profil", body: `${LIST}${AKUN_CSS}<h1>Akun</h1>${pesanKartu(s.pesan ?? "")}
<section class="card akun"><div class="ats"><i aria-hidden="true">${esc(nama.trim().charAt(0).toUpperCase())}</i><div><h2>Halo, ${esc(nama)}</h2><small>${esc(u.email ?? "")}</small></div></div></section>
${lis([[guru ? "/app/guru" : "/app/ortu", guru ? "Kelas saya" : "Anak saya", guru ? "Kode kelas dan hasil siswa" : "Hasil belajar dan profil anak"], ["/app/ruang", "Ganti ruang", "Anak belajar, orang tua, atau guru"], ...(s.admin ? [["/app/admin", "Panel admin", "Soal, video, diskusi, dan akun"] as [string, string, string]] : [])])}
<h2>Bantuan</h2>${lis([["/app/diskusi", "Tanya jawab", "Bertanya kepada pengguna lain"], ["/app/diskusi?ruang=kendala", "Lapor kendala", "Ada yang rusak atau soal yang keliru"], ["/privasi", "Kebijakan privasi", ""]])}
<section class="card akun"><div class="isi"><form method="post" action="/keluar">${h}<button class="klr" type="submit">Keluar</button></form><form method="post" action="/keluar/semua">${h}<button class="smua" type="submit">Keluar dari semua perangkat</button></form></div></section>` });
}

const gb = (d: string) => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const GB_ORTU = gb("M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 21v-3a5 5 0 0 1 10 0v3M17 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM15 21v-2.5a4 4 0 0 1 6.5-3.1"), GB_GURU = gb("M3 4h18v12H3zM7 20h10M12 16v4M7 9h6M7 12h4");
const MCSS = `<style>.peran{display:grid;gap:14px;margin:14px 0}.peran section{padding:18px;border-radius:22px;background:#DDEBFB;color:#13233A}.peran .guru{background:#FBE1EA;color:#3A1322}.peran h2{display:flex;align-items:center;gap:10px;margin:0 0 6px;font-size:21px}.peran h2 svg{flex:none;width:44px;height:44px;padding:8px;border-radius:14px;background:#FFFDF6}.peran p{margin:0 0 12px}.peran .guru .btn.pri{background:#8C2F4F;box-shadow:0 4px 0 #5E1E35}@media(min-width:700px){.peran{grid-template-columns:1fr 1fr}}</style>`;
const ALASAN: Record<string, string> = { diskusi: "Ruang tanya untuk siapa saja yang bingung. Masuk dulu untuk membukanya.", kendala: "Laporan kendala bisa dibaca semua pengguna dan dijawab pengembang. Masuk dulu supaya laporanmu tercatat.", peta: "Masuk dengan akun Google orang tua supaya progres anak tersimpan. Akun dibuat otomatis saat pertama kali masuk.", paket: "Akses Pro diurus orang tua atau guru. Masuk dulu untuk melihatnya." };
export function layarMasuk(dbAktif: boolean, devLogin: boolean, dari = ""): string {
  return appPage({ title: "Masuk", active: "profil", body: `<h1>Masuk</h1>
${Object.hasOwn(ALASAN, dari) ? `<p class="callout">${ALASAN[dari]}</p>` : ""}${dbAktif ? "" : `<p class="callout">Akun belum diaktifkan di versi pratinjau ini.</p>`}
${MCSS}<p>Pilih sebagai siapa Anda masuk. Keduanya memakai akun Google. Anak tidak perlu punya akun.</p>
<div class="peran"><section class="ortu"><h2>${GB_ORTU}Orang tua</h2><p>Simpan hasil belajar anak dan lihat materi yang perlu diulang.</p><a class="btn pri block" href="/auth/google?ke=${dari === "guru" || !Object.hasOwn(ALASAN, dari) ? "ortu" : esc(dari)}">Masuk sebagai orang tua</a></section>
<section class="guru"><h2>${GB_GURU}Guru</h2><p>Buat kelas, bagikan kode ke orang tua siswa, lalu pantau nilai latihan.</p><a class="btn pri block" href="/auth/google?ke=guru">Masuk sebagai guru</a></section></div>
<p class="small muted">Kami hanya menyimpan nama dan email Anda, serta nama panggilan anak. <a href="/privasi">Kebijakan privasi</a></p>${dari === "peta" ? `<a class="btn block" href="/app/peta">Coba dulu tanpa masuk</a>` : ""}
${devLogin && dbAktif ? `<section class="card"><h2>Masuk uji coba</h2><p class="small muted">Hanya untuk pengembangan lokal.</p><form method="post" action="/auth/dev"><label for="dn"><b>Nama</b></label><input id="dn" name="nama" required maxlength="40" style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:0 14px;font:inherit;background:var(--surface);color:var(--fg)"><button class="btn pri block" type="submit">Masuk uji coba</button></form></section>` : ""}` });
}
export const layarGoogleBelum = () => appPage({ title: "Masuk dengan Google", active: "profil", body: `<h1>Masuk dengan Google</h1><section class="card"><p class="status mut">${icon("kunci")} Belum diaktifkan</p><p>Login Google akan dibuka setelah pengaturan akun selesai. Sementara itu kamu tetap bisa belajar tanpa masuk.</p><a class="btn pri" href="/app/peta">Kembali ke peta</a></section>` });
export const layarGoogleGagal = (tidakAktif: boolean) => appPage({ title: "Gagal masuk", active: "profil", body: `<h1>Gagal masuk</h1><section class="card"><p>${tidakAktif ? "Akun ini sedang tidak aktif. Hubungi admin." : "Masuk dengan Google belum berhasil. Silakan coba lagi."}</p><a class="btn pri block" href="/masuk">Kembali ke halaman masuk</a></section>` });
export function layarImpor(anak: Anak[], n: number, t: number, csrf: string): string {
  const isi = [n ? `<b>${n}</b> catatan latihan` : "", t ? `<b>${t}</b> hasil tryout` : ""].filter(Boolean).join(" dan ");
  return appPage({ title: "Pindahkan hasil belajar", active: "profil", body: `<h1>Pindahkan hasil belajar</h1><section class="card"><p>Ada ${isi} yang dikerjakan di perangkat ini sebelum masuk. Pindahkan ke profil anak yang mana?</p>
<form method="post" action="/app/impor-tamu"><input type="hidden" name="csrf" value="${esc(csrf)}"><fieldset class="opts"><legend>Pilih profil</legend>${anak.map((a, i) => `<label class="opt"><input type="radio" name="anak" value="${esc(a.id)}" required${i === 0 ? " checked" : ""}><span class="k" aria-hidden="true">${i + 1}</span><span>${esc(a.nama_panggilan)}</span></label>`).join("")}</fieldset>
<button class="btn pri block" type="submit" name="aksi" value="pindahkan">Pindahkan</button><a class="btn block" href="/app/profil">Nanti saja</a></form></section>` });
}

import { esc } from "../util";
import { TEMA } from "../tokens";
import { appPage, icon } from "../app/layout";
import { AVATAR, MAKS_ANAK, type Anak } from "./repo";
import type { Pengguna } from "../auth/sesi";

const kartuWarna = (tema: string) => `<section class="card"><h2>Warna aplikasi</h2><p class="muted">Pilih warna utama yang kamu suka. Pilihan tersimpan di perangkat ini.</p><ul class="warna">${Object.entries(TEMA).map(([k, v]) => `<li><a href="/tema/${k}?kembali=/app/profil" style="--c:${v.swatch}"${k === tema ? ' aria-current="true"' : ""}><i></i>${esc(v.nama)}${k === tema ? '<span class="sr"> (dipakai)</span>' : ""}</a></li>`).join("")}</ul></section>`;
const kartuMode = (gelap: boolean) => `<section class="card"><h2>Tampilan</h2><ul class="warna">${([["terang", "Terang", "#FBF3E1"], ["gelap", "Gelap", "#141F1D"]] as const).map(([k, n, w]) => `<li><a href="/mode/${k}?kembali=/app/profil" style="--c:${w}"${(k === "gelap") === gelap ? ' aria-current="true"' : ""}><i></i>${n}${(k === "gelap") === gelap ? '<span class="sr"> (dipakai)</span>' : ""}</a></li>`).join("")}</ul></section>`;
const pesanKartu = (t: string) => t ? `<p class="callout" role="status">${esc(t)}</p>` : "";

export type StateProfil = { dbAktif: boolean; devLogin: boolean; pengguna: Pengguna | null; anak: Anak[]; csrf: string; dipakai?: string; admin?: boolean; tema: string; gelap?: boolean; pesan?: string; adaCatatanTamu: number };
export function layarProfil(s: StateProfil): string {
  let akun: string;
  if (!s.dbAktif) akun = `<section class="card"><p class="status mut">${icon("kunci")} Akun belum aktif</p><p>Akun dan simpan progres belum diaktifkan di versi pratinjau ini. Kamu tetap bisa belajar; catatan latihan tersimpan di perangkat ini.</p></section>`;
  else if (!s.pengguna) akun = `<section class="card"><h2>Masuk</h2><p>Orang tua masuk untuk menyimpan hasil anak. Guru masuk untuk membuat kelas.</p><a class="btn pri block" href="/masuk">Masuk</a></section>`;
  else {
    const penuh = s.anak.length >= MAKS_ANAK;
    akun = `<section class="card"><h2>Halo, ${esc(s.pengguna.nama)}</h2><p class="muted small">Profil anak: ${s.anak.length} dari ${MAKS_ANAK}</p>
${s.anak.length ? `<ul class="sw">${s.anak.map((a) => `<li><div><b>${esc(a.nama_panggilan)}</b><br><span class="muted small">Kelas 6${a.id === s.dipakai ? " · dipakai di perangkat ini" : ""}</span></div><div class="row">${a.id === s.dipakai ? "" : `<form method="post" action="/app/anak/${esc(a.id)}/pakai"><input type="hidden" name="csrf" value="${esc(s.csrf)}"><button class="btn" type="submit" aria-label="Pakai profil ${esc(a.nama_panggilan)}">Pakai</button></form>`}<form method="post" action="/app/anak/${esc(a.id)}/hapus"><input type="hidden" name="csrf" value="${esc(s.csrf)}"><button class="btn" type="submit" aria-label="Hapus profil ${esc(a.nama_panggilan)}">Hapus</button></form></div></li>`).join("")}</ul>` : `<p>Belum ada profil anak.</p>`}
${penuh ? `<p class="callout">Sudah ${MAKS_ANAK} profil. Hapus satu profil untuk menambah yang baru.</p>` : `${s.anak.length ? "<details><summary>Tambah profil anak</summary>" : ""}<form method="post" action="/app/anak" class="card">${s.anak.length ? "" : "<h3>Tambah profil anak</h3>"}<label for="nm"><b>Nama panggilan</b></label><input id="nm" name="nama" maxlength="30" required autocomplete="off" style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:0 14px;font:inherit;background:var(--surface);color:var(--fg)"><input type="hidden" name="csrf" value="${esc(s.csrf)}"><input type="hidden" name="avatar" value="${AVATAR[0]}"><button class="btn pri block" type="submit">Simpan profil</button><p class="small muted">Hanya nama panggilan. Tanpa tanggal lahir atau foto.</p></form>${s.anak.length ? "</details>" : ""}`}
${s.adaCatatanTamu && s.anak.length ? `<a class="btn block" href="/app/impor-tamu">Pindahkan ${s.adaCatatanTamu} catatan dari perangkat ini</a>` : ""}
</section>
<section class="card"><h2>Kelas dan diskusi</h2>${s.dipakai ? `<a class="btn block" href="/app/kelas">Masukkan kode kelas dari guru</a>` : ""}<a class="btn block" href="/app/diskusi">Diskusi orang tua dan guru</a><a class="btn block" href="/app/guru">Kelas saya (untuk guru)</a>${s.admin ? `<a class="btn block" href="/app/admin">Panel admin</a>` : ""}</section>
<section class="card"><h2>Akun</h2><div class="row"><form method="post" action="/keluar"><input type="hidden" name="csrf" value="${esc(s.csrf)}"><button class="btn" type="submit">Keluar</button></form><form method="post" action="/keluar/semua"><input type="hidden" name="csrf" value="${esc(s.csrf)}"><button class="btn" type="submit">Keluar dari semua perangkat</button></form></div></section>`;
  }
  return appPage({ title: "Profil", active: "profil", body: `<h1>Profil</h1>${pesanKartu(s.pesan ?? "")}${akun}<a class="btn block" href="/app/buku">Catatan latihan</a>${kartuMode(!!s.gelap)}${kartuWarna(s.tema)}<p class="small muted"><a href="/privasi">Kebijakan privasi</a></p>` });
}

const ALASAN: Record<string, string> = { diskusi: "Diskusi dan bantuan khusus untuk orang tua dan guru. Masuk dulu untuk membukanya.", peta: "Masuk dengan akun Google orang tua supaya progres anak tersimpan. Akun dibuat otomatis saat pertama kali masuk.", paket: "Akses Pro diurus orang tua atau guru. Masuk dulu untuk melihatnya." };
export function layarMasuk(dbAktif: boolean, devLogin: boolean, dari = ""): string {
  return appPage({ title: "Masuk", active: "profil", body: `<h1>Masuk</h1>
${Object.hasOwn(ALASAN, dari) ? `<p class="callout">${ALASAN[dari]}</p>` : ""}${dbAktif ? "" : `<p class="callout">Akun belum diaktifkan di versi pratinjau ini.</p>`}
<section class="card"><p>Untuk orang tua dan guru, pakai akun Google. Anak tidak perlu punya akun.</p><a class="btn pri block" href="/auth/google">Masuk dengan Google</a><p class="small muted">Kami hanya menyimpan nama dan email Anda, serta nama panggilan anak. <a href="/privasi">Kebijakan privasi</a></p></section>${dari === "peta" ? `<a class="btn block" href="/app/peta">Coba dulu tanpa masuk</a>` : ""}
${devLogin && dbAktif ? `<section class="card"><h2>Masuk uji coba</h2><p class="small muted">Hanya untuk pengembangan lokal.</p><form method="post" action="/auth/dev"><label for="dn"><b>Nama</b></label><input id="dn" name="nama" required maxlength="40" style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:0 14px;font:inherit;background:var(--surface);color:var(--fg)"><button class="btn pri block" type="submit">Masuk uji coba</button></form></section>` : ""}` });
}
export const layarGoogleBelum = () => appPage({ title: "Masuk dengan Google", active: "profil", body: `<h1>Masuk dengan Google</h1><section class="card"><p class="status mut">${icon("kunci")} Belum diaktifkan</p><p>Login Google akan dibuka setelah pengaturan akun selesai. Sementara itu kamu tetap bisa belajar tanpa masuk.</p><a class="btn pri" href="/app/peta">Kembali ke peta</a></section>` });
export const layarGoogleGagal = (tidakAktif: boolean) => appPage({ title: "Gagal masuk", active: "profil", body: `<h1>Gagal masuk</h1><section class="card"><p>${tidakAktif ? "Akun ini sedang tidak aktif. Hubungi admin." : "Masuk dengan Google belum berhasil. Silakan coba lagi."}</p><a class="btn pri block" href="/masuk">Kembali ke halaman masuk</a></section>` });
export function layarImpor(anak: Anak[], n: number, csrf: string): string {
  return appPage({ title: "Pindahkan catatan", active: "profil", body: `<h1>Pindahkan catatan</h1><section class="card"><p>Ada <b>${n}</b> catatan di perangkat ini. Pindahkan ke profil anak yang mana?</p>
<form method="post" action="/app/impor-tamu"><input type="hidden" name="csrf" value="${esc(csrf)}"><fieldset class="opts"><legend>Pilih profil</legend>${anak.map((a, i) => `<label class="opt"><input type="radio" name="anak" value="${esc(a.id)}" required${i === 0 ? " checked" : ""}><span class="k" aria-hidden="true">${i + 1}</span><span>${esc(a.nama_panggilan)}</span></label>`).join("")}</fieldset>
<button class="btn pri block" type="submit" name="aksi" value="pindahkan">Pindahkan</button><a class="btn block" href="/app/profil">Nanti saja</a></form></section>` });
}

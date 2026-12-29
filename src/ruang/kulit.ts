// Tiga ruang dengan menu, warna, dan pita nama sendiri: belajar (anak), orang tua, dan guru. Admin memakai adminPage.
import { appPage, icon, type ICON } from "../app/layout";
import { esc } from "../util";

export type Ruang = "anak" | "ortu" | "guru";
type Menu = [href: string, label: string, ic: keyof typeof ICON];
const RUANG: Record<Exclude<Ruang, "anak">, { nama: string; tema: string; menu: Menu[] }> = {
  ortu: { nama: "Ruang orang tua", tema: "biru", menu: [["/app/ortu", "Anak saya", "dasbor"], ["/app/kelas", "Kelas", "latihan"], ["/app/diskusi", "Tanya", "obrol"], ["/app/profil", "Akun", "profil"]] },
  guru: { nama: "Ruang guru", tema: "ungu", menu: [["/app/guru", "Kelas saya", "latihan"], ["/app/guru/soal", "Soal", "soal"], ["/app/diskusi", "Tanya", "obrol"], ["/app/profil", "Akun", "profil"]] },
};
export const NAMA_RUANG = { anak: "Anak", ortu: "Orang tua", guru: "Guru", akun: "Akun" };
export const adaRuang = (s: string | undefined): Ruang | undefined => (s === "anak" || s === "ortu" || s === "guru" ? s : undefined);
// Halaman milik satu ruang menentukan ruangnya; Akun, Tanya, dan sejenisnya mengikuti ruang terakhir.
export function ruangDari(path: string, cookie: string | undefined): { ruang: Ruang; tetap: boolean } {
  if (/^\/app\/(ortu|kelas|impor-tamu)(\/|$)/.test(path)) return { ruang: "ortu", tetap: true };
  if (/^\/app\/guru(\/|$)/.test(path)) return { ruang: "guru", tetap: true };
  if (/^\/app\/(profil|diskusi|lapor|ruang|paket)(\/|$)/.test(path)) return { ruang: adaRuang(cookie) ?? "ortu", tetap: false };
  return { ruang: "anak", tetap: true };
}
export function pakaiKulit(html: string, ruang: Ruang, path: string): string {
  if (ruang === "anak") return html;
  const r = RUANG[ruang], cocok = r.menu.map((m) => m[0]).filter((h) => path === h || path.startsWith(h + "/")).sort((a, b) => b.length - a.length)[0];
  const menu = r.menu.map(([h, l, ic]) => `<a href="${h}"${h === cocok ? ' aria-current="page"' : ""}>${icon(ic)}<span>${l}</span></a>`).join("");
  return html.replace(/<nav class="tabs"[\s\S]*?<\/nav>/, () => `<nav class="tabs t4" aria-label="Menu ${r.nama.toLowerCase()}">${menu}</nav>`)
    .replace("<header>", `<header class="kr">`)
    // Tanya sudah ada di menu bawah.
    .replace(/<li><a class="mi" href="\/app\/diskusi">[\s\S]*?<\/li>\n?/, "");
}
export const temaRuang = (ruang: Ruang) => (ruang === "anak" ? null : RUANG[ruang].tema);

const kartu = (href: string, w: string, ic: keyof typeof ICON, judul: string, isi: string, kini: boolean) => `<li><a href="${href}" style="--w:${w}"${kini ? ' aria-current="true"' : ""}><i>${icon(ic)}</i><span><b>${judul}</b><small>${isi}</small></span>${kini ? "<em>Sekarang</em>" : icon("panah")}</a></li>`;
export const layarRuang = (kini: Ruang | undefined, admin: boolean, nama: string) => appPage({ title: "Pilih ruang", active: "", nav: false, body: `<style>.lruang{list-style:none;margin:0;padding:0;display:grid;gap:14px}main .lruang{padding:0}.lruang a{display:flex;align-items:center;gap:14px;min-height:92px;padding:16px;border-radius:22px;background:var(--w);color:#1F2F3A;text-decoration:none}.lruang a:active{transform:scale(.98)}.lruang i{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:#FFFDF6}.lruang span{flex:1;min-width:0}.lruang b{display:block;font-size:19px;line-height:1.25}.lruang small{display:block;margin-top:3px;font-size:15px;line-height:1.4}.lruang em{flex:none;font-style:normal;font-size:12.5px;font-weight:800;padding:4px 10px;border-radius:99px;background:#1F2F3A;color:#fff}</style>
<h1>Siapa yang memakai sekarang?</h1><p>Masuk sebagai ${esc(nama)}. Bisa diganti kapan saja lewat tombol di kanan atas.</p><ul class="lruang">
${kartu("/app", "#CFEFE0", "main", "Anak belajar", "Petualangan, latihan, dan tryout.", kini === "anak")}
${kartu("/app/ortu", "#DBE6FD", "profil", "Orang tua", "Lihat hasil anak, atur profil anak, masukkan kode kelas.", kini === "ortu")}
${kartu("/app/guru", "#E8E2FB", "latihan", "Guru", "Buat kelas, pantau hasil siswa, baca soal dan kunci.", kini === "guru")}
${admin ? kartu("/app/admin", "#E9DFC8", "kunci", "Admin", "Kelola soal, video, diskusi, dan akun.", false) : ""}</ul>` });

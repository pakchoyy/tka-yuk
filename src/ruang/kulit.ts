// Dua ruang: keluarga (anak dan orang tua memakai satu beranda yang sama) dan guru. Admin memakai adminPage.
import { icon, type ICON } from "../app/layout";

export type Ruang = "keluarga" | "guru";
const MENU_GURU: Array<[href: string, label: string, ic: keyof typeof ICON]> = [["/app/guru", "Kelas", "latihan"], ["/app/guru/soal", "Soal", "soal"], ["/app/diskusi", "Tanya", "obrol"], ["/traktir", "Traktir", "kopi"], ["/app/profil", "Akun", "profil"]];
export const berandaRuang = (r: Ruang) => (r === "guru" ? "/app/guru" : "/app");
export const adaRuang = (s: string | undefined): Ruang | undefined => (s === "guru" ? "guru" : s ? "keluarga" : undefined);
// Halaman milik satu ruang menentukan ruangnya; Akun, Tanya, materi, dan sejenisnya mengikuti ruang terakhir.
export function ruangDari(path: string, cookie: string | undefined): { ruang: Ruang; tetap: boolean } {
  if (/^\/app\/guru(\/|$)/.test(path)) return { ruang: "guru", tetap: true };
  if (/^\/(traktir|app\/(profil|tes|ulasan|diskusi|lapor|paket|materi|latihan|tempat))(\/|$)/.test(path)) return { ruang: adaRuang(cookie) ?? "keluarga", tetap: false };
  return { ruang: "keluarga", tetap: true };
}
export function pakaiKulit(html: string, ruang: Ruang, path: string): string {
  if (ruang !== "guru") return html;
  const cocok = MENU_GURU.map((m) => m[0]).filter((h) => path === h || path.startsWith(h + "/")).sort((a, b) => b.length - a.length)[0];
  const menu = MENU_GURU.map(([h, l, ic]) => `<a href="${h}"${h === cocok ? ' aria-current="page"' : ""}>${icon(ic)}<span>${l}</span></a>`).join("");
  return html.replace(/<nav class="tabs"[\s\S]*?<\/nav>/, () => `<nav class="tabs" aria-label="Menu guru">${menu}</nav>`)
    .replace("<header>", `<header class="kr">`).replace('class="brand" href="/app"', 'class="brand" href="/app/guru"');
}

// Ikon final pilihan pemilik (buku tersenyum, latar teal). Ikut Worker sebagai Data, disajikan di /icons/*. Jangan digambar ulang.
import { Hono } from "hono";
import icon_192 from "./icons/icon-192.png";
import icon_512 from "./icons/icon-512.png";
import icon_maskable_192 from "./icons/icon-maskable-192.png";
import icon_maskable_512 from "./icons/icon-maskable-512.png";
import apple_touch_icon from "./icons/apple-touch-icon.png";
import favicon_16 from "./icons/favicon-16.png";
import favicon_32 from "./icons/favicon-32.png";
import favicon_48 from "./icons/favicon-48.png";
import favicon_ico from "./icons/favicon.ico";

const BERKAS: Record<string, ArrayBuffer> = {
  "icon-192.png": icon_192,
  "icon-512.png": icon_512,
  "icon-maskable-192.png": icon_maskable_192,
  "icon-maskable-512.png": icon_maskable_512,
  "apple-touch-icon.png": apple_touch_icon,
  "favicon-16.png": favicon_16,
  "favicon-32.png": favicon_32,
  "favicon-48.png": favicon_48,
  "favicon.ico": favicon_ico,
};
// Naikkan VERSI bila gambar ikon diganti, supaya browser mengambil yang baru.
const VERSI = "?v=3";
export const HEAD_IKON = `<link rel="preload" href="/font/baloo.woff2" as="font" type="font/woff2" crossorigin><link rel="icon" href="/icons/favicon.ico${VERSI}" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png${VERSI}"><link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png${VERSI}"><link rel="manifest" href="/manifest.webmanifest">`;
const entri = (berkas: string, ukuran: number, purpose: string) => ({ src: `/icons/${berkas}-${ukuran}.png${VERSI}`, sizes: `${ukuran}x${ukuran}`, type: "image/png", purpose });
const MANIFEST = JSON.stringify({
  id: "/app", name: "TKA Yuk | Bantu Persiapan TKA", short_name: "TKA Yuk", description: "Latihan TKA SD Matematika dan Bahasa Indonesia dengan pembahasan.",
  lang: "id", start_url: "/app", scope: "/", display: "standalone", background_color: "#FBF3E1", theme_color: "#FBF3E1",
  icons: [entri("icon", 192, "any"), entri("icon", 512, "any"), entri("icon-maskable", 192, "maskable"), entri("icon-maskable", 512, "maskable")],
});

export const ikon = new Hono();
const kirim = (nama: string) => {
  const isi = Object.hasOwn(BERKAS, nama) ? BERKAS[nama] : null;
  return isi && new Response(isi, { headers: { "Content-Type": nama.endsWith(".ico") ? "image/x-icon" : "image/png", "Cache-Control": "public, max-age=604800" } });
};
ikon.get("/icons/:nama", (c) => kirim(c.req.param("nama")) ?? c.notFound());
ikon.get("/favicon.ico", () => kirim("favicon.ico")!);
ikon.get("/icon.svg", (c) => c.redirect("/icons/favicon-32.png", 301)); // alamat ikon lama
ikon.get("/manifest.webmanifest", (c) => c.body(MANIFEST, 200, { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" }));

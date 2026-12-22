// Slide gambar di halaman depan. Diatur admin; tanpa slide, halaman depan memakai gambar petualangan bawaan.
export type Slide = { id: string; judul: string; alt: string; tujuan: string; urutan: number; aktif: number };
export type Tampilan = { bawaan: boolean; slides: Slide[] };
export const MAKS_SLIDE = 6, MAKS_BYTE = 900_000;
// Tujuan tombol slide: daftar tetap, jadi tidak bisa mengarah ke situs lain.
export const TUJUAN_SLIDE: Record<string, string> = { "": "Tanpa tombol", "/app/peta": "Peta petualangan", "/app/tryout": "Daftar tryout", "/app/misi/MATH-FRAC-01": "Misi Pulau Pecahan", "/masuk": "Masuk", "/masuk?ke=guru": "Masuk sebagai guru" };

export const semuaSlide = async (db: D1Database) =>
  (await db.prepare("SELECT id, judul, alt, tujuan, urutan, aktif FROM slides ORDER BY urutan, dibuat_pada").all()).results as Slide[];
export async function tampilan(db: D1Database): Promise<Tampilan> {
  const slides = (await semuaSlide(db)).filter((s) => s.aktif);
  const b = (await db.prepare("SELECT nilai FROM settings WHERE kunci = 'slide_bawaan'").all()).results[0] as { nilai: string } | undefined;
  return { slides, bawaan: b?.nilai !== "0" || !slides.length };
}
// Jenis dibaca dari isi berkas, bukan dari nama atau pengakuan browser.
export function jenisGambar(b: Uint8Array): string | null {
  const t = (i: number, s: string) => [...s].every((c, k) => b[i + k] === c.charCodeAt(0));
  if (t(0, "RIFF") && t(8, "WEBP")) return "image/webp";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && t(1, "PNG")) return "image/png";
  return null;
}
// Mengecilkan foto di perangkat admin sebelum dikirim.
export const SLIDE_JS = `(() => {
  const f = document.getElementById("slide-baru"), g = document.getElementById("gambar"), k = document.getElementById("gambar-k");
  if (!f || !g || !window.DataTransfer) return;
  g.addEventListener("change", async () => {
    const asal = g.files[0]; if (!asal || asal.type === "image/webp" && asal.size < 400000) return;
    k.textContent = "Mengecilkan gambar.";
    try {
      const b = await createImageBitmap(asal), s = Math.min(1, 1280 / Math.max(b.width, b.height)), c = document.createElement("canvas");
      c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
      const h = await new Promise((r) => c.toBlob(r, "image/webp", 0.82)); if (!h) throw 0;
      const d = new DataTransfer(); d.items.add(new File([h], "slide", { type: h.type })); g.files = d.files;
      k.textContent = "Gambar siap dikirim, " + Math.round(h.size / 1000) + " KB.";
    } catch { k.textContent = "Gambar ini tidak bisa dibaca. Coba JPG, PNG, atau WebP lain."; g.value = ""; }
  });
})();`;

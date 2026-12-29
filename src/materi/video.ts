// Video penjelasan: disimpan per potongan di D1, dikirim per bagian (Range) supaya bisa diputar di Android dan iPhone.
import type { Context, Hono } from "hono";
import type { Env } from "../env";
import { idBaru } from "../auth/sesi";
import { esc } from "../util";
import { MATERI, materiOleh } from "./isi";
import KOMPRES from "./kompres.klien.txt";

export const POTONG = 384 * 1024, MAKS_VIDEO = 15_000_000;
type Baris = { id: string; materi: string; jenis: string; ukuran: number; siap: number };
type C = Context<{ Bindings: Env }>;
type Admin = { db: D1Database; csrf: string; user: { id: string }; admin: boolean } | null;
const satu = async <T,>(db: D1Database, sql: string, ...p: unknown[]) => (await db.prepare(sql).bind(...p).all()).results[0] as T | undefined;
export const videoMateri = async (db: D1Database | undefined): Promise<Map<string, Baris>> => {
  if (!db) return new Map();
  try { return new Map(((await db.prepare("SELECT id, materi, jenis, ukuran, siap FROM video WHERE siap = 1").all()).results as Baris[]).map((x) => [x.materi, x])); } catch { return new Map(); }
};
const buka = (s: string) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const potongan = async (db: D1Database, id: string, n: number) => { const r = await satu<{ isi: string }>(db, "SELECT isi FROM video_potong WHERE id = ? AND n = ?", id, n); return r ? buka(r.isi) : null; };
// Jenis dibaca dari isi berkas: MP4 ("ftyp") atau WebM.
export const jenisVideo = (b: Uint8Array) => (String.fromCharCode(...b.subarray(4, 8)) === "ftyp" ? "video/mp4" : b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3 ? "video/webm" : null);

export function pasangVideoPublik(app: Hono<{ Bindings: Env }>) {
  app.get("/video/:id", async (c) => {
    const db = c.env?.DB, id = c.req.param("id"), v = db ? await satu<Baris>(db, "SELECT id, materi, jenis, ukuran, siap FROM video WHERE id = ? AND siap = 1", id) : undefined;
    if (!db || !v) return c.text("Tidak ditemukan", 404);
    const h: Record<string, string> = { "Content-Type": v.jenis, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=604800", "X-Content-Type-Options": "nosniff" };
    const m = /^bytes=(\d*)-(\d*)$/.exec(c.req.header("range") ?? "");
    if (m && (m[1] || m[2])) {
      const a = m[1] ? Number(m[1]) : Math.max(0, v.ukuran - Number(m[2])), minta = m[1] && m[2] ? Number(m[2]) : v.ukuran - 1;
      if (a >= v.ukuran || minta < a) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${v.ukuran}` } });
      const n = Math.floor(a / POTONG), b = Math.min(minta, v.ukuran - 1, (n + 1) * POTONG - 1), isi = await potongan(db, id, n);
      if (!isi) return c.text("Tidak ditemukan", 404);
      return new Response(isi.slice(a - n * POTONG, b + 1 - n * POTONG), { status: 206, headers: { ...h, "Content-Range": `bytes ${a}-${b}/${v.ukuran}`, "Content-Length": String(b - a + 1) } });
    }
    let n = 0; const akhir = Math.ceil(v.ukuran / POTONG);
    return new Response(new ReadableStream({ async pull(k) { const isi = n < akhir ? await potongan(db, id, n++) : null; if (isi) k.enqueue(isi); else k.close(); } }), { headers: { ...h, "Content-Length": String(v.ukuran) } });
  });
  app.get("/js/video.js", (c) => c.body(VIDEO_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }));
  app.get("/js/kompres.js", (c) => c.body(KOMPRES, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=3600" }));
}

export function pasangVideoAdmin(app: Hono<{ Bindings: Env }>, { siapa, layar, catat }: { siapa: (c: C) => Promise<Admin>; layar: (t: string, b: string) => string; catat: (db: D1Database, u: string, aksi: string, detail: string) => Promise<unknown> }) {
  const tolak = (c: C) => c.text("Tidak ditemukan", 404);
  const tulis = async (c: C) => { const s = await siapa(c), o = c.req.header("origin"); return s?.admin && (!o || o === new URL(c.req.url).origin) && c.req.header("x-csrf") === s.csrf ? s : null; };
  app.get("/app/admin/video", async (c) => {
    const s = await siapa(c); if (!s?.admin) return tolak(c);
    const ada = await videoMateri(s.db);
    const kartu = (mapel: string) => `<h2>${mapel}</h2>${MATERI.filter((m) => m.mapel === mapel).map((m) => { const v = ada.get(m.slug);
      return `<section class="card vk" data-materi="${m.slug}"><h3>${esc(m.judul)}</h3>${v ? `<p class="status ok">Ada video, ${(v.ukuran / 1e6).toFixed(1).replace(".", ",")} MB</p>` : `<p class="small muted">Belum ada video. Anak melihat gambar dan penjelasan.</p>`}
<p class="vs" role="status" hidden></p><progress max="100" value="0" hidden aria-label="Proses unggah"></progress>
<div class="row"><label class="btn${v ? "" : " pri"}">${v ? "Ganti video" : "Pilih video"}<input type="file" accept="video/*" class="sr"></label>${v ? `<button class="btn" type="button" data-hapus="${v.id}">Hapus video</button>` : ""}<a class="btn" href="/app/materi/${m.slug}">Lihat halaman</a></div></section>`; }).join("")}`;
    return c.html(layar("Video penjelasan", `<style>#video-admin{display:grid;gap:16px}#video-admin h2{margin-top:14px}.vk h3{margin:0;font-size:17px}.vk progress{width:100%;height:14px;accent-color:var(--pri)}.vk label.btn{position:relative;cursor:pointer}.vk label.btn:focus-within{outline:3px solid var(--fg);outline-offset:2px}.vk [hidden]{display:none}</style><h1>Video penjelasan</h1><p>Satu materi berisi satu video. Pilih video langsung dari HP atau laptop. Ukurannya dikecilkan otomatis sebelum diunggah. Paling lama sekitar 8 menit, dan 1 sampai 3 menit paling enak ditonton anak.</p><div id="video-admin" data-csrf="${esc(s.csrf)}">${kartu("Matematika")}${kartu("Bahasa Indonesia")}</div><script src="/js/video.js" defer></script>`));
  });
  app.post("/app/admin/video/:materi/mulai", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const materi = c.req.param("materi"), ukuran = Number(c.req.query("ukuran"));
    if (!materiOleh(materi) || !Number.isInteger(ukuran) || ukuran < 1000 || ukuran > MAKS_VIDEO) return c.json({ pesan: "Video harus MP4 dan paling besar 15 MB." }, 400);
    const id = idBaru(), lama = Date.now() - 86400_000;
    await s.db.batch([
      s.db.prepare("DELETE FROM video_potong WHERE id IN (SELECT id FROM video WHERE siap = 0 AND dibuat_pada < ?)").bind(lama),
      s.db.prepare("DELETE FROM video WHERE siap = 0 AND dibuat_pada < ?").bind(lama),
      s.db.prepare("INSERT INTO video (id, materi, jenis, ukuran, siap, dibuat_pada) VALUES (?,?,'',?,0,?)").bind(id, materi, ukuran, Date.now()),
    ]);
    return c.json({ id, potong: POTONG });
  });
  app.post("/app/admin/video/:id/potong/:n", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const id = c.req.param("id"), n = Number(c.req.param("n")), v = await satu<Baris>(s.db, "SELECT id, materi, jenis, ukuran, siap FROM video WHERE id = ? AND siap = 0", id);
    const isi = await c.req.text();
    if (!v || !Number.isInteger(n) || n < 0 || n >= Math.ceil(v.ukuran / POTONG)) return c.json({ pesan: "Unggahan tidak dikenali. Ulangi dari awal." }, 400);
    const byte = Math.min(POTONG, v.ukuran - n * POTONG);
    if (isi.length !== Math.ceil(byte / 3) * 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(isi)) return c.json({ pesan: "Potongan video rusak. Ulangi dari awal." }, 400);
    if (n === 0) {
      const jenis = jenisVideo(buka(isi.slice(0, 64))); if (!jenis) return c.json({ pesan: "Berkas ini bukan video MP4." }, 400);
      await s.db.prepare("UPDATE video SET jenis = ? WHERE id = ?").bind(jenis, id).all();
    }
    await s.db.prepare("INSERT OR REPLACE INTO video_potong (id, n, isi) VALUES (?,?,?)").bind(id, n, isi).all();
    return c.json({ ok: true });
  });
  app.post("/app/admin/video/:id/selesai", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const id = c.req.param("id"), v = await satu<Baris>(s.db, "SELECT id, materi, jenis, ukuran, siap FROM video WHERE id = ? AND siap = 0", id);
    const j = await satu<{ n: number }>(s.db, "SELECT COUNT(*) n FROM video_potong WHERE id = ?", id);
    if (!v || !v.jenis || j?.n !== Math.ceil(v.ukuran / POTONG)) return c.json({ pesan: "Unggahan belum lengkap. Ulangi dari awal." }, 400);
    await s.db.batch([
      s.db.prepare("DELETE FROM video_potong WHERE id IN (SELECT id FROM video WHERE materi = ? AND id <> ?)").bind(v.materi, id),
      s.db.prepare("DELETE FROM video WHERE materi = ? AND id <> ?").bind(v.materi, id),
      s.db.prepare("UPDATE video SET siap = 1 WHERE id = ?").bind(id),
    ]);
    await catat(s.db, s.user.id, "video_pasang", v.materi);
    return c.json({ ok: true });
  });
  app.post("/app/admin/video/:id/hapus", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const id = c.req.param("id");
    await s.db.batch([s.db.prepare("DELETE FROM video_potong WHERE id = ?").bind(id), s.db.prepare("DELETE FROM video WHERE id = ?").bind(id)]);
    await catat(s.db, s.user.id, "video_hapus", id);
    return c.json({ ok: true });
  });
}

const VIDEO_JS = `(() => {
  const akar = document.getElementById("video-admin"); if (!akar) return;
  const kirim = async (u, body) => {
    for (let i = 0; ; i++) {
      let r; try { r = await fetch("/app/admin/video/" + u, { method: "POST", headers: { "x-csrf": akar.dataset.csrf, "content-type": "text/plain" }, body }); } catch { r = null; }
      if (r && r.ok) return r.json();
      if (r && r.status < 500) throw new Error(((await r.json().catch(() => ({}))).pesan) || "Ditolak. Muat ulang halaman, lalu masuk lagi.");
      if (i === 3) throw new Error("Sambungan terputus. Coba lagi.");
      await new Promise((s) => setTimeout(s, 1000 * (i + 1)));
    }
  };
  const b64 = (blob) => new Promise((y, n) => { const f = new FileReader(); f.onload = () => y(String(f.result).split(",")[1]); f.onerror = n; f.readAsDataURL(blob); });
  // Alat pengecil hanya diunduh saat ada video yang dipilih.
  const alat = () => window.kecilkanVideo ? Promise.resolve() : new Promise((y, n) => { const s = document.createElement("script"); s.src = "/js/kompres.js"; s.onload = y; s.onerror = () => { s.remove(); n(new Error("x")); }; document.head.append(s); });
  const mb = (n) => (n / 1e6).toFixed(1).replace(".", ",") + " MB";
  const kecilkan = async (f, kabar) => {
    try { await alat(); const h = await window.kecilkanVideo(f, MAKS, kabar); return h.size < f.size || f.size > MAKS || !/mp4|webm/.test(f.type) ? h : f; }
    catch (x) {
      if (f.size <= MAKS && /mp4|webm/.test(f.type)) return f;
      throw window.kecilkanVideo && x instanceof window.kecilkanVideo.Pesan ? x : new Error("Video ini " + mb(f.size) + " dan gagal dikecilkan. Coba lagi lewat Chrome di laptop.");
    }
  };
  const MAKS = ${MAKS_VIDEO};
  let sibuk = false;
  addEventListener("beforeunload", (e) => { if (sibuk) e.preventDefault(); });
  akar.addEventListener("change", async (e) => {
    const inp = e.target, asli = inp.files && inp.files[0], k = inp.closest(".vk"); if (!asli || !k) return;
    const st = k.querySelector(".vs"), pr = k.querySelector("progress"), bilang = (t) => { st.hidden = false; st.textContent = t; };
    if (sibuk) { bilang("Tunggu unggahan yang lain selesai dulu."); inp.value = ""; return; }
    sibuk = true; pr.hidden = false; pr.value = 0; bilang("Mengecilkan video. Jangan tutup halaman ini.");
    let layar; try { layar = await navigator.wakeLock.request("screen"); } catch {}
    try {
      const f = await kecilkan(asli, (p) => { pr.value = Math.round(100 * p); bilang("Mengecilkan video, " + Math.round(100 * p) + "%. Jangan tutup halaman ini."); });
      pr.value = 0; bilang((f.size < asli.size ? "Ukuran dari " + mb(asli.size) + " menjadi " + mb(f.size) + ". " : "") + "Mengunggah. Jangan tutup halaman ini.");
      const m = await kirim(k.dataset.materi + "/mulai?ukuran=" + f.size, ""), n = Math.ceil(f.size / m.potong);
      for (let i = 0; i < n; i++) { await kirim(m.id + "/potong/" + i, await b64(f.slice(i * m.potong, (i + 1) * m.potong))); pr.value = Math.round(100 * (i + 1) / n); }
      await kirim(m.id + "/selesai", ""); sibuk = false; location.reload();
    } catch (x) { sibuk = false; pr.hidden = true; inp.value = ""; bilang(x.message); } finally { if (layar) layar.release().catch(() => {}); }
  });
  akar.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-hapus]"); if (!b || sibuk) return;
    if (b.dataset.yakin !== "1") { b.dataset.yakin = "1"; b.textContent = "Tekan lagi untuk menghapus"; return; }
    try { await kirim(b.dataset.hapus + "/hapus", ""); location.reload(); } catch (x) { const st = b.closest(".vk").querySelector(".vs"); st.hidden = false; st.textContent = x.message; }
  });
})();`;

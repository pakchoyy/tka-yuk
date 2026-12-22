// Rute slide: gambar publik dan pengaturan khusus admin.
import type { Context, Hono } from "hono";
import type { Env } from "../env";
import { idBaru } from "../auth/sesi";
import { esc } from "../util";
import { MAKS_BYTE, MAKS_SLIDE, SLIDE_JS, TUJUAN_SLIDE, jenisGambar, semuaSlide, type Slide } from "./inti";

type C = Context<{ Bindings: Env }>;
type Admin = { db: D1Database; csrf: string; user: { id: string }; admin: boolean } | null;
type Alat = {
  siapa: (c: C) => Promise<Admin>; tulis: (c: C) => Promise<(NonNullable<Admin> & { f: Record<string, unknown> }) | null>;
  layar: (t: string, b: string) => string; gaya: string; catat: (db: D1Database, u: string, aksi: string, detail: string) => Promise<unknown>;
};
const PESAN: Record<string, string> = { ok: "Tersimpan.", isi: "Belum tersimpan: judul dan keterangan gambar wajib diisi.", gambar: "Belum tersimpan: pilih gambar JPG, PNG, atau WebP, paling besar 900 KB.", penuh: `Sudah ${MAKS_SLIDE} slide. Hapus satu dulu.` };

export function pasangSlide(app: Hono<{ Bindings: Env }>, { siapa, tulis, layar, gaya, catat }: Alat) {
  const tolak = (c: C) => c.text("Tidak ditemukan", 404);
  const kembali = (c: C, p: string) => c.redirect(`/app/admin/slide?p=${p}`, 302);
  // Id baru untuk setiap gambar, jadi aman disimpan lama di browser.
  app.get("/img/slide/:id", async (c) => {
    const r = c.env.DB ? (await c.env.DB.prepare("SELECT jenis, gambar FROM slides WHERE id = ?").bind(c.req.param("id")).all()).results[0] as { jenis: string; gambar: ArrayLike<number> } | undefined : undefined;
    if (!r) return tolak(c);
    return new Response(new Uint8Array(r.gambar), { headers: { "Content-Type": r.jenis, "Cache-Control": "public, max-age=604800", "X-Content-Type-Options": "nosniff" } });
  });
  app.get("/js/slide.js", (c) => c.body(SLIDE_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" }));

  const cek = (n: string, on: boolean, label: string) => `<label class="opt"><input type="checkbox" name="${n}"${on ? " checked" : ""}><span class="k" aria-hidden="true">✓</span><span>${label}</span></label>`;
  const isian = (x: string, s: Partial<Slide>) => `<label for="judul${x}"><b>Judul di gambar</b></label><input id="judul${x}" name="judul" maxlength="40" required value="${esc(s.judul ?? "")}" ${gaya}>
<label for="alt${x}"><b>Keterangan gambar</b> (dibacakan untuk yang tidak bisa melihat)</label><input id="alt${x}" name="alt" maxlength="160" required value="${esc(s.alt ?? "")}" ${gaya}>
<label for="tujuan${x}"><b>Kalau ditekan, buka</b></label><select id="tujuan${x}" name="tujuan" ${gaya}>${Object.entries(TUJUAN_SLIDE).map(([k, v]) => `<option value="${k}"${k === (s.tujuan ?? "") ? " selected" : ""}>${v}</option>`).join("")}</select>
<label for="urutan${x}"><b>Urutan</b></label><input id="urutan${x}" name="urutan" type="number" min="1" max="99" required value="${s.urutan ?? 1}" ${gaya}>`;
  app.get("/app/admin/slide", async (c) => {
    const s = await siapa(c); if (!s?.admin) return tolak(c);
    const semua = await semuaSlide(s.db), h = `<input type="hidden" name="csrf" value="${esc(s.csrf)}">`;
    const b = (await s.db.prepare("SELECT nilai FROM settings WHERE kunci = 'slide_bawaan'").all()).results[0] as { nilai: string } | undefined;
    const p = PESAN[Object.hasOwn(PESAN, c.req.query("p") ?? "") ? c.req.query("p")! : ""];
    return c.html(layar("Gambar halaman depan", `<h1>Gambar halaman depan</h1>${p ? `<p class="callout" role="status">${p}</p>` : ""}
<form method="post" action="/app/admin/slide/bawaan" class="card"><h2>Gambar bawaan</h2>${h}${cek("bawaan", b?.nilai !== "0", "Tampilkan gambar petualangan sebagai slide pertama")}<p class="small muted">Kalau belum ada slide lain yang tampil, gambar ini selalu dipakai.</p><button class="btn block" type="submit">Simpan</button></form>
${semua.map((x, i) => `<form method="post" action="/app/admin/slide/${esc(x.id)}" class="card"><h2>${esc(x.judul)}</h2><img src="/img/slide/${esc(x.id)}" alt="${esc(x.alt)}" loading="lazy" style="display:block;width:100%;max-width:320px;aspect-ratio:640/616;object-fit:cover;border-radius:14px">${h}${isian(String(i), x)}${cek("aktif", !!x.aktif, "Tampilkan slide ini")}<div class="row"><button class="btn pri" type="submit" name="aksi" value="simpan">Simpan</button><button class="btn" type="submit" name="aksi" value="hapus" formnovalidate>Hapus slide</button></div></form>`).join("")}
${semua.length >= MAKS_SLIDE ? `<p class="callout">${PESAN.penuh}</p>` : `<form id="slide-baru" method="post" action="/app/admin/slide" enctype="multipart/form-data" class="card"><h2>Tambah slide</h2>${h}<label for="gambar"><b>Gambar</b></label><input id="gambar" name="gambar" type="file" accept="image/webp,image/jpeg,image/png" required ${gaya}><p id="gambar-k" class="small muted" role="status">Paling pas gambar hampir persegi. Foto besar dikecilkan otomatis.</p>${isian("-baru", { urutan: Math.min(99, semua.length + 1) })}<button class="btn pri block" type="submit">Tambah slide</button></form><script src="/js/slide.js" defer></script>`}
<a class="btn block" href="/">Lihat halaman depan</a><a class="btn block" href="/app/admin">Kembali</a>`));
  });

  const baca = (f: Record<string, unknown>) => {
    const t = (k: string, n: number) => String(f[k] ?? "").replace(/\s+/g, " ").trim().slice(0, n), u = Number(f.urutan);
    const judul = t("judul", 40), alt = t("alt", 160), tujuan = t("tujuan", 60);
    return judul && alt && Object.hasOwn(TUJUAN_SLIDE, tujuan) && Number.isInteger(u) && u >= 1 && u <= 99 ? { judul, alt, tujuan, urutan: u } : null;
  };
  app.post("/app/admin/slide", async (c) => {
    const s = await tulis(c); if (!s?.admin) return tolak(c);
    if ((await semuaSlide(s.db)).length >= MAKS_SLIDE) return kembali(c, "penuh");
    const d = baca(s.f), g = s.f.gambar; if (!d) return kembali(c, "isi");
    if (!g || typeof g === "string" || (g as File).size > MAKS_BYTE) return kembali(c, "gambar");
    const isi = new Uint8Array(await (g as File).arrayBuffer()), jenis = jenisGambar(isi); if (!jenis) return kembali(c, "gambar");
    const id = idBaru();
    await s.db.prepare("INSERT INTO slides (id, judul, alt, tujuan, urutan, aktif, jenis, gambar, dibuat_pada) VALUES (?,?,?,?,?,1,?,?,?)").bind(id, d.judul, d.alt, d.tujuan, d.urutan, jenis, isi, Date.now()).all();
    await catat(s.db, s.user.id, "slide_tambah", id);
    return kembali(c, "ok");
  });
  app.post("/app/admin/slide/bawaan", async (c) => {
    const s = await tulis(c); if (!s?.admin) return tolak(c);
    await s.db.prepare("INSERT OR REPLACE INTO settings (kunci, nilai) VALUES ('slide_bawaan', ?)").bind(s.f.bawaan !== undefined ? "1" : "0").all();
    return kembali(c, "ok");
  });
  app.post("/app/admin/slide/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return tolak(c);
    const id = c.req.param("id"), hapus = s.f.aksi === "hapus", d = baca(s.f);
    if (hapus) await s.db.prepare("DELETE FROM slides WHERE id = ?").bind(id).all();
    else if (!d) return kembali(c, "isi");
    else await s.db.prepare("UPDATE slides SET judul = ?, alt = ?, tujuan = ?, urutan = ?, aktif = ? WHERE id = ?").bind(d.judul, d.alt, d.tujuan, d.urutan, s.f.aktif !== undefined ? 1 : 0, id).all();
    await catat(s.db, s.user.id, hapus ? "slide_hapus" : "slide_ubah", id);
    return kembali(c, "ok");
  });
}

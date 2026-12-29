// Ulasan orang tua dan guru. Hanya dari akun yang masuk, satu per akun; tidak pernah diisi contoh.
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import type { Env } from "./env";
import { bacaSesi, csrfDari } from "./auth/sesi";
import { adminPage, appPage } from "./app/layout";
import { adalahAdmin } from "./admin/rute";
import { esc } from "./util";

type C = Context<{ Bindings: Env }>;
export type Ulasan = { user_id: string; nama: string; peran: "ortu" | "guru"; bintang: number; isi: string; disembunyikan_pada: number | null };
const PERAN = { ortu: "Orang tua", guru: "Guru" } as const;
export const ulasanTampil = async (db: D1Database, n: number) => (await db.prepare("SELECT * FROM reviews WHERE disembunyikan_pada IS NULL ORDER BY dibuat_pada DESC LIMIT ?").bind(n).all()).results as unknown as Ulasan[];
export const sudahUlas = async (db: D1Database, id: string) => (await db.prepare("SELECT 1 FROM reviews WHERE user_id = ?").bind(id).all()).results.length > 0;
const bintang = (n: number) => `<span class="bt" role="img" aria-label="${n} dari 5 bintang">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`;
export const ULASAN_CSS = `.bt{color:#B86E00;font-size:20px;letter-spacing:2px;line-height:1}.bt i{font-style:normal;opacity:.25}[data-mode=gelap] .bt{color:#FFC94D}.ul{margin:0;padding:18px;border-radius:24px;background:var(--surface);color:var(--fg)}.ul blockquote{margin:10px 0 12px;font-size:17px;line-height:1.5;overflow-wrap:anywhere}.ul figcaption{font-size:15px;color:var(--mut)}.ul figcaption b{color:var(--fg)}`;
export const kartuUlasan = (u: Ulasan) => `<figure class="ul">${bintang(u.bintang)}<blockquote>${esc(u.isi)}</blockquote><figcaption><b>${esc(u.nama)}</b>, ${PERAN[u.peran].toLowerCase()}</figcaption></figure>`;
export const ajakUlas = `<section class="card soft"><h2>Bagaimana TKA Yuk menurut Anda?</h2><p>Ulasan Anda tampil di halaman depan dan membantu orang tua lain.</p><a class="btn block" href="/app/ulasan">Tulis ulasan</a></section>`;
// Tautan dan nomor telepon ditolak supaya halaman depan tidak dipakai promosi.
export const isiSalah = (nama: string, isi: string) => nama.length < 2 || nama.length > 30 || isi.length < 10 || isi.length > 300 || /https?:|www\.|\.(com|id|net|xyz)\b|(\d[\s.-]?){8,}/i.test(nama + " " + isi);

export function pasangUlasan(app: Hono<{ Bindings: Env }>) {
  async function siapa(c: C) {
    const token = getCookie(c, "sesi"), user = c.env.DB ? await bacaSesi(c.env.DB, token, Date.now()) : null; if (!user || !token) return null;
    return { db: c.env.DB!, user, admin: user.peran.includes("admin") || adalahAdmin(c.env, user.email ?? ""), csrf: await csrfDari(token) };
  }
  const sah = (c: C, csrf: string, f: Record<string, unknown>) => { const o = c.req.header("origin"); return (!o || o === new URL(c.req.url).origin) && f.csrf === csrf; };
  app.get("/app/ulasan", async (c) => {
    if (!c.env?.DB) return c.redirect("/app", 302);
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=ulasan", 302);
    const u = (await s.db.prepare("SELECT * FROM reviews WHERE user_id = ?").bind(s.user.id).all()).results[0] as unknown as Ulasan | undefined, p = c.req.query("p");
    const pr = u?.peran ?? (getCookie(c, "ruang") === "guru" ? "guru" : "ortu");
    return c.html(appPage({ title: "Tulis ulasan", active: "profil", body: `<style>${ULASAN_CSS}.pbt{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;border:0;margin:0;padding:0}.pbt legend{padding:0 0 8px;font-weight:700}.pbt label{position:relative;display:grid;place-items:center;min-height:56px;border-radius:16px;background:var(--bg);font-weight:900;font-size:19px;cursor:pointer}.pbt.dua{grid-template-columns:1fr 1fr}.pbt.dua label{font-size:16px}.pbt input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}.pbt label:has(input:checked){background:var(--acc);color:var(--on-acc)}.pbt label:has(input:focus-visible){outline:3px solid var(--pri);outline-offset:2px}.uis{width:100%;min-height:50px;border-radius:14px;border:2px solid var(--rule);padding:10px 14px;font:inherit;font-size:16px;background:var(--surface);color:var(--fg)}</style>
<h1>Tulis ulasan</h1>${p === "ok" ? `<p class="callout" role="status">Terima kasih! Ulasan Anda sudah tampil di <a href="/#ulasan">halaman depan</a>.</p>` : p === "salah" ? `<p class="callout" role="alert">Belum tersimpan. Pilih bintang, lalu tulis 10 sampai 300 huruf tanpa tautan atau nomor telepon.</p>` : ""}
<form method="post" action="/app/ulasan" class="card"><input type="hidden" name="csrf" value="${s.csrf}"><fieldset class="pbt"><legend>Berapa bintang?</legend>${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="bintang" value="${n}" required${u?.bintang === n ? " checked" : ""} aria-label="${n} bintang">${n}★</label>`).join("")}</fieldset>
<fieldset class="pbt dua"><legend>Anda sebagai</legend>${(["ortu", "guru"] as const).map((k) => `<label><input type="radio" name="peran" value="${k}" required${pr === k ? " checked" : ""}>${PERAN[k]}</label>`).join("")}</fieldset>
<div><label for="un">Nama yang ditampilkan</label><input id="un" class="uis" name="nama" maxlength="30" required value="${esc(u?.nama ?? (s.user.nama || "").split(" ")[0])}"></div>
<div><label for="ui">Ulasan Anda</label><textarea id="ui" class="uis" name="isi" rows="4" minlength="10" maxlength="300" required>${esc(u?.isi ?? "")}</textarea></div>
<p class="small muted">Nama dan ulasan ini bisa dibaca siapa saja di halaman depan. Jangan tulis nama lengkap anak.</p><button class="btn pri block" type="submit">Kirim ulasan</button></form>${u ? `<form method="post" action="/app/ulasan/hapus"><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn block" type="submit">Hapus ulasan saya</button></form>` : ""}` }));
  });
  app.post("/app/ulasan", async (c) => {
    const s = await siapa(c), f = await c.req.parseBody(); if (!s || !sah(c, s.csrf, f)) return c.text("Ditolak", 403);
    const nama = String(f.nama ?? "").trim(), isi = String(f.isi ?? "").replace(/\s+/g, " ").trim(), b = Number(f.bintang), peran = String(f.peran);
    if (!Number.isInteger(b) || b < 1 || b > 5 || !Object.hasOwn(PERAN, peran) || isiSalah(nama, isi)) return c.redirect("/app/ulasan?p=salah", 302);
    // Yang sudah disembunyikan admin tetap tersembunyi walau diubah.
    await s.db.prepare("INSERT INTO reviews (user_id, nama, peran, bintang, isi, dibuat_pada) VALUES (?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET nama = excluded.nama, peran = excluded.peran, bintang = excluded.bintang, isi = excluded.isi, dibuat_pada = excluded.dibuat_pada").bind(s.user.id, nama, peran, b, isi, Date.now()).all();
    return c.redirect("/app/ulasan?p=ok", 302);
  });
  app.post("/app/ulasan/hapus", async (c) => {
    const s = await siapa(c); if (!s || !sah(c, s.csrf, await c.req.parseBody())) return c.text("Ditolak", 403);
    await s.db.prepare("DELETE FROM reviews WHERE user_id = ?").bind(s.user.id).all();
    return c.redirect("/app/ulasan", 302);
  });
  app.get("/app/admin/ulasan", async (c) => {
    const s = await siapa(c); if (!s?.admin) return c.text("Tidak ditemukan", 404);
    const r = (await s.db.prepare("SELECT * FROM reviews ORDER BY dibuat_pada DESC LIMIT 100").all()).results as unknown as Ulasan[];
    return c.html(adminPage("Ulasan", "", `<style>${ULASAN_CSS}</style><h1>Ulasan</h1><p>Ulasan baru langsung tampil di halaman depan. Sembunyikan yang tidak pantas.</p>${r.length ? r.map((u) => `<section>${kartuUlasan(u)}<form method="post" action="/app/admin/ulasan/${esc(u.user_id)}" style="margin-top:10px"><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn block" type="submit">${u.disembunyikan_pada ? "Tampilkan lagi" : "Sembunyikan"}</button></form></section>`).join("") : "<p>Belum ada ulasan.</p>"}`));
  });
  app.post("/app/admin/ulasan/:id", async (c) => {
    const s = await siapa(c); if (!s?.admin || !sah(c, s.csrf, await c.req.parseBody())) return c.text("Ditolak", 403);
    await s.db.prepare("UPDATE reviews SET disembunyikan_pada = CASE WHEN disembunyikan_pada IS NULL THEN ? ELSE NULL END WHERE user_id = ?").bind(Date.now(), c.req.param("id")).all();
    return c.redirect("/app/admin/ulasan", 302);
  });
}

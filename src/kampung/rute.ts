// Rute Misi 1. Kunci dan penilaian di server; catatan memakai mekanisme yang sama dengan misi lain (cookie "buku").
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import type { Env } from "../env";
import type { Catatan } from "../app/buku";
import { KODE, SOAL } from "./data";
import { misiKampung } from "./layar";
import { KAMPUNG_JS } from "./klien";

export function pasangKampung(app: Hono<{ Bindings: Env }>, alat: { simpan: (c: Context, e: Catatan) => void; baca: (c: Context) => Catatan[] }) {
  const dasar = `/app/misi/${KODE}`;
  const angka = (v: string | undefined, maks: number) => (v !== undefined && /^\d$/.test(v) && Number(v) <= maks ? Number(v) : null);
  app.get("/js/kampung.js", (c) => c.body(KAMPUNG_JS, 200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=300" }));
  app.get(dasar, (c) => c.html(misiKampung()));
  app.get(`${dasar}/periksa`, (c) => {
    const s = angka(c.req.query("s"), SOAL.length - 1); if (s === null) return c.json({ galat: "soal" }, 400);
    const b = SOAL[s];
    if (c.req.query("lihat")) return c.json({ kunci: b.kunci, bahas: b.bahas });
    const pilih = angka(c.req.query("pilih"), b.opsi.length - 1); if (pilih === null) return c.json({ galat: "pilih" }, 400);
    const benar = pilih === b.kunci, pertama = c.req.query("ke") === "1";
    // Percobaan pertama ("m") disimpan terpisah dari keberhasilan setelah mencoba lagi ("d").
    if (pertama || benar) alat.simpan(c, { t: Date.now(), k: KODE, j: "L", i: b.id, v: benar ? 1 : 0, m: pertama ? "m" : "d" });
    return c.json(benar ? { benar, kunci: b.kunci, bahas: b.bahas } : { benar });
  });
  app.get(`${dasar}/selesai`, (c) => {
    const catatan = alat.baca(c);
    const pertama = SOAL.map((b) => catatan.find((e) => e.i === b.id && e.m === "m"));
    if (pertama.some((e) => !e)) return c.json({ galat: "belum lengkap" }, 400);
    const benar = pertama.filter((e) => e!.v === 1).length;
    alat.simpan(c, { t: Date.now(), k: KODE, j: "C", i: `${KODE}-C1`, v: Math.round((100 * benar) / SOAL.length), m: "m" });
    return c.json({ benar, total: SOAL.length, akun: !!getCookie(c, "anak") });
  });
  app.get(`${dasar}/*`, (c) => c.redirect(dasar, 302));
}

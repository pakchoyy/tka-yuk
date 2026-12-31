// Data diri wajib (peran dan nomor WhatsApp) sesudah masuk. Peran akun menentukan menu: orang tua atau guru, tidak campur.
import type { Context, Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { appPage } from "../app/layout";
import { esc } from "../util";
import { adalahAdmin } from "../admin/rute";

type C = Context<{ Bindings: Env }>;
export type Kontak = { peran: "ortu" | "guru"; wa: string; promo: number };
// 08…, 628…, atau +628… menjadi 628…; null bila bukan nomor HP Indonesia.
export function rapikanWa(s: string): string | null {
  const m = s.replace(/[\s().-]/g, "").match(/^(?:\+?62|0)(8\d{8,11})$/);
  return m ? "62" + m[1] : null;
}
export const kontakDari = async (db: D1Database, userId: string) => (await db.prepare("SELECT peran, wa, promo FROM kontak WHERE user_id = ?").bind(userId).all()).results[0] as Kontak | undefined;
export const simpanKontak = (db: D1Database, userId: string, k: Kontak, now: number) =>
  db.prepare("INSERT INTO kontak (user_id, peran, wa, promo, diisi_pada) VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET peran = excluded.peran, wa = excluded.wa, promo = excluded.promo").bind(userId, k.peran, k.wa, k.promo, now).all();

const aman = (k: string | undefined, d: string) => (k && /^\/app(\/|\?|$)/.test(k) && !k.includes("\\") && !k.startsWith("/app/data") ? k : d);
export const rumah = (p: "ortu" | "guru") => (p === "guru" ? "/app/guru" : "/app");
const HANYA_ORTU = /^\/app$|^\/app\/(kelas|buku|tryout|impor-tamu|ortu)(\/|$)/, HANYA_GURU = /^\/app\/guru(\/|$)/;

export function pasangKontak(app: Hono<{ Bindings: Env }>) {
  // Halaman yang dibuka akun yang sudah masuk: minta data diri dulu, lalu arahkan sesuai perannya.
  const jaga = async (c: C, next: () => Promise<void>) => {
    const db = c.env?.DB, p = c.req.path;
    // Admin selalu dibawa ke panelnya, kecuali ia sendiri menekan "Kembali ke aplikasi" (cookie "lihat").
    if (c.req.method === "GET" && db && getCookie(c, "sesi") && getCookie(c, "lihat") !== "app" && /^\/app(\/(guru|profil|data|ortu))?$/.test(p)) {
      const a = await bacaSesi(db, getCookie(c, "sesi"), Date.now());
      if (a && (a.peran.includes("admin") || adalahAdmin(c.env, a.email))) return c.redirect("/app/admin", 302);
    }
    if (c.req.method !== "GET" || !db || !getCookie(c, "sesi") || /^\/app\/(admin|info|data|sinkron|tes)(\/|$)/.test(p)) return next();
    const u = await bacaSesi(db, getCookie(c, "sesi"), Date.now()); if (!u) return next();
    const k = await kontakDari(db, u.id), q = new URL(c.req.url).search;
    if (!k) return c.redirect(`/app/data?ke=${encodeURIComponent(p + q)}`, 302);
    if (k.peran === "guru" && HANYA_ORTU.test(p)) return c.redirect(p.startsWith("/app/tryout") ? "/app/guru/soal" : "/app/guru", 302);
    if (k.peran === "ortu" && HANYA_GURU.test(p)) return c.redirect("/app/data?jadi=guru", 302);
    // Cookie "ruang" mengikuti peran akun, bukan halaman terakhir yang dibuka.
    if (getCookie(c, "ruang") !== (k.peran === "guru" ? "guru" : "keluarga")) aturRuang(c, k.peran);
    return next();
  };
  app.use("/app", jaga); app.use("/app/*", jaga);

  app.get("/app/data", async (c) => {
    const db = c.env.DB, token = getCookie(c, "sesi"), u = db && await bacaSesi(db, token, Date.now());
    if (!db || !u || !token) return c.redirect("/masuk", 302);
    const k = await kontakDari(db, u.id), ke = aman(c.req.query("ke"), ""), jadi = c.req.query("jadi");
    const pilih = jadi === "guru" || jadi === "ortu" ? jadi : k?.peran ?? (/^\/app\/guru/.test(ke) || (!ke.startsWith("/app/kelas") && getCookie(c, "ruang") === "guru") || (!ke && u.peran.includes("guru")) ? "guru" : "ortu");
    const ganti = k && jadi && jadi !== k.peran, salah = c.req.query("p") === "wa";
    const opsi = (v: "ortu" | "guru", j: string, t: string) => `<label class="opt"><input type="radio" name="peran" value="${v}" required${pilih === v ? " checked" : ""}><span class="k" aria-hidden="true">${v === "ortu" ? "A" : "B"}</span><span><b>${j}</b><br><small style="font-weight:500">${t}</small></span></label>`;
    return c.html(appPage({ title: "Data diri", active: "profil", nav: !!k, body: `<h1>${k ? "Data diri" : "Satu langkah lagi"}</h1><p>${ganti ? `Akun ini sekarang terdaftar sebagai <b>${k.peran === "guru" ? "guru" : "orang tua"}</b>. Simpan kalau memang ingin menggantinya.` : k ? "Ubah peran atau nomor WhatsApp." : "Isi data ini sekali saja. Diisi oleh orang tua atau guru, bukan anak."}</p>
<form method="post" action="/app/data" class="card"><fieldset class="opts"><legend>Anda siapa?</legend>${opsi("ortu", "Orang tua", "Mendampingi anak dan melihat hasilnya")}${opsi("guru", "Guru", "Membuat kelas dan memantau siswa")}</fieldset>
<label for="wa"><b>Nomor WhatsApp</b></label>${salah ? `<p id="wa-s" role="alert" style="color:var(--bad);font-weight:700">Nomornya belum benar. Contoh: 081234567890.</p>` : ""}<input id="wa" name="wa" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="Contoh: 081234567890" value="${esc(k ? "0" + k.wa.slice(2) : "")}"${salah ? ' aria-invalid="true" aria-describedby="wa-s"' : ""} style="min-height:52px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:0 14px;font:inherit;background:var(--surface);color:var(--fg)">
<p class="small muted">Nomor hanya dilihat pengembang TKA Yuk, untuk membantu kendala dan memberi kabar tentang aplikasi ini. Pengguna lain tidak bisa melihatnya. <a href="/privasi">Kebijakan privasi</a></p>
<label style="display:flex;gap:12px;align-items:flex-start;padding:8px 0"><input type="checkbox" name="promo" value="1"${k?.promo ? " checked" : ""} style="flex:none;width:24px;height:24px;margin:1px 0 0;accent-color:var(--pri)"><span>Boleh kirim info aplikasi lain dari Pak Choy lewat WhatsApp <small>(tidak wajib)</small></span></label>
<input type="hidden" name="csrf" value="${await csrfDari(token)}"><input type="hidden" name="ke" value="${esc(ganti ? "" : ke)}"><button class="btn pri block" type="submit">Simpan</button></form>` }));
  });
  app.post("/app/data", async (c) => {
    const db = c.env.DB, token = getCookie(c, "sesi"), u = db && await bacaSesi(db, token, Date.now()), f = await c.req.parseBody(), o = c.req.header("origin");
    if (!db || !u || !token || (o && o !== new URL(c.req.url).origin) || f.csrf !== await csrfDari(token)) return c.text("Ditolak", 403);
    const peran = f.peran === "guru" ? "guru" : f.peran === "ortu" ? "ortu" : null, wa = rapikanWa(String(f.wa ?? "")), ke = aman(String(f.ke ?? ""), "");
    if (!peran) return c.text("Pilih orang tua atau guru", 400);
    if (!wa) return c.redirect(`/app/data?p=wa&jadi=${peran}${ke ? `&ke=${encodeURIComponent(ke)}` : ""}`, 302);
    await simpanKontak(db, u.id, { peran, wa, promo: f.promo === "1" ? 1 : 0 }, Date.now());
    aturRuang(c, peran);
    const cocok = ke && !(peran === "guru" ? HANYA_ORTU.test(ke.split("?")[0]) : HANYA_GURU.test(ke));
    return c.redirect(cocok ? ke : rumah(peran), 302);
  });
}
const aturRuang = (c: C, p: "ortu" | "guru") => setCookie(c, "ruang", p === "guru" ? "guru" : "keluarga", { path: "/", maxAge: 31536000, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });

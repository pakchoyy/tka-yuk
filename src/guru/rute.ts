// Rute guru dan penautan anak ke kelas.
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { bolehBaca, daftarAnak } from "../akun/repo";
import { appPage } from "../app/layout";
import { MISI } from "../app/konten";
import { JUDUL, KODE } from "../kampung/data";
import { esc } from "../util";
import { PAKET, namaPaket } from "../tryout/inti";
import { MAKS_ANGGOTA, MAKS_KELAS, buatKelas, gabung, hapusKelas, kelasAnak, kelasByKode, kelasGuru, kelasMilik, keluarKelas, laporan, rapikanKode } from "./repo";

type C = Context<{ Bindings: Env }>;
const layar = (title: string, body: string) => appPage({ title, active: "profil", body });
const isian = 'style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:0 14px;font:inherit;background:var(--surface);color:var(--fg)"';
const hidden = (nama: string, v: string) => `<input type="hidden" name="${nama}" value="${esc(v)}">`;

export function pasangGuru(app: Hono<{ Bindings: Env }>) {
  async function siapa(c: C) {
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB!, token, Date.now());
    if (!user || !token) return null;
    return { db: c.env.DB!, user, csrf: await csrfDari(token) };
  }
  // POST: sesi, asal, dan CSRF sekaligus.
  async function tulis(c: C) {
    if (!c.env.DB) return null;
    const s = await siapa(c); const f = await c.req.parseBody(); const o = c.req.header("origin");
    return s && (!o || o === new URL(c.req.url).origin) && f.csrf === s.csrf ? { ...s, f } : null;
  }
  const tolak = (c: C) => c.text("Ditolak", 403);

  app.get("/app/guru", async (c) => {
    if (!c.env.DB) return c.redirect("/app/profil", 302);
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=guru", 302);
    const k = await kelasGuru(s.db, s.user.id);
    return c.html(layar("Kelas guru", `<h1>Kelas saya</h1>
${k.length ? `<section class="card"><ul class="sw">${k.map((x) => `<li><div><b>${esc(x.nama)}</b><br><span class="muted small">Kode ${x.kode}</span></div><a class="btn" href="/app/guru/kelas/${x.id}">Buka</a></li>`).join("")}</ul></section>` : ""}
${k.length < MAKS_KELAS ? `<form method="post" action="/app/guru/kelas" class="card"><h2>Buat kelas</h2><label for="nk"><b>Nama kelas</b></label><input id="nk" name="nama" maxlength="40" required ${isian}>${hidden("csrf", s.csrf)}<button class="btn pri block" type="submit">Buat kelas</button></form>` : `<p class="callout">Sudah ${MAKS_KELAS} kelas.</p>`}
<a class="btn block" href="/app/profil">Kembali ke Profil</a>`));
  });
  app.post("/app/guru/kelas", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    await buatKelas(s.db, s.user.id, String(s.f.nama ?? ""), Date.now());
    return c.redirect("/app/guru", 302);
  });
  app.get("/app/guru/kelas/:id", async (c) => {
    if (!c.env.DB) return c.text("Tidak ditemukan", 404);
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=guru", 302);
    const k = await kelasMilik(s.db, c.req.param("id"), s.user.id); if (!k) return c.text("Tidak ditemukan", 404);
    const l = await laporan(s.db, k.id);
    const anak = l.anak.map((a) => {
      const misi = l.misi.filter((m) => m.learner_id === a.id).map((m) => `<li>${esc(MISI.find((x) => x.kode === m.misi)?.judul ?? (m.misi === KODE ? JUDUL : m.misi))}: ${m.langkah === "selesai" ? `selesai${m.skor_cek === null ? "" : `, skor latihan ${m.skor_cek}`}` : "sedang dikerjakan"}</li>`);
      const tryout = l.tryout.filter((t) => t.learner_id === a.id).slice(0, 6).map((t) => `<li>Tryout ${esc(PAKET.has(t.paket) ? namaPaket(t.paket) : t.paket)}: skor latihan ${t.skor}</li>`);
      return `<section class="card"><h2>${esc(a.nama_panggilan)}</h2>${misi.length || tryout.length ? `<ul>${misi.join("")}${tryout.join("")}</ul>` : `<p class="muted">Belum ada hasil.</p>`}<form method="post" action="/app/guru/kelas/${k.id}/keluarkan">${hidden("csrf", s.csrf)}${hidden("anak", a.id)}<button class="btn" type="submit" aria-label="Keluarkan ${esc(a.nama_panggilan)}">Keluarkan</button></form></section>`;
    }).join("");
    return c.html(layar(k.nama, `<h1>${esc(k.nama)}</h1><p class="callout">Kode kelas <b>${k.kode}</b>. Berikan ke orang tua; mereka memasukkannya lewat Profil → Masukkan kode kelas dari guru.</p><p>${l.anak.length} dari ${MAKS_ANGGOTA} anak.</p>${anak}
<form method="post" action="/app/guru/kelas/${k.id}/hapus" class="card"><p>Menghapus kelas tidak menghapus profil atau hasil anak.</p>${hidden("csrf", s.csrf)}<button class="btn" type="submit">Hapus kelas</button></form><a class="btn block" href="/app/guru">Semua kelas</a>`));
  });
  app.post("/app/guru/kelas/:id/:aksi", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const k = await kelasMilik(s.db, c.req.param("id") ?? "", s.user.id); if (!k) return c.text("Tidak ditemukan", 404);
    if (c.req.param("aksi") === "hapus") { await hapusKelas(s.db, k.id); return c.redirect("/app/guru", 302); }
    if (c.req.param("aksi") === "keluarkan") { await keluarKelas(s.db, k.id, String(s.f.anak ?? "")); return c.redirect(`/app/guru/kelas/${k.id}`, 302); }
    return c.text("Tidak ditemukan", 404);
  });

  // ---- sisi wali: gabung kelas untuk anak yang dipakai, dengan persetujuan ----
  async function pilihan(c: C) {
    if (!c.env.DB) return null;
    const s = await siapa(c); if (!s) return null;
    const id = (getCookie(c, "anak") ?? "").split(".")[0];
    const anak = (await daftarAnak(s.db, s.user.id)).find((a) => a.id === id);
    return anak ? { ...s, anak } : null;
  }
  app.get("/app/kelas", async (c) => {
    const s = await pilihan(c); if (!s) return c.redirect("/app/profil", 302);
    const kode = rapikanKode(c.req.query("kode") ?? "");
    // Percobaan menebak kode dibatasi.
    const b = c.env.BATAS_MASUK;
    if (kode && b && !(await b.limit({ key: "kode:" + s.user.id })).success) return c.text("Terlalu banyak percobaan. Tunggu sebentar.", 429);
    const calon = kode ? await kelasByKode(s.db, kode) : undefined;
    const ikut = await kelasAnak(s.db, s.anak.id), nama = esc(s.anak.nama_panggilan);
    return c.html(layar("Gabung kelas", `<h1>Kelas ${nama}</h1>
${calon ? `<form method="post" action="/app/kelas/gabung" class="card"><h2>${esc(calon.nama)}</h2><p>Guru: ${esc(calon.guru)}</p><p>Guru kelas ini akan bisa melihat <b>nama panggilan, progres misi, dan skor tryout</b> ${nama}. Email dan data orang tua tidak terlihat.</p>${hidden("csrf", s.csrf)}${hidden("kode", calon.kode)}<button class="btn pri block" type="submit">Setuju dan gabung</button><a class="btn block" href="/app/kelas">Batal</a></form>` : `<form method="get" action="/app/kelas" class="card">${kode ? `<p class="callout" role="alert">Kode tidak ditemukan.</p>` : ""}<label for="kd"><b>Kode kelas dari guru</b></label><input id="kd" name="kode" maxlength="12" required autocomplete="off" autocapitalize="characters" ${isian}><button class="btn pri block" type="submit">Cari kelas</button></form>`}
${ikut.length ? `<section class="card"><h2>Sudah bergabung</h2><ul class="sw">${ikut.map((k) => `<li><div><b>${esc(k.nama)}</b><br><span class="muted small">Guru: ${esc(k.guru)}</span></div><form method="post" action="/app/kelas/keluar">${hidden("csrf", s.csrf)}${hidden("kelas", k.id)}<button class="btn" type="submit" aria-label="Keluar dari ${esc(k.nama)}">Keluar</button></form></li>`).join("")}</ul></section>` : ""}
<a class="btn block" href="/app/profil">Kembali ke Profil</a>`));
  });
  app.post("/app/kelas/:aksi", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const id = (getCookie(c, "anak") ?? "").split(".")[0];
    if (!(await bolehBaca(s.db, s.user.id, id))) return tolak(c);
    if (c.req.param("aksi") === "gabung") { const k = await kelasByKode(s.db, String(s.f.kode ?? "")); if (k) await gabung(s.db, k.id, id, Date.now()); }
    else if (c.req.param("aksi") === "keluar") await keluarKelas(s.db, String(s.f.kelas ?? ""), id);
    return c.redirect("/app/kelas", 302);
  });
}

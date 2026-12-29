// Ruang diskusi orang tua/guru, lembar cetak (PDF lewat peramban), dan sertifikat penyelesaian dengan QR.
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import qrcode from "qrcode-generator";
import type { Env } from "../env";
import { bacaSesi, csrfDari, idBaru } from "../auth/sesi";
import { bolehBaca } from "../akun/repo";
import { adalahAdmin } from "../admin/rute";
import { adminPage, appPage } from "../app/layout";
import { esc } from "../util";
import { PAKET, ambil, butirUntuk, namaPaket, type Butir } from "../tryout/inti";

type C = Context<{ Bindings: Env }>;
const CETAK = `<style>@media print{header,.tabs,.skip,.noprint{display:none!important}.card{break-inside:avoid;box-shadow:none;border:1px solid #999}body{padding:0!important}}.lembar svg{max-width:100%;height:auto}.lembar{overflow-wrap:anywhere}.qr svg{width:160px;height:160px}</style>`;
const layar = (title: string, body: string) => appPage({ title, active: "profil", body: CETAK + body });
const gaya = 'style="width:100%;border-radius:14px;border:2px solid var(--rule);padding:10px 14px;font:inherit;background:var(--surface);color:var(--fg)"';
const hidden = (n: string, v: string) => `<input type="hidden" name="${n}" value="${esc(v)}">`;
const tgl = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }).format(new Date(t));
const teks = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
// Nama akun hanya ditampilkan kata pertamanya.
const depan = (nama: string) => nama.trim().split(/\s+/)[0].slice(0, 20);
const L = "ABCDE";
const kunci = (b: Butir) => b.tipe === "PG" ? L[b.kunci as number] : (b.kunci as number[]).map((v, i) => b.tipe === "PGK_MCMA" ? L[v] : `${i + 1}. ${b.label![v]}`).join(", ");

type Post = { id: string; induk: string | null; user_id: string; isi: string; dibuat_pada: number; nama: string; email: string; balasan: number };
const RUANG = { tanya: "Tanya jawab", kendala: "Lapor kendala" } as const;
type Ruang = keyof typeof RUANG;
const ruangDari = (x: unknown): Ruang => (x === "kendala" ? "kendala" : "tanya");
const PILIH = "SELECT p.id, p.induk, p.user_id, p.isi, p.dibuat_pada, u.nama, u.email, (SELECT COUNT(*) FROM posts b WHERE b.induk = p.id AND b.disembunyikan_pada IS NULL) AS balasan FROM posts p JOIN users u ON u.id = p.user_id WHERE p.disembunyikan_pada IS NULL";

export function pasangKomunitas(app: Hono<{ Bindings: Env }>) {
  async function siapa(c: C) {
    if (!c.env.DB) return null;
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB, token, Date.now());
    return user && token ? { db: c.env.DB, user, csrf: await csrfDari(token), admin: user.peran.includes("admin") || adalahAdmin(c.env, user.email) } : null;
  }
  async function tulis(c: C) {
    const s = await siapa(c); if (!s) return null;
    const f = await c.req.parseBody(); const o = c.req.header("origin");
    return (!o || o === new URL(c.req.url).origin) && f.csrf === s.csrf ? { ...s, f: f as Record<string, string> } : null;
  }
  const batas = async (c: C, kunciBatas: string) => !c.env.BATAS_MASUK || (await c.env.BATAS_MASUK.limit({ key: kunciBatas })).success;
  const tidakAda = (c: C) => c.text("Tidak ditemukan", 404);

  // ---- diskusi ----
  const kartu = (s: { csrf: string; admin: boolean; user: { id: string } }, p: Post, tautan: boolean) => `<section class="card lembar"><p class="small muted">${esc(depan(p.nama))} · ${tgl(p.dibuat_pada)}</p><p>${esc(p.isi).replace(/\n/g, "<br>")}</p><div class="row">${tautan ? `<a class="btn" href="/app/diskusi/${p.id}">Balasan (${p.balasan})</a>` : ""}${p.user_id !== s.user.id ? `<form method="post" action="/app/diskusi/${p.id}/lapor">${hidden("csrf", s.csrf)}<button class="btn" type="submit">Laporkan</button></form>` : ""}${p.user_id === s.user.id || s.admin ? `<form method="post" action="/app/diskusi/${p.id}/hapus">${hidden("csrf", s.csrf)}<button class="btn" type="submit">Hapus</button></form>` : ""}</div></section>`;
  const formulir = (csrf: string, induk: string) => `<form method="post" action="/app/diskusi" class="card">${hidden("csrf", csrf)}${hidden("induk", induk)}<label for="pesan"><b>${induk ? "Tulis balasan" : "Tulis pertanyaan atau cerita"}</b></label><textarea id="pesan" name="pesan" rows="3" minlength="2" maxlength="1000" required ${gaya}></textarea><button class="btn pri block" type="submit">Kirim</button></form>`;
  // Tampilan obrolan seperti grup: semua anggota melihat pesan yang sama, terbaru di bawah.
  const jam = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(t));
  const CHAT = `<style>.obrol{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:8px}.obrol li{max-width:85%;align-self:flex-start;background:var(--surface);border-radius:4px 16px 16px 16px;padding:8px 12px;box-shadow:0 1px 0 var(--rule)}.obrol li.aku{align-self:flex-end;background:var(--pri-soft);border-radius:16px 4px 16px 16px}.obrol b{display:block;font-size:14px;color:var(--pri)}.obrol p{margin:2px 0}.obrol .wk{display:flex;gap:10px;align-items:center;justify-content:flex-end;font-size:12.5px;color:var(--mut)}.obrol form{display:inline}.obrol .wk{flex-wrap:wrap}.obrol .wk span{white-space:nowrap}.obrol .kecil{white-space:nowrap;border:1.5px solid var(--rule);border-radius:999px;background:var(--surface);color:var(--fg);font:inherit;font-size:13px;font-weight:700;min-height:36px;padding:0 12px;cursor:pointer;touch-action:manipulation}.obrol .kecil:active{opacity:.6}
.kirim{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom,0px));display:flex;gap:8px;align-items:flex-end;background:var(--bg);padding:8px 0}.kirim textarea{flex:1;min-height:48px;border-radius:24px;border:2px solid var(--rule);padding:11px 16px;font:inherit;font-size:16px;background:var(--surface);color:var(--fg);resize:none}.kirim button{flex:none;min-width:56px;min-height:48px;border:0;border-radius:24px;background:var(--pri);color:var(--pri-ink);font:inherit;font-weight:800;padding:0 16px}
@media(min-width:900px){.kirim{bottom:0}}
.obrol li.dev{background:#FFF1C7;color:#2B2100}.lencana{display:inline-block;margin-left:4px;padding:1px 8px;border-radius:999px;background:#7A5200;color:#fff;font-size:11.5px;font-weight:800;vertical-align:1px}
.ruang{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 12px;padding:4px;border-radius:999px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--rule)}.ruang a{display:grid;place-items:center;min-height:44px;border-radius:999px;font-weight:800;color:var(--fg);text-decoration:none}.ruang a[aria-current]{background:var(--pri);color:var(--pri-ink)}</style>`;
  const pesan = (s: { csrf: string; admin: boolean; user: { id: string } }, p: Post, dev: boolean) => { const aku = p.user_id === s.user.id; return `<li class="${aku ? "aku" : ""}${dev ? " dev" : ""}">${aku ? "" : `<b>${esc(depan(p.nama))}${dev ? ' <span class="lencana">Pengembang</span>' : ""}</b>`}<p>${esc(p.isi).replace(/\n/g, "<br>")}</p><div class="wk"><span>${jam(p.dibuat_pada)}</span>${!aku ? `<form method="post" action="/app/diskusi/${p.id}/lapor">${hidden("csrf", s.csrf)}<button class="kecil" type="submit">Laporkan</button></form>` : ""}${aku || s.admin ? `<form method="post" action="/app/diskusi/${p.id}/hapus">${hidden("csrf", s.csrf)}<button class="kecil" type="submit">Hapus</button></form>` : ""}</div></li>`; };
  app.get("/app/diskusi", async (c) => {
    const ruang = ruangDari(c.req.query("ruang")), s = await siapa(c); if (!s) return c.redirect(`/masuk?ke=${ruang === "kendala" ? "kendala" : "diskusi"}`, 302);
    const p = ((await s.db.prepare(`${PILIH} AND p.ruang = ? ORDER BY p.dibuat_pada DESC LIMIT 60`).bind(ruang).all()).results as Post[]).reverse();
    return c.html(layar("Diskusi", `${CHAT}<h1>${RUANG[ruang]}</h1><nav class="ruang" aria-label="Ruang obrolan">${(Object.keys(RUANG) as Ruang[]).map((k) => `<a href="/app/diskusi?ruang=${k}"${k === ruang ? ' aria-current="page"' : ""}>${RUANG[k]}</a>`).join("")}</nav><p class="small muted">${ruang === "kendala" ? "Laporkan soal yang keliru atau aplikasi yang bermasalah. Semua pengguna bisa membaca, jadi cek dulu apakah sudah ada yang melaporkan. Pengembang menjawab di sini." : "Tempat bertanya kalau bingung. Semua anggota bisa membaca."} Jangan tulis data pribadi anak (nama lengkap, sekolah, alamat, nomor HP).</p>
${p.length ? `<ul class="obrol" aria-label="Pesan">${p.map((x) => pesan(s, x, adalahAdmin(c.env, x.email))).join("")}</ul>` : "<p>Belum ada pesan. Mulai dengan menyapa atau bertanya.</p>"}<span id="akhir"></span>
<form method="post" action="/app/diskusi" class="kirim">${hidden("csrf", s.csrf)}${hidden("induk", "")}${hidden("ruang", ruang)}<label for="pesan" class="sr">Tulis pesan</label><textarea id="pesan" name="pesan" rows="1" minlength="2" maxlength="1000" required placeholder="${ruang === "kendala" ? "Ceritakan kendalanya" : "Tulis pesan"}"></textarea><button type="submit">Kirim</button></form>`));
  });
  app.get("/app/diskusi/:id", async (c) => {
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=diskusi", 302);
    const p = (await s.db.prepare(`${PILIH} AND p.id = ? AND p.induk IS NULL`).bind(c.req.param("id")).all()).results[0] as Post | undefined;
    if (!p) return tidakAda(c);
    const b = (await s.db.prepare(`${PILIH} AND p.induk = ? ORDER BY p.dibuat_pada LIMIT 100`).bind(p.id).all()).results as Post[];
    return c.html(layar("Balasan", `<h1>Balasan</h1>${kartu(s, p, false)}${b.map((x) => kartu(s, x, false)).join("")}${formulir(s.csrf, p.id)}<a class="btn block" href="/app/diskusi">Semua tulisan</a>`));
  });
  app.post("/app/diskusi", async (c) => {
    const s = await tulis(c); if (!s) return c.text("Ditolak", 403);
    if (!(await batas(c, "tulis:" + s.user.id))) return c.text("Terlalu banyak tulisan. Tunggu sebentar.", 429);
    const isi = String(s.f.pesan ?? "").replace(/\r/g, "").trim().slice(0, 1000), induk = String(s.f.induk ?? "") || null;
    if (isi.length < 2) return c.text("Tulisan terlalu pendek", 400);
    if (induk && !(await s.db.prepare("SELECT 1 AS ok FROM posts WHERE id = ? AND induk IS NULL AND disembunyikan_pada IS NULL").bind(induk).all()).results.length) return tidakAda(c);
    await s.db.prepare("INSERT INTO posts (id, induk, user_id, isi, dibuat_pada, ruang) VALUES (?,?,?,?,?,?)").bind(idBaru(), induk, s.user.id, isi, Date.now(), ruangDari(s.f.ruang)).all();
    return c.redirect(induk ? `/app/diskusi/${induk}` : `/app/diskusi?ruang=${ruangDari(s.f.ruang)}#akhir`, 302);
  });
  app.post("/app/diskusi/:id/:aksi", async (c) => {
    const s = await tulis(c); if (!s) return c.text("Ditolak", 403);
    const id = c.req.param("id") ?? "", aksi = c.req.param("aksi");
    if (aksi === "lapor") await s.db.prepare("UPDATE posts SET dilaporkan_pada = ? WHERE id = ? AND disembunyikan_pada IS NULL").bind(Date.now(), id).all();
    else if (aksi === "hapus") await s.db.prepare("UPDATE posts SET disembunyikan_pada = ? WHERE id = ? AND (user_id = ? OR ? = 1)").bind(Date.now(), id, s.user.id, s.admin ? 1 : 0).all();
    else if (aksi === "aman" && s.admin) await s.db.prepare("UPDATE posts SET dilaporkan_pada = NULL WHERE id = ?").bind(id).all();
    else return tidakAda(c);
    return c.redirect(s.admin && aksi !== "lapor" ? "/app/admin/diskusi" : "/app/diskusi", 302);
  });
  app.get("/app/admin/diskusi", async (c) => {
    const s = await siapa(c); if (!s?.admin) return tidakAda(c);
    const p = (await s.db.prepare(`${PILIH} AND p.dilaporkan_pada IS NOT NULL ORDER BY p.dilaporkan_pada DESC LIMIT 50`).all()).results as Post[];
    return c.html(adminPage("Moderasi", "", `<h1>Tulisan dilaporkan</h1>${p.length ? p.map((x) => `${kartu(s, x, false)}<form method="post" action="/app/diskusi/${x.id}/aman">${hidden("csrf", s.csrf)}<button class="btn block" type="submit">Aman, abaikan laporan</button></form>`).join("") : "<p>Tidak ada laporan.</p>"}`));
  });

  // ---- cetak dan sertifikat (hanya percobaan selesai milik anak yang dipakai) ----
  async function selesai(c: C) {
    const s = await siapa(c); if (!s) return null;
    const anak = (getCookie(c, "anak") ?? "").split(".")[0];
    if (!(await bolehBaca(s.db, s.user.id, anak))) return null;
    const p = await ambil(s.db, c.req.param("id") ?? "", anak);
    return p && p.selesai !== null && PAKET.has(p.paket) ? { ...s, p, anak } : null;
  }
  const tombolCetak = `<p class="callout noprint">Untuk menyimpan PDF: buka menu peramban, pilih <b>Cetak</b> atau <b>Bagikan lalu Cetak</b>, kemudian <b>Simpan sebagai PDF</b>.</p>`;
  app.get("/app/cetak/:id", async (c) => {
    const s = await selesai(c); if (!s) return tidakAda(c);
    const butir = await butirUntuk(s.db, s.p.paket, s.p.mulai);
    return c.html(layar("Soal dan pembahasan", `<h1>${esc(namaPaket(s.p.paket))}: soal dan pembahasan</h1>${tombolCetak}${butir.map((b, i) => `<section class="card lembar"><h2>Soal ${i + 1}</h2>${b.stimulus ? `<blockquote class="stim">${b.stimulus}</blockquote>` : ""}${b.gambar ?? ""}<p>${teks(b.pertanyaan)}</p>${b.tipe === "PGK_KATEGORI" ? `<ol>${b.pilihan.map((o) => `<li>${teks(o)}</li>`).join("")}</ol>` : `<ol type="A">${b.pilihan.map((o) => `<li>${teks(o)}</li>`).join("")}</ol>`}<p><b>Kunci:</b> ${esc(kunci(b))}</p><p>${teks(b.pembahasan)}</p></section>`).join("")}<a class="btn block noprint" href="/app/tryout/sesi/${s.p.id}/hasil">Kembali ke hasil</a>`));
  });
  app.get("/app/sertifikat/:id", async (c) => {
    const s = await selesai(c); if (!s) return tidakAda(c);
    await s.db.prepare("INSERT OR IGNORE INTO certificates (kode, attempt_id, dibuat_pada) VALUES (?,?,?)").bind(idBaru(), s.p.id, Date.now()).all();
    const { kode } = (await s.db.prepare("SELECT kode FROM certificates WHERE attempt_id = ?").bind(s.p.id).all()).results[0] as { kode: string };
    const { nama_panggilan } = (await s.db.prepare("SELECT nama_panggilan FROM learner_profiles WHERE id = ?").bind(s.anak).all()).results[0] as { nama_panggilan: string };
    const url = `${new URL(c.req.url).origin}/cek/${kode}`, q = qrcode(0, "M"); q.addData(url); q.make();
    return c.html(layar("Sertifikat", `${tombolCetak}<section class="card lembar" style="text-align:center"><p class="kode">TKA Yuk</p><h1>Sertifikat Penyelesaian Latihan</h1><p>diberikan kepada</p><h2>${esc(nama_panggilan)}</h2><p>telah menyelesaikan tryout latihan <b>${esc(namaPaket(s.p.paket))}</b><br>pada ${tgl(s.p.selesai!)} dengan skor latihan <b>${s.p.skor}</b></p><div class="qr" role="img" aria-label="Kode QR untuk memeriksa sertifikat">${q.createSvgTag({ scalable: true })}</div><p class="small muted">Periksa: ${esc(url)}<br>Bukan sertifikat resmi TKA dan bukan penilaian sekolah.</p></section><a class="btn block noprint" href="/app/tryout/sesi/${s.p.id}/hasil">Kembali ke hasil</a>`));
  });
  // Publik, sengaja minimal: tanpa skor dan tanpa data wali.
  app.get("/cek/:kode", async (c) => {
    const r = c.env.DB ? (await c.env.DB.prepare("SELECT a.paket, a.selesai, l.nama_panggilan FROM certificates s JOIN attempts a ON a.id = s.attempt_id JOIN learner_profiles l ON l.id = a.learner_id AND l.dihapus_pada IS NULL WHERE s.kode = ?").bind(c.req.param("kode")).all()).results[0] as { paket: string; selesai: number; nama_panggilan: string } | undefined : undefined;
    return c.html(layar("Cek sertifikat", r && PAKET.has(r.paket) ? `<h1>Sertifikat terdaftar</h1><section class="card"><p><b>${esc(r.nama_panggilan)}</b> menyelesaikan tryout latihan ${esc(namaPaket(r.paket))} pada ${tgl(r.selesai)}.</p><p class="small muted">Bukan sertifikat resmi TKA.</p></section>` : `<h1>Tidak ditemukan</h1><section class="card"><p>Kode sertifikat ini tidak terdaftar.</p></section>`), r ? 200 : 404, { "X-Robots-Tag": "noindex" });
  });
}

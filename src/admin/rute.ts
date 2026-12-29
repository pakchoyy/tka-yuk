// Laporan soal (pengguna) dan panel admin. Admin = email di secret ADMIN_EMAILS; diperiksa di server pada setiap permintaan.
import type { Context, Hono } from "hono";
import { getCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, cabutSemua, csrfDari, idBaru } from "../auth/sesi";
import { appPage } from "../app/layout";
import { esc } from "../util";
import { PAKET, SEMUA, butirUntuk, namaPaket, type Butir } from "../tryout/inti";

import { pasangSlide } from "../slide/rute";
import { atur, beri, cabut, sampai, simpanAtur } from "../bayar/inti";

type C = Context<{ Bindings: Env }>;
const layar = (title: string, body: string) => appPage({ title, active: "profil", body });
const gaya = 'style="min-height:48px;width:100%;border-radius:14px;border:2px solid var(--rule);padding:10px 14px;font:inherit;background:var(--surface);color:var(--fg)"';
const hidden = (n: string, v: string) => `<input type="hidden" name="${n}" value="${esc(v)}">`;
const area = (id: string, label: string, isi: string, baris = 4) => `<label for="${id}"><b>${label}</b></label><textarea id="${id}" name="${id}" rows="${baris}" required ${gaya}>${esc(isi)}</textarea>`;
const L = "ABCDE";
export const adalahAdmin = (env: Env, email: string) => (env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean).includes(email.toLowerCase());

// Kunci ditulis: PG "B"; pilihan ganda kompleks "A,C"; kategori satu label per pernyataan, mis. "Salah,Benar".
export const tulisKunci = (b: Butir) => b.tipe === "PG" ? L[b.kunci as number] : (b.kunci as number[]).map((v) => (b.tipe === "PGK_MCMA" ? L[v] : b.label![v])).join(",");
export function bacaKunci(b: Butir, s: string): number | number[] | null {
  const bagian = s.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const pilihan = (b.tipe === "PGK_KATEGORI" ? b.label! : L.slice(0, b.pilihan.length).split("")).map((x) => x.toLowerCase());
  const n = bagian.map((x) => pilihan.indexOf(x));
  if (!n.length || n.includes(-1)) return null;
  if (b.tipe === "PG") return n.length === 1 ? n[0] : null;
  if (b.tipe === "PGK_MCMA") return [...new Set(n)].sort((x, y) => x - y);
  return n.length === b.pilihan.length ? n : null;
}

export function pasangAdmin(app: Hono<{ Bindings: Env }>) {
  async function siapa(c: C) {
    if (!c.env.DB) return null;
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB, token, Date.now());
    return user && token ? { db: c.env.DB, user, csrf: await csrfDari(token), admin: adalahAdmin(c.env, user.email) } : null;
  }
  async function tulis(c: C) {
    const s = await siapa(c); if (!s) return null;
    const f = await c.req.parseBody(); const o = c.req.header("origin");
    return (!o || o === new URL(c.req.url).origin) && f.csrf === s.csrf ? { ...s, f: f as Record<string, string> } : null;
  }
  const catat = (db: D1Database, userId: string, aksi: string, detail: string) => db.prepare("INSERT INTO audit_logs (id, user_id, aksi, detail, waktu) VALUES (?,?,?,?,?)").bind(idBaru(), userId, aksi, detail, Date.now()).all();

  app.get("/app/lapor", async (c) => {
    const s = await siapa(c); if (!s) return c.redirect("/masuk", 302);
    const id = c.req.query("butir") ?? "";
    if (c.req.query("ok")) return c.html(layar("Laporan terkirim", `<h1>Terima kasih</h1><section class="card"><p>Laporanmu sudah dikirim ke admin.</p><a class="btn pri block" href="/app/tryout">Kembali ke tryout</a></section>`));
    if (!SEMUA.has(id)) return c.text("Tidak ditemukan", 404);
    return c.html(layar("Laporkan soal", `<h1>Laporkan soal</h1><form method="post" action="/app/lapor" class="card">${hidden("csrf", s.csrf)}${hidden("butir", id)}<label for="ket"><b>Apa yang keliru?</b></label><textarea id="ket" name="isi" rows="4" minlength="5" maxlength="500" required ${gaya}></textarea><button class="btn pri block" type="submit">Kirim laporan</button></form>`));
  });
  app.post("/app/lapor", async (c) => {
    const s = await tulis(c); if (!s) return c.text("Ditolak", 403);
    const b = c.env.BATAS_MASUK;
    if (b && !(await b.limit({ key: "lapor:" + s.user.id })).success) return c.text("Terlalu banyak laporan. Tunggu sebentar.", 429);
    const isi = String(s.f.isi ?? "").trim().slice(0, 500);
    if (!SEMUA.has(s.f.butir) || isi.length < 5) return c.text("Isi laporan belum lengkap", 400);
    await s.db.prepare("INSERT INTO reports (id, user_id, butir, isi, dibuat_pada) VALUES (?,?,?,?,?)").bind(idBaru(), s.user.id, s.f.butir, isi, Date.now()).all();
    return c.redirect("/app/lapor?ok=1", 302);
  });

  pasangSlide(app, { siapa, tulis, layar, gaya, catat });

  // Selain admin: halaman admin dianggap tidak ada.
  const bukanAdmin = (c: C) => c.text("Tidak ditemukan", 404);
  app.get("/app/admin", async (c) => {
    const s = await siapa(c); if (!s && c.env.DB) return c.redirect("/masuk?ke=admin", 302); if (!s?.admin) return bukanAdmin(c);
    const lap = (await s.db.prepare("SELECT id, butir, isi, dibuat_pada FROM reports WHERE selesai_pada IS NULL ORDER BY dibuat_pada DESC LIMIT 50").all()).results as Array<{ id: string; butir: string; isi: string }>;
    const email = c.req.query("email")?.trim() ?? "";
    const akun = email ? (await s.db.prepare("SELECT id, nama, email, status FROM users WHERE email = ? COLLATE NOCASE").bind(email).all()).results as Array<{ id: string; nama: string; email: string; status: string }> : [];
    return c.html(layar("Admin", `<h1>Admin</h1>
<section class="card"><h2>Laporan soal</h2>${lap.length ? `<ul class="sw">${lap.map((l) => `<li><div><b>${esc(l.butir)}</b><br>${esc(l.isi)}</div><div class="row"><a class="btn" href="/app/admin/soal/${esc(l.butir)}">Perbaiki</a><form method="post" action="/app/admin/laporan/${l.id}">${hidden("csrf", s.csrf)}<button class="btn" type="submit">Selesai</button></form></div></li>`).join("")}</ul>` : "<p>Belum ada laporan.</p>"}</section>
<p><a class="btn block" href="/app/admin/slide">Gambar halaman depan</a></p><p><a class="btn block" href="/app/admin/bayar">Pembayaran dan akses</a></p><p><a class="btn block" href="/app/admin/diskusi">Moderasi diskusi</a></p>
<section class="card"><h2>Soal tryout</h2>${[...PAKET.keys()].map((k) => `<p><a class="btn block" href="/app/admin/paket/${k}">${esc(namaPaket(k))}</a></p>`).join("")}</section>
<form method="get" action="/app/admin" class="card"><h2>Akun</h2><label for="em"><b>Email akun</b></label><input id="em" name="email" type="email" required value="${esc(email)}" ${gaya}><button class="btn block" type="submit">Cari</button>${email && !akun.length ? "<p>Tidak ditemukan.</p>" : ""}</form>
${akun.map((a) => `<form method="post" action="/app/admin/akun/${a.id}" class="card"><p><b>${esc(a.nama)}</b><br>${esc(a.email)}<br>Status: ${a.status}</p>${hidden("csrf", s.csrf)}${a.id === s.user.id ? "<p>Ini akunmu sendiri.</p>" : `<button class="btn block" type="submit" name="status" value="${a.status === "aktif" ? "ditangguhkan" : "aktif"}">${a.status === "aktif" ? "Tangguhkan akun" : "Aktifkan lagi"}</button>`}</form>`).join("")}`));
  });
  app.get("/app/admin/bayar", async (c) => {
    const s = await siapa(c); if (!s?.admin) return bukanAdmin(c);
    const a = await atur(s.db), email = c.req.query("email")?.trim() ?? "", p = c.req.query("p");
    const u = email ? (await s.db.prepare("SELECT id, nama, email FROM users WHERE email = ? COLLATE NOCASE").bind(email).all()).results[0] as { id: string; nama: string; email: string } | undefined : undefined;
    const habis = u ? await sampai(s.db, u.id) : 0;
    const cek = (n: string, on: boolean, label: string) => `<label class="opt"><input type="checkbox" name="${n}"${on ? " checked" : ""}><span class="k" aria-hidden="true">✓</span><span>${label}</span></label>`;
    const angka = (n: string, label: string, v: number) => `<label for="${n}"><b>${label}</b></label><input id="${n}" name="${n}" type="number" min="1" required value="${v}" ${gaya}>`;
    return c.html(layar("Pembayaran", `<h1>Pembayaran dan akses</h1><p class="callout">Pembayaran sekarang <b>${a.aktif ? "MENYALA" : "MATI"}</b>.${p === "kurang" ? " Belum tersimpan: untuk menyalakan, isi cara bayar." : p === "ok" ? " Tersimpan." : ""}</p>
<form method="post" action="/app/admin/bayar" class="card">${hidden("csrf", s.csrf)}${cek("aktif", a.aktif, "Nyalakan pembayaran")}${angka("harga", "Harga (rupiah)", a.harga)}${angka("hari", "Lama aktif (hari)", a.hari)}<label for="cara"><b>Cara bayar (tampil ke orang tua)</b></label><textarea id="cara" name="cara" rows="4" maxlength="600" ${gaya}>${esc(a.cara)}</textarea><fieldset class="opts"><legend>Paket yang terbuka tanpa bayar</legend>${[...PAKET.keys()].map((k) => cek(`b_${k}`, a.bebas.includes(k), esc(namaPaket(k)))).join("")}</fieldset><button class="btn pri block" type="submit">Simpan</button></form>
<form method="get" action="/app/admin/bayar" class="card"><h2>Aktifkan akses orang tua</h2><label for="em"><b>Email akun</b></label><input id="em" name="email" type="email" required value="${esc(email)}" ${gaya}><button class="btn block" type="submit">Cari</button>${email && !u ? "<p>Tidak ditemukan. Orang tua harus sudah pernah masuk.</p>" : ""}</form>
${u ? `<form method="post" action="/app/admin/akses/${u.id}" class="card"><p><b>${esc(u.nama)}</b><br>${esc(u.email)}<br>${habis > Date.now() ? `Aktif sampai ${new Date(habis).toISOString().slice(0, 10)}` : "Belum aktif"}</p>${hidden("csrf", s.csrf)}<button class="btn pri block" type="submit" name="aksi" value="beri">Sudah bayar: tambah ${a.hari} hari</button>${habis > Date.now() ? `<button class="btn block" type="submit" name="aksi" value="cabut">Cabut akses</button>` : ""}</form>` : ""}<a class="btn block" href="/app/admin">Kembali</a>`));
  });
  app.post("/app/admin/bayar", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const bulat = (v: string, maks: number) => (/^\d{1,9}$/.test(v ?? "") && Number(v) >= 1 && Number(v) <= maks ? Number(v) : null);
    const harga = bulat(s.f.harga, 10_000_000), hari = bulat(s.f.hari, 1000), cara = String(s.f.cara ?? "").replace(/\r/g, "").trim().slice(0, 600), aktif = s.f.aktif !== undefined;
    if (harga === null || hari === null || (aktif && !cara)) return c.redirect("/app/admin/bayar?p=kurang", 302);
    await simpanAtur(s.db, { aktif, harga, hari, cara, bebas: [...PAKET.keys()].filter((k) => s.f[`b_${k}`] !== undefined) });
    await catat(s.db, s.user.id, "atur_bayar", `aktif=${aktif} harga=${harga} hari=${hari}`);
    return c.redirect("/app/admin/bayar?p=ok", 302);
  });
  app.post("/app/admin/akses/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const u = (await s.db.prepare("SELECT id, email FROM users WHERE id = ?").bind(c.req.param("id")).all()).results[0] as { id: string; email: string } | undefined;
    if (!u || (s.f.aksi !== "beri" && s.f.aksi !== "cabut")) return bukanAdmin(c);
    if (s.f.aksi === "beri") await beri(s.db, u.id, (await atur(s.db)).hari, s.user.id, Date.now()); else await cabut(s.db, u.id);
    await catat(s.db, s.user.id, `akses_${s.f.aksi}`, u.id);
    return c.redirect(`/app/admin/bayar?email=${encodeURIComponent(u.email)}`, 302);
  });
  app.get("/app/admin/paket/:paket", async (c) => {
    const s = await siapa(c); const paket = c.req.param("paket"); if (!s?.admin || !PAKET.has(paket)) return bukanAdmin(c);
    const tampil = new Set((await butirUntuk(s.db, paket, Date.now())).map((b) => b.id));
    return c.html(layar(namaPaket(paket), `<h1>${esc(namaPaket(paket))}</h1><section class="card"><ul class="sw">${PAKET.get(paket)!.map((b) => `<li><div>${b.nomor}. ${esc(b.pertanyaan.slice(0, 80))}${tampil.has(b.id) ? "" : " <b>(disembunyikan)</b>"}</div><a class="btn" href="/app/admin/soal/${b.id}" aria-label="Ubah soal ${b.nomor}">Ubah</a></li>`).join("")}</ul></section><a class="btn block" href="/app/admin">Kembali</a>`));
  });
  const terkini = async (db: D1Database, id: string): Promise<Butir> => {
    const v = (await db.prepare("SELECT data FROM item_versions WHERE butir = ? ORDER BY dibuat_pada DESC LIMIT 1").bind(id).all()).results[0] as { data: string } | undefined;
    return { ...SEMUA.get(id)!, ...(v ? (JSON.parse(v.data) as Partial<Butir>) : {}) };
  };
  app.get("/app/admin/soal/:id", async (c) => {
    const s = await siapa(c); const id = c.req.param("id"); if (!s?.admin || !SEMUA.has(id)) return bukanAdmin(c);
    const b = await terkini(s.db, id);
    return c.html(layar("Ubah soal", `<h1>Ubah soal</h1><p class="callout">${esc(id)}. Perubahan berlaku untuk tryout yang dimulai sesudahnya.${c.req.query("p") === "salah" ? " <b>Belum tersimpan: periksa jumlah pilihan dan format kunci.</b>" : c.req.query("p") === "ok" ? " <b>Tersimpan.</b>" : ""}</p>
<form method="post" action="/app/admin/soal/${id}" class="card">${hidden("csrf", s.csrf)}${area("pertanyaan", "Pertanyaan", b.pertanyaan)}${area("pilihan", `${b.pilihan.length} pilihan, satu per baris`, b.pilihan.join("\n"), b.pilihan.length + 1)}<label for="kunci"><b>Kunci</b> (${b.tipe === "PG" ? "satu huruf" : b.tipe === "PGK_MCMA" ? "huruf dipisah koma" : `${b.label!.join(" atau ")}, dipisah koma`})</label><input id="kunci" name="kunci" required value="${esc(tulisKunci(b))}" ${gaya}>${area("pembahasan", "Pembahasan", b.pembahasan)}<label class="opt"><input type="checkbox" name="tersembunyi"${b.tersembunyi ? " checked" : ""}><span class="k" aria-hidden="true">!</span><span>Sembunyikan soal ini</span></label><button class="btn pri block" type="submit">Simpan</button></form><a class="btn block" href="/app/admin">Kembali</a>`));
  });
  app.post("/app/admin/soal/:id", async (c) => {
    const s = await tulis(c); const id = c.req.param("id"); if (!s?.admin || !SEMUA.has(id)) return bukanAdmin(c);
    const b = SEMUA.get(id)!;
    const teks = (k: string) => String(s.f[k] ?? "").replace(/\r/g, "").trim().slice(0, 4000);
    const pilihan = teks("pilihan").split("\n").map((x) => x.trim()).filter(Boolean), kunci = bacaKunci(b, teks("kunci"));
    if (!teks("pertanyaan") || !teks("pembahasan") || pilihan.length !== b.pilihan.length || kunci === null) return c.redirect(`/app/admin/soal/${id}?p=salah`, 302);
    const data = { pertanyaan: teks("pertanyaan"), pilihan, kunci, pembahasan: teks("pembahasan"), tersembunyi: s.f.tersembunyi !== undefined };
    await s.db.prepare("INSERT OR REPLACE INTO item_versions (butir, dibuat_pada, oleh, data) VALUES (?,?,?,?)").bind(id, Date.now(), s.user.id, JSON.stringify(data)).all();
    await catat(s.db, s.user.id, "ubah_soal", id);
    return c.redirect(`/app/admin/soal/${id}?p=ok`, 302);
  });
  app.post("/app/admin/laporan/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    await s.db.prepare("UPDATE reports SET selesai_pada = ? WHERE id = ?").bind(Date.now(), c.req.param("id")).all();
    return c.redirect("/app/admin", 302);
  });
  app.post("/app/admin/akun/:id", async (c) => {
    const s = await tulis(c); if (!s?.admin) return bukanAdmin(c);
    const id = c.req.param("id"), status = s.f.status;
    if (id === s.user.id || (status !== "aktif" && status !== "ditangguhkan")) return c.text("Ditolak", 403);
    await s.db.prepare("UPDATE users SET status = ? WHERE id = ? AND status != 'dihapus'").bind(status, id).all();
    if (status === "ditangguhkan") await cabutSemua(s.db, id);
    await catat(s.db, s.user.id, "status_akun", `${id} ${status}`);
    return c.redirect("/app/admin", 302);
  });
}

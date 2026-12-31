// Rute guru dan penautan anak ke kelas.
import type { Context, Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { bolehBaca, daftarAnak } from "../akun/repo";
import { appPage, icon } from "../app/layout";
import { MISI } from "../app/konten";
import { JUDUL, KODE } from "../kampung/data";
import { esc } from "../util";
import { layarAplikasi } from "./aplikasi";
import { kartuJadwal } from "../jadwal";
import { materiOleh } from "../materi/isi";
import { PAKET, namaPaket, pembaca } from "../tryout/inti";
import { KEMAMPUAN_CSS, kemampuan } from "../tryout/kemampuan";
import { tambahMateri, type PerMateri } from "../tryout/analisis";
import { BATAS_AWAL, bacaBatas, KELOMPOK, MIN_JAWAB, TERAKHIR, kesiapan } from "./kesiapan";
import { MAKS_ANGGOTA, MAKS_KELAS, aturBatas, ringkasanGuru, buatKelas, gabung, hapusKelas, kelasAnak, kelasByKode, kelasGuru, kelasMilik, keluarKelas, laporan, rapikanKode } from "./repo";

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
    const r = await ringkasanGuru(s.db, s.user.id), siswaKelas = (id: string) => r.siswa.filter((x) => x.kelas === id), jumlah = new Map(k.map((x) => [x.id, siswaKelas(x.id).length]));
    const perAnak = new Map<string, typeof r.tryout>(); for (const t of r.tryout) perAnak.set(t.anak, [...(perAnak.get(t.anak) ?? []), t]);
    const ringkas = (x: (typeof k)[number]) => { const h = siswaKelas(x.id).map((a) => kesiapan(perAnak.get(a.anak) ?? [], x).id); return h.length ? `<em class="ksr">${KELOMPOK.map((g) => ({ g, n: h.filter((i) => i === g.id).length })).filter((y) => y.n).map(({ g, n }) => `<i style="background:${g.latar};color:${g.teks}">${n} ${g.nama}</i>`).join("")}</em>` : ""; };
    const buat = `<form method="post" action="/app/guru/kelas" class="${k.length ? "tform" : "card"}">${k.length ? "" : "<h2>1. Buat kelas</h2>"}<label for="nk">Nama kelas</label><input id="nk" name="nama" maxlength="40" required placeholder="Contoh: Kelas 6A" enterkeyhint="done" ${isian}>${hidden("csrf", s.csrf)}<button class="btn pri block" type="submit">Buat kelas</button></form>`;
    return c.html(layar("Kelas guru", `<h1>Kelas saya</h1>${kartuJadwal(Date.now())}<section class="card soft"><h2>Tes di kelas</h2><p>Murid mengerjakan tanpa akun. Nilainya langsung terlihat oleh Anda.</p><a class="btn pri block" href="/app/guru/tes">Buka Tes di kelas</a></section>${k.length ? "<h2>Kelas dari orang tua</h2>" : ""}${c.req.query("p") === "nama" ? `<p class="callout" role="alert">Kelas belum dibuat. Isi nama kelas, paling panjang 40 huruf, tanpa tanda &lt; dan &gt;.</p>` : ""}
${k.length ? `<style>.ksr{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.ksr i{font-style:normal;font-weight:700;font-size:13.5px;line-height:1.3;padding:4px 10px;border-radius:999px}.dkelas{list-style:none;margin:0;display:grid;gap:12px}main .dkelas{padding:0}.dkelas a{display:flex;align-items:center;gap:12px;min-height:84px;padding:14px 16px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);text-decoration:none}.dkelas a:active{transform:scale(.98)}.dkelas span{flex:1;min-width:0}.dkelas b{display:block;font-size:19px;line-height:1.3}.dkelas small{display:block;margin-top:2px;color:var(--mut);font-size:14.5px}</style><ul class="dkelas">${k.map((x) => `<li><a href="/app/guru/kelas/${x.id}"><span><b>${esc(x.nama)}</b><small>${jumlah.get(x.id) ?? 0} siswa · kode ${x.kode}</small>${ringkas(x)}</span>${icon("panah")}</a></li>`).join("")}</ul>${k.length < MAKS_KELAS ? `<details><summary>Buat kelas lain</summary><div style="padding:4px 16px 16px">${buat}</div></details>` : `<p class="callout">Sudah ${MAKS_KELAS} kelas.</p>`}`
  : `<p>Tiga langkah untuk mulai:</p>${buat}<section class="card"><h2>2. Kirim kodenya ke orang tua</h2><p>Setelah kelas jadi, ada tombol untuk mengirim pesan lewat WhatsApp.</p></section><section class="card"><h2>3. Pantau hasil siswa</h2><p>Lihat skor tryout dan materi yang perlu diperdalam, per siswa dan sekelas.</p></section>`}`));
  });
  app.get("/app/guru/aplikasi", async (c) => (c.env.DB && await siapa(c) ? c.html(layarAplikasi()) : c.redirect("/masuk?ke=guru", 302)));
  app.get("/app/guru/panduan", async (c) => {
    if (!c.env.DB) return c.redirect("/app/profil", 302);
    if (!(await siapa(c))) return c.redirect("/masuk?ke=guru", 302);
    return c.html(layar("Panduan guru", `<h1>Panduan guru</h1>
<section class="card"><h2>Tes di kelas atau kelas biasa?</h2><p><b>Tes di kelas</b> untuk mengetes murid di sekolah: Anda menulis nama panggilan, murid mengerjakan tanpa akun. <b>Kelas</b> untuk memantau belajar di rumah, setelah orang tua mendaftar dan setuju.</p><a class="btn block" href="/app/guru/tes">Buka Tes di kelas</a></section>
<section class="card"><h2>Siswa bergabung lewat orang tua</h2><p>Siswa tidak punya akun sendiri. Orang tua masuk, menulis nama panggilan anak, memasukkan kode kelas, lalu menyetujui.</p></section>
<section class="card"><h2>Yang bisa Anda lihat</h2><p>Nama panggilan, misi yang selesai, dan skor tryout. Email dan data orang tua tidak terlihat.</p></section>
<section class="card"><h2>Arti angkanya</h2><p>Skor memakai soal latihan buatan TKA Yuk, bukan soal resmi TKA. Materi dengan jawaban benar di bawah 60% masuk daftar yang perlu diperdalam. Kelompok kesiapan adalah perkiraan dari skor itu, bukan ramalan nilai TKA.</p></section>
<section class="card"><h2>Mau melihat soalnya?</h2><p>Semua paket, kunci, dan pembahasan bisa dibaca di menu Soal.</p><a class="btn block" href="/app/guru/soal">Buka Soal</a></section>
<section class="card"><h2>Ada soal yang keliru?</h2><p>Buka soalnya di menu Soal, lalu tekan Laporkan soal ini.</p></section>`));
  });
  app.post("/app/guru/kelas", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const id = await buatKelas(s.db, s.user.id, String(s.f.nama ?? ""), Date.now());
    return c.redirect(id ? `/app/guru/kelas/${id}` : "/app/guru?p=nama", 302);
  });
  app.get("/app/guru/kelas/:id", async (c) => {
    if (!c.env.DB) return c.text("Tidak ditemukan", 404);
    const s = await siapa(c); if (!s) return c.redirect("/masuk?ke=guru", 302);
    const k = await kelasMilik(s.db, c.req.param("id"), s.user.id); if (!k) return c.text("Tidak ditemukan", 404);
    const l = await laporan(s.db, k.id);
    // Analisis materi: jumlahkan benar/total per materi dari semua tryout selesai; per anak dan sekelas.
    const baca = await pembaca(s.db), kelas: PerMateri = new Map(), perAnak = new Map<string, PerMateri>();
    for (const t of l.tryout) { const pa = perAnak.get(t.learner_id) ?? new Map(); perAnak.set(t.learner_id, pa); tambahMateri(baca, t, kelas, pa); }
    const GAYA_ULANG = `<style>${KEMAMPUAN_CSS}.bwa{background:#1F8F52!important;color:#fff!important;box-shadow:0 4px 0 #14633A!important}.bton{background:var(--pri-soft)!important;box-shadow:none!important}.kdb{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 10px 10px 16px;border-radius:18px;background:var(--pri-soft)}main .kdb>*{margin:0}.kdb small{display:block;font-size:13px;font-weight:700;color:var(--fg)}.kdb b{font-size:22px!important;white-space:nowrap}@media(max-width:350px){.kdb b{font-size:18px!important}.kdb .btn svg{display:none}}.kdb .btn{min-height:46px;padding:0 14px}.ulang{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.ulang li{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:var(--bad-bg);font-size:15px;line-height:1.3}.ulang em{font-style:normal;font-weight:800;font-size:13px;padding:2px 8px;border-radius:999px;background:var(--surface)}main .ulang{padding:0}.ulang em{flex:none;white-space:nowrap}
.duab{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px}main .duab>*+*{margin-top:0}.duab .btn{padding:0 8px}.duab [hidden]{display:none}.kpend{display:grid;gap:10px}main .kpend>*{margin:0}.kpend b{font-size:20px;letter-spacing:.05em;color:var(--pri);user-select:all;-webkit-user-select:all}.kodek{text-align:center}.kodek .kd{margin-top:2px;font-size:clamp(28px,9vw,38px);line-height:1.2;font-weight:900;letter-spacing:.08em;color:var(--pri);user-select:all;-webkit-user-select:all}.gangka{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.gangka div{display:flex;flex-direction:column-reverse;justify-content:flex-end;padding:14px 8px;border-radius:18px;background:var(--surface);box-shadow:var(--sh);text-align:center}.gangka div{min-width:0}@media(max-width:350px){.gangka{gap:6px}.gangka div{padding:12px 2px!important}.gangka dt{font-size:12px!important}}.gangka dt{font-size:13px;line-height:1.3;font-weight:700;color:var(--mut)}.gangka dd{margin:0 0 2px;font-size:26px;line-height:1.15;font-weight:900}
.ksiap{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}main .ksiap>*+*{margin-top:0}.ksiap>*{display:flex;flex-direction:column;padding:14px;border-radius:18px;text-decoration:none}.ksiap b{font-size:30px;line-height:1.1}.ksiap span{font-weight:800;font-size:16px;line-height:1.3}.ksiap small{font-size:14px;line-height:1.35;margin-top:4px}.ksiap a:active{transform:scale(.97)}@media(min-width:700px){.ksiap{grid-template-columns:repeat(4,minmax(0,1fr))}}.kjud{display:flex;align-items:center;gap:10px;margin:22px 0 10px;font-size:18px;scroll-margin-top:90px}.kjud i{display:grid;place-items:center;min-width:32px;height:32px;padding:0 6px;border-radius:999px;font-style:normal;font-size:16px}
.lagi{box-shadow:none;background:var(--bg)}.dsiswa{display:grid;gap:10px}.siswa summary{min-height:66px;padding:10px 16px;gap:12px}.siswa summary b{display:block;font-size:17px;line-height:1.3}.siswa summary small{display:block;color:var(--mut);font-weight:600;font-size:14px}.sisi{display:grid;gap:14px;padding:4px 16px 16px}.sisi p{padding:0;margin:0 0 8px;color:inherit}</style>`, ANALISIS = `<section class="card"><h2>Kemampuan per materi</h2><p class="small muted">Gabungan tryout semua siswa, mulai dari yang paling rendah.</p>${kemampuan(kelas)}</section>`;
    const siap = l.anak.map((a) => ({ a, k: kesiapan(l.tryout.filter((t) => t.learner_id === a.id), k) }));
    const kartu = ({ a, k: ks }: (typeof siap)[number]) => {
      const misi = l.misi.filter((m) => m.learner_id === a.id), ty = l.tryout.filter((t) => t.learner_id === a.id);
      const cerita = misi.filter((m) => !m.misi.startsWith("m-")), per = new Map<string, number[]>();
      for (const m of misi) { const x = /^m-(.+):\d+$/.exec(m.misi); if (x) per.set(x[1], [...(per.get(x[1]) ?? []), m.skor_cek ?? 0]); }
      const barisMisi = cerita.map((m) => `<li>${esc(MISI.find((x) => x.kode === m.misi)?.judul ?? (m.misi === KODE ? JUDUL : m.misi))}: ${m.langkah === "selesai" ? `selesai${m.skor_cek === null ? "" : `, skor latihan ${m.skor_cek}`}` : "sedang dikerjakan"}</li>`).concat([...per].map(([k, n]) => `<li>${esc(materiOleh(k)?.judul ?? k)}: ${n.length} misi, rata-rata ${Math.round(n.reduce((x, y) => x + y, 0) / n.length)}</li>`));
      const barisTy = ty.slice(0, 6).map((t) => `<li>Tryout ${esc(PAKET.has(t.paket) ? namaPaket(t.paket) : t.paket)}: skor latihan ${t.skor}</li>`);
      return `<details class="siswa"><summary><span><b>${esc(a.nama_panggilan)}</b><small>${ty.length ? `Matematika ${ks.mtk ?? "–"}, B. Indonesia ${ks.bi ?? "–"}` : misi.length ? `${misi.length} misi, belum tryout` : "Belum ada hasil"}</small></span></summary><div class="sisi"><p><b>${ks.alasan}</b></p>${barisMisi.length || barisTy.length ? `<ul>${barisTy.join("")}${barisMisi.join("")}</ul>` : `<p class="muted">Belum ada hasil.</p>`}${ty.length ? kemampuan(perAnak.get(a.id)) : ""}<details class="lagi"><summary>Keluarkan dari kelas</summary><form method="post" action="/app/guru/kelas/${k.id}/keluarkan" class="sisi"><p>${esc(a.nama_panggilan)} tidak terlihat lagi di kelas ini. Hasil belajarnya tidak terhapus.</p>${hidden("csrf", s.csrf)}${hidden("anak", a.id)}<button class="btn block" type="submit" aria-label="Keluarkan ${esc(a.nama_panggilan)}">Ya, keluarkan</button></form></details></div></details>`;
    };
    const per = KELOMPOK.map((g) => ({ g, s: siap.filter((x) => x.k.id === g.id).sort((x, y) => Math.min(x.k.mtk ?? 101, x.k.bi ?? 101) - Math.min(y.k.mtk ?? 101, y.k.bi ?? 101)) }));
    const petak = `<section class="card"><h2>Kesiapan siswa</h2><p class="small muted">Tekan kelompok untuk melihat namanya.</p><div class="ksiap">${per.map(({ g, s }) => { const isi = `<b>${s.length}</b><span>${g.nama}</span><small>${g.ket}</small>`, gaya = `style="background:${g.latar};color:${g.teks}"`; return s.length ? `<a href="#k-${g.id}" ${gaya}>${isi}</a>` : `<div ${gaya}>${isi}</div>`; }).join("")}</div>
<details class="lagi"><summary>Cara menghitungnya</summary><div class="sisi"><ul><li>Dihitung per mata pelajaran dari rata-rata ${TERAKHIR} paket terakhir. Kelompok mengikuti nilai yang lebih rendah.</li><li>Di bawah ${k.batas_hampir}: Perlu didampingi. ${k.batas_hampir}–${k.batas_siap - 1}: Hampir siap. ${k.batas_siap} ke atas: Siap, asal sudah mencoba paket 4 ke atas di kedua mata pelajaran.</li><li>Tryout dengan kurang dari ${MIN_JAWAB} jawaban tidak dihitung.</li></ul><a class="btn block" href="/app/guru/kelas/${k.id}?p=ubah#batas">Ubah batas nilai</a></div></details>
<p class="small muted">Ini perkiraan dari soal latihan, bukan ramalan nilai TKA. Hanya Anda yang melihatnya.</p></section>`;
    const anak = per.filter((x) => x.s.length).map(({ g, s }) => `<h3 class="kjud" id="k-${g.id}"><i style="background:${g.latar};color:${g.teks}">${s.length}</i>${g.nama}</h3><div class="dsiswa">${s.map(kartu).join("")}</div>`).join("");
    const tautan = `${new URL(c.req.url).origin}/app/kelas?kode=${k.kode}`;
    const pesan = `Bapak/Ibu, silakan gabung kelas ${k.nama} di TKA Yuk.\n1. Buka ${tautan}\n2. Masuk sebagai orang tua pakai akun Google\n3. Tulis nama panggilan anak, lalu setujui\nKode kelas: ${k.kode}`;
    const skor = l.tryout.map((t) => t.skor), aktif = new Set([...l.tryout, ...l.misi].map((x) => x.learner_id)).size;
    const wa = `https://wa.me/?text=${encodeURIComponent(pesan)}`, salin = `<button class="btn bton" type="button" data-salin="${tautan}">${icon("tautan")}Salin tautan</button><button class="btn bton" type="button" data-bagi="${esc(pesan)}">${icon("bagi")}Bagikan</button>`, kode = `<div class="kdb"><p><small>Kode kelas</small><b>${k.kode}</b></p><button class="btn pri" type="button" data-salin="${k.kode}">${icon("salin")}Salin kode</button></div>`, tombolWa = `<a class="btn bwa block" href="${wa}" target="_blank" rel="noopener">${icon("wa")}Kirim lewat WhatsApp</a>`;
    const ajak = `${kode}<p class="small muted">Pesannya sudah berisi tautan dan langkah untuk orang tua.</p>${tombolWa}<div class="duab">${salin}</div>`;
    // Kelas kosong: kode dulu. Sudah ada siswa: hasil dulu, kode dilipat.
    return c.html(layar(k.nama, `${GAYA_ULANG}<a class="kbl" href="/app/guru">${icon("kembali")}Semua kelas</a><h1>${esc(k.nama)}</h1>${c.req.query("p") === "tersimpan" ? `<p class="callout" role="status">Batas nilai tersimpan.</p>` : ""}
${l.anak.length ? `<section class="card kpend">${kode}${tombolWa}<div class="duab">${salin}</div></section><dl class="gangka"><div><dt>siswa bergabung</dt><dd>${l.anak.length}</dd></div><div><dt>sudah mengerjakan</dt><dd>${aktif}</dd></div><div><dt>rata-rata tryout</dt><dd>${skor.length ? Math.round(skor.reduce((x, y) => x + y, 0) / skor.length) : "–"}</dd></div></dl>
${petak}${ANALISIS}<h2>Siswa</h2><p class="small muted">Tekan nama untuk melihat hasilnya.</p>${anak}
<h2 id="batas" style="scroll-margin-top:90px">Atur kelas</h2>
<details${["batas", "ubah"].includes(c.req.query("p") ?? "") ? " open" : ""}><summary>Batas nilai kesiapan</summary><form method="post" action="/app/guru/kelas/${k.id}/batas" class="sisi">${c.req.query("p") === "batas" ? `<p class="callout" role="alert" style="padding:12px 14px">Belum disimpan. Isi angka 1 sampai 100. Batas Siap harus lebih besar.</p>` : ""}<p>Berlaku hanya untuk kelas ini.</p>${hidden("csrf", s.csrf)}<div><label for="bh"><b>Hampir siap mulai nilai</b></label><input id="bh" name="hampir" type="number" inputmode="numeric" min="1" max="99" required value="${k.batas_hampir}" ${isian}></div><div><label for="bs"><b>Siap mulai nilai</b></label><input id="bs" name="siap" type="number" inputmode="numeric" min="2" max="100" required value="${k.batas_siap}" ${isian}></div><p class="small muted">Nilai di bawah batas Hampir siap masuk Perlu didampingi. Angka awalnya ${BATAS_AWAL.batas_hampir} dan ${BATAS_AWAL.batas_siap}.</p><button class="btn pri block" type="submit">Simpan batas nilai</button></form></details>`
  : `<p>Belum ada siswa. Kirim kode ini ke orang tua siswa.</p><section class="card kpend">${ajak}</section><section class="card"><h2>Setelah itu</h2><p>Orang tua masuk, memasukkan kode, lalu setuju. Nama siswa akan muncul di halaman ini. Satu kelas paling banyak ${MAKS_ANGGOTA} siswa.</p></section>`}
<details><summary>Hapus kelas ini</summary><form method="post" action="/app/guru/kelas/${k.id}/hapus" class="sisi"><p>Profil dan hasil belajar anak tidak ikut terhapus.</p>${hidden("csrf", s.csrf)}<button class="btn block" type="submit">Ya, hapus kelas</button></form></details>`));
  });
  app.post("/app/guru/kelas/:id/:aksi", async (c) => {
    const s = await tulis(c); if (!s) return tolak(c);
    const k = await kelasMilik(s.db, c.req.param("id") ?? "", s.user.id); if (!k) return c.text("Tidak ditemukan", 404);
    if (c.req.param("aksi") === "hapus") { await hapusKelas(s.db, k.id); return c.redirect("/app/guru", 302); }
    if (c.req.param("aksi") === "keluarkan") { await keluarKelas(s.db, k.id, String(s.f.anak ?? "")); return c.redirect(`/app/guru/kelas/${k.id}`, 302); }
    if (c.req.param("aksi") === "batas") {
      const b = bacaBatas(s.f.hampir, s.f.siap); if (b) await aturBatas(s.db, k.id, b);
      return c.redirect(`/app/guru/kelas/${k.id}?p=${b ? "tersimpan" : "batas#batas"}`, 302);
    }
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
    // Belum masuk: ke halaman masuk lalu kembali ke sini. Sudah masuk tapi belum punya anak: ke ruang orang tua. Kode dari tautan guru diingat selama satu jam.
    const s = await pilihan(c), kode = rapikanKode(c.req.query("kode") ?? getCookie(c, "kode") ?? "");
    if (!s) {
      if (kode) setCookie(c, "kode", kode, { path: "/app", maxAge: 3600, sameSite: "Lax", httpOnly: true, secure: new URL(c.req.url).protocol === "https:" });
      return c.redirect(c.env.DB && !(await siapa(c)) ? "/masuk?ke=kelas" : "/app", 302);
    }
    if (getCookie(c, "kode")) deleteCookie(c, "kode", { path: "/app" });
    // Percobaan menebak kode dibatasi.
    const b = c.env.BATAS_MASUK;
    if (kode && b && !(await b.limit({ key: "kode:" + s.user.id })).success) return c.text("Terlalu banyak percobaan. Tunggu sebentar.", 429);
    const lain = (await daftarAnak(s.db, s.user.id)).filter((a) => a.id !== s.anak.id);
    const calon = kode ? await kelasByKode(s.db, kode) : undefined;
    const ikut = await kelasAnak(s.db, s.anak.id), nama = esc(s.anak.nama_panggilan), sudah = calon && ikut.some((k) => k.id === calon.id);
    return c.html(layar("Gabung kelas", `<a class="kbl" href="/app">${icon("kembali")}Beranda</a><h1>Kelas ${nama}</h1>${lain.length ? `<div class="row">${lain.map((a) => `<form method="post" action="/app/anak/${esc(a.id)}/pakai">${hidden("csrf", s.csrf)}${hidden("ke", "kelas")}<button class="btn" type="submit">Ganti ke ${esc(a.nama_panggilan)}</button></form>`).join("")}</div>` : ""}<p>${ikut.length ? `Guru di kelas ini bisa memantau misi dan skor ${nama}.` : `Dapat kode dari guru? Masukkan di sini supaya guru bisa memantau hasil belajar ${nama}.`}</p>
${ikut.length ? `<section class="card"><h2>Sudah bergabung</h2><ul class="sw">${ikut.map((k) => `<li><div><b>${esc(k.nama)}</b><br><span class="muted small">Guru: ${esc(k.guru)}</span></div><form method="post" action="/app/kelas/keluar">${hidden("csrf", s.csrf)}${hidden("kelas", k.id)}<button class="btn" type="submit" aria-label="Keluar dari ${esc(k.nama)}">Keluar</button></form></li>`).join("")}</ul></section>` : ""}
${sudah ? `<p class="callout" role="status">${nama} sudah bergabung di kelas ${esc(calon!.nama)}.</p>` : ""}${calon && !sudah ? `<form method="post" action="/app/kelas/gabung" class="card"><h2>${esc(calon.nama)}</h2><p>Guru: ${esc(calon.guru)}</p><p>Guru kelas ini akan bisa melihat <b>nama panggilan, progres misi, dan skor tryout</b> ${nama}. Email dan data orang tua tidak terlihat.</p>${hidden("csrf", s.csrf)}${hidden("kode", calon.kode)}<button class="btn pri block" type="submit">Setuju dan gabung</button><a class="btn block" href="/app">Batal</a></form>` : `<form method="get" action="/app/kelas" class="card">${kode ? `<p class="callout" role="alert">Kode tidak ditemukan.</p>` : ""}<label for="kd"><b>${ikut.length ? "Gabung kelas lain" : "Kode kelas dari guru"}</b></label><input id="kd" name="kode" maxlength="12" required autocomplete="off" autocapitalize="characters" ${isian}><button class="btn pri block" type="submit">Cari kelas</button></form>`}`));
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

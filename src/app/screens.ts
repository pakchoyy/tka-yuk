// Beranda, peta, dan daftar latihan. Semua angka berasal dari progres sungguhan (akun atau catatan di perangkat).
import { esc } from "../util";
import { appPage, icon } from "./layout";
import { LOKASI, STATUS_TEKS, statusLokasi, type Lokasi, type Progres, type Status } from "./data";
import { PETA_CSS, petaMatematika } from "../kampung/layar";
import { JUDUL, KODE } from "../kampung/data";
import { MISI } from "./konten";
import { AMBANG_ULANG } from "./misi";

const chip = (m: Lokasi["mapel"]) => `<span class="chip ${m === "Matematika" ? "mtk" : "bi"}">${esc(m)}</span>`;
const ikon: Record<Status, "main" | "lingkar" | "kunci" | "cek"> = { berjalan: "main", belum: "lingkar", selesai: "cek", segera: "kunci" };
const pil = (s: Status) => `<span class="status ${s === "segera" || s === "belum" ? "mut" : "ok"}">${icon(ikon[s])}${STATUS_TEKS[s]}</span>`;
const terbuka = LOKASI.filter((l) => l.kode);
const DCSS = `<style>.petak{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);color:var(--fg);text-decoration:none}.petak img{flex:none;width:112px;height:80px;object-fit:cover;border-radius:14px}.petak span{flex:1;min-width:0}.petak b{display:block;font-size:18px}.petak small{color:var(--mut);font-size:14px}.petak:active{transform:scale(.98)}
.pintas{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:0 0 16px}.pintas a{display:flex;flex-direction:column;gap:2px;min-height:96px;padding:14px;border-radius:18px;background:var(--w);color:#1F3B36;text-decoration:none}.pintas b{font-size:16px;margin-top:4px}.pintas small{font-size:13px;font-weight:600;opacity:.8}.pintas a:active{transform:scale(.97)}@media(min-width:640px){.pintas{grid-template-columns:repeat(4,1fr)}}</style>`;
const ajakan: Record<Status, string> = { belum: "Mulai", berjalan: "Lanjutkan", selesai: "Ulangi", segera: "" };

export function beranda(p: Progres, nama?: string): string {
  const st = (l: Lokasi) => statusLokasi(l, p);
  const lanjut = terbuka.find((l) => st(l) === "berjalan") ?? terbuka.find((l) => st(l) === "belum");
  const selesai = terbuka.filter((l) => st(l) === "selesai").length, persen = Math.round((100 * selesai) / terbuka.length);
  const ulang = terbuka.filter((l) => { const s = p.get(l.kode!)?.skor; return s != null && s < AMBANG_ULANG; });
  return appPage({ title: "Dasbor", active: "dasbor", body: `${DCSS}<h1>Halo${nama ? `, ${esc(nama)}` : ""}!</h1><!--RINGKAS-->
${lanjut ? `<section class="card soft" aria-labelledby="misi"><p class="kode">${st(lanjut) === "berjalan" ? "Sedang dikerjakan" : "Misi berikutnya"}</p><h2 id="misi">${esc(lanjut.nama)}</h2><p>${chip(lanjut.mapel)} <span class="muted">${esc(lanjut.fokus)}</span></p><a class="btn pri block" href="/app/misi/${lanjut.kode}">${ajakan[st(lanjut)]} misi</a></section>` : ""}
<a class="petak" href="/app/peta"><img src="/img/peta-matematika.webp" alt="" width="640" height="300" loading="lazy"><span><b>Peta petualangan</b><small>${selesai} dari ${terbuka.length} misi selesai</small></span>${icon("panah")}</a>
${ulang.length ? `<section class="card" aria-labelledby="ulang"><h2 id="ulang">Misi yang perlu diulang</h2><ul class="sw">${ulang.map((l) => `<li><div><b>${esc(l.nama)}</b><br><span class="muted small">Skor latihan ${p.get(l.kode!)!.skor}</span></div><a class="btn" href="/app/misi/${l.kode}">Ulangi</a></li>`).join("")}</ul></section>` : ""}
<div class="pintas"><a href="/app/tryout" style="--w:#FFE9A8">${icon("tryout")}<b>Tryout</b><small>30 soal, pakai waktu</small></a><a href="/app/latihan" style="--w:#CFEFE0">${icon("latihan")}<b>Latihan</b><small>Pilih topik</small></a><a href="/app/buku" style="--w:#BFE0FF">${icon("cek")}<b>Catatan latihan</b><small>Riwayat jawaban</small></a><a href="/app/diskusi" style="--w:#FFC9D9">${icon("obrol")}<b>Tanya jawab</b><small>Kalau bingung</small></a></div>` });
}

export function peta(p: Progres, daftar: boolean): string {
  const kartu = (l: Lokasi) => { const s = statusLokasi(l, p); return `<li><div class="card"><h2>${esc(l.nama)}</h2><p>${chip(l.mapel)} <span class="muted">${esc(l.fokus)}</span></p><p>${pil(s)}</p>${l.kode ? `<a class="btn block" href="/app/misi/${l.kode}">${ajakan[s]} ${esc(l.nama)}</a>` : ""}</div></li>`; };
  return appPage({ title: "Peta petualangan", active: "petualangan", body: `${daftar ? "" : PETA_CSS}<h1>${daftar ? "Peta petualangan" : "Peta Matematika"}</h1>${daftar ? "" : "<p>Pilih tempat, mulai belajar</p>"}
<nav class="seg" aria-label="Tampilan peta"><a href="/app/peta"${daftar ? "" : ' aria-current="true"'}>Peta</a><a href="/app/peta?lihat=daftar"${daftar ? ' aria-current="true"' : ""}>Daftar</a></nav>
${daftar ? `<ol class="lokasi">${LOKASI.map(kartu).join("")}</ol>` : `${petaMatematika(p)}<h2>Bahasa Indonesia</h2><ol class="lokasi">${LOKASI.filter((l) => l.mapel !== "Matematika").map(kartu).join("")}</ol>`}` });
}

const LATCSS = `<style>.lat{padding:0;overflow:hidden}.lat .kep{display:flex;align-items:center;gap:14px;padding:16px 18px;background:#FFE7A8;color:#3B2A05}.lat.bi .kep{background:#CDEFE6;color:#0B3B35}.lat .kep svg{flex:none;width:48px;height:48px;padding:9px;border-radius:14px;background:#FFFDF6}.lat .kep h2{margin:0;font-size:19px;line-height:1.25}.lat .kep small{font-size:14px;opacity:.85}.lat .isi{padding:14px 18px 18px}.lat .isi>*+*{margin-top:10px}</style>`;
const gb = (d: string) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const G_MTK = gb("M4 4h16v16H4zM8 8v4M6 10h4M14 10h4M7 15l2 2M9 15l-2 2M14 15h4M14 18h4"), G_BI = gb("M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14");
const kepala = (judul: string, mapel: Lokasi["mapel"], sub: string) => `<div class="kep">${mapel === "Matematika" ? G_MTK : G_BI}<div><h2>${esc(judul)}</h2><small>${esc(mapel)} · ${esc(sub)}</small></div></div>`;
export function latihan(p: Progres): string {
  return appPage({ title: "Latihan", active: "latihan", body: `${LATCSS}<h1>Latihan</h1><p>Pilih topik, lalu langsung ke bagian yang kamu perlukan.</p>
<section class="card lat">${kepala(JUDUL, "Matematika", "Kampung Bilangan")}<div class="isi"><p>${pil(statusLokasi(LOKASI[0], p))}</p><p class="muted">Perkalian sebagai kelompok</p><a class="btn pri block" href="/app/misi/${KODE}">Buka misi</a></div></section>
${MISI.map((m) => { const s = p.get(m.kode), u = `/app/misi/${m.kode}`; return `<section class="card lat${m.mapel === "Matematika" ? "" : " bi"}">${kepala(m.judul, m.mapel, `${m.latihan.length} soal latihan`)}<div class="isi"><p>${pil(!s ? "belum" : s.selesai ? "selesai" : "berjalan")}</p><p class="muted">${esc(m.skills.join(", "))}</p>${s?.skor != null ? `<p>Skor latihan terakhir: <b>${s.skor}</b></p>` : ""}<a class="btn pri block" href="${u}/latihan/1">Kerjakan ${m.latihan.length} soal latihan</a><div class="row"><a class="btn" href="${u}/materi">Baca materi</a><a class="btn" href="${u}/cek">Kuis akhir</a></div></div></section>`; }).join("")}
<a class="btn block" href="/app/buku">Catatan latihan</a>` });
}

// Beranda, peta, dan daftar latihan. Semua angka berasal dari progres sungguhan (akun atau catatan di perangkat).
import { KOPI } from "../materi/rute";
import { esc } from "../util";
import { appPage, icon } from "./layout";
import { LOKASI, STATUS_TEKS, statusLokasi, type Lokasi, type Progres, type Status } from "./data";
import { PETA_CSS, PETA_MAPEL, lokasiMapel, petaMapel, type MapelPeta } from "../kampung/layar";
import { JUDUL, KODE } from "../kampung/data";
import { MISI } from "./konten";
import { AMBANG_ULANG } from "./misi";

const chip = (m: Lokasi["mapel"]) => `<span class="chip ${m === "Matematika" ? "mtk" : "bi"}">${esc(m)}</span>`;
const ikon: Record<Status, "main" | "lingkar" | "kunci" | "cek"> = { berjalan: "main", belum: "lingkar", selesai: "cek", segera: "kunci" };
const pil = (s: Status) => `<span class="status ${s === "segera" || s === "belum" ? "mut" : "ok"}">${icon(ikon[s])}${STATUS_TEKS[s]}</span>`;
const terbuka = LOKASI.filter((l) => l.kode);
const DCSS = `<style>.petak{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);color:var(--fg);text-decoration:none}.petak img{flex:none;width:112px;height:80px;object-fit:cover;object-position:50% 45%;border-radius:14px}.petak span{flex:1;min-width:0}.petak b{display:block;font-size:18px}.petak small{color:var(--mut);font-size:14px}.petak:active{transform:scale(.98)}
.pintas{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:0 0 16px}.pintas a{display:flex;flex-direction:column;gap:2px;min-height:96px;padding:14px;border-radius:18px;background:var(--w);color:#1F3B36;text-decoration:none}.pintas b{font-size:16px;margin-top:4px}.pintas small{font-size:13px;font-weight:600;opacity:.8}.pintas a:active{transform:scale(.97)}@media(min-width:640px){.pintas{grid-template-columns:repeat(4,1fr)}}</style>`;
const ajakan: Record<Status, string> = { belum: "Mulai", berjalan: "Lanjutkan", selesai: "Ulangi", segera: "" };

export function beranda(p: Progres, nama?: string): string {
  const st = (l: Lokasi) => statusLokasi(l, p);
  const lanjut = terbuka.find((l) => st(l) === "berjalan") ?? terbuka.find((l) => st(l) === "belum");
  const selesai = terbuka.filter((l) => st(l) === "selesai").length, persen = Math.round((100 * selesai) / terbuka.length);
  const ulang = terbuka.filter((l) => { const s = p.get(l.kode!)?.skor; return s != null && s < AMBANG_ULANG; });
  return appPage({ title: "Dasbor", active: "dasbor", body: `${DCSS}<h1>Halo${nama ? `, ${esc(nama)}` : ""}!</h1><!--RINGKAS-->
${lanjut ? `<section class="card soft" aria-labelledby="misi"><p class="kode">${st(lanjut) === "berjalan" ? "Sedang dikerjakan" : "Misi berikutnya"}</p><h2 id="misi">${esc(lanjut.nama)}</h2><p>${chip(lanjut.mapel)} <span class="muted">${esc(lanjut.fokus)}</span></p><a class="btn pri block" href="/app/misi/${lanjut.kode}">${ajakan[st(lanjut)]} misi</a></section>` : ""}
<a class="petak" href="/app/peta"><img src="/img/dunia.webp" alt="" width="640" height="616" loading="lazy"><span><b>Peta petualangan</b><small>${selesai} dari ${terbuka.length} misi selesai</small></span>${icon("panah")}</a>
${ulang.length ? `<section class="card" aria-labelledby="ulang"><h2 id="ulang">Misi yang perlu diulang</h2><ul class="sw">${ulang.map((l) => `<li><div><b>${esc(l.nama)}</b><br><span class="muted small">Skor latihan ${p.get(l.kode!)!.skor}</span></div><a class="btn" href="/app/misi/${l.kode}">Ulangi</a></li>`).join("")}</ul></section>` : ""}
<div class="pintas"><a href="/app/tryout" style="--w:#FFE9A8">${icon("tryout")}<b>Tryout</b><small>30 soal, pakai waktu</small></a><a href="/app/latihan" style="--w:#CFEFE0">${icon("latihan")}<b>Latihan</b><small>Pilih topik</small></a><a href="/app/materi" style="--w:#BFE0FF">${icon("cek")}<b>Penjelasan</b><small>Bergambar dan singkat</small></a><a href="/app/diskusi" style="--w:#FFC9D9">${icon("obrol")}<b>Tanya jawab</b><small>Kalau bingung</small></a></div><p class="small" style="text-align:center"><a href="/app/buku">Buka catatan latihan</a></p>${KOPI}` });
}

export function peta(p: Progres, lihat: MapelPeta | "daftar"): string {
  const kartu = (l: Lokasi) => { const s = statusLokasi(l, p); return `<li><div class="card"><h3>${esc(l.nama)}</h3><p>${chip(l.mapel)} <span class="muted">${esc(l.fokus)}</span></p><p>${pil(s)}</p>${l.kode ? `<a class="btn block" href="/app/misi/${l.kode}">${ajakan[s]} ${esc(l.nama)}</a>` : `<p class="small muted">Materi belum tersedia.</p>`}</div></li>`; };
  const pilih = (k: MapelPeta | "daftar", href: string, label: string) => `<a href="${href}"${lihat === k ? ' aria-current="page"' : ""}>${label}</a>`;
  const isi = lihat === "daftar"
    ? (["mtk", "bi"] as MapelPeta[]).map((m) => `<section aria-labelledby="dm-${m}"><h2 id="dm-${m}">${PETA_MAPEL[m].nama}</h2><ol class="lokasi">${lokasiMapel(m).map(kartu).join("")}</ol></section>`).join("")
    : petaMapel(p, lihat);
  return appPage({ title: lihat === "daftar" ? "Semua materi" : `Peta ${PETA_MAPEL[lihat].nama}`, active: "petualangan", body: `${PETA_CSS}<h1>Peta petualangan</h1><p class="muted">Pilih tempat, lalu mulai belajar. Mulai dari bawah peta.</p>
<nav class="segp" aria-label="Pilih peta">${pilih("mtk", "/app/peta", "Matematika")}${pilih("bi", "/app/peta?mapel=bi", "Bahasa Indonesia")}${pilih("daftar", "/app/peta?lihat=daftar", "Semua materi")}</nav>
${isi}` });
}


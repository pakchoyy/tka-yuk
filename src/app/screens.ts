// Beranda tamu dan peta. Semua angka berasal dari progres sungguhan (akun atau catatan di perangkat).
import { kartuJadwal } from "../jadwal";
import { KOPI } from "../materi/rute";
import { esc } from "../util";
import { appPage, icon } from "./layout";
import { bagian, bagianKini, LOKASI, STATUS_TEKS, rinci, statusLokasi, type Lokasi, type Progres, type Status } from "./data";
import { PETA_CSS, PETA_MAPEL, lokasiMapel, gambarTempat, petaMapel, type MapelPeta } from "../kampung/layar";

const chip = (m: Lokasi["mapel"]) => `<span class="chip ${m === "Matematika" ? "mtk" : "bi"}">${esc(m)}</span>`;
const ikon: Record<Status, "main" | "lingkar" | "cek"> = { berjalan: "main", belum: "lingkar", selesai: "cek" };
const pil = (s: Status, ket: string) => `<span class="status ${s === "belum" ? "mut" : "ok"}">${icon(ikon[s])}${ket}</span>`;
const DCSS = `<style>.petak{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px;border-radius:22px;background:var(--surface);box-shadow:var(--sh);color:var(--fg);text-decoration:none}.petak img{flex:none;width:112px;height:80px;object-fit:cover;object-position:50% 45%;border-radius:14px}.petak span{flex:1;min-width:0}.petak b{display:block;font-size:18px}.petak small{color:var(--mut);font-size:14px}.petak:active{transform:scale(.98)}
.ringkas{list-style:none;margin:0 0 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}main .ringkas{padding:0}.ringkas li{padding:12px;border-radius:18px;background:var(--w);color:#1F3B36}.ringkas b{display:block;font-size:28px;line-height:1.1;font-weight:900}.ringkas span{display:block;font-size:14px;line-height:1.3;font-weight:700}</style>`;

export function beranda(p: Progres, now: number, r: { misi: number; tryout: number; tinggi: number | null }): string {
  const st = (l: Lokasi) => statusLokasi(l, p), lanjut = LOKASI.find((l) => st(l) === "berjalan") ?? LOKASI.find((l) => st(l) === "belum");
  const ub = (n: string | number, l: string, w: string) => `<li style="--w:${w}"><b>${n}</b><span>${l}</span></li>`;
  return appPage({ title: "Beranda", active: "dasbor", body: `${DCSS}<h1>Beranda</h1>
${kartuJadwal(now)}
${r.misi || r.tryout ? `<ul class="ringkas" aria-label="Hasil di HP ini">${ub(r.misi, "misi selesai", "#CFEFE0")}${ub(r.tryout, "tryout selesai", "#FFE9A8")}${ub(r.tinggi ?? "–", "skor tertinggi", "#BFE0FF")}</ul>` : `<p>Mulai dari petualangan, atau langsung coba tryout.</p>`}
${lanjut ? `<section class="card soft" aria-labelledby="misi"><p class="kode">${st(lanjut) === "berjalan" ? "Lanjutkan" : "Mulai di sini"}</p><h2 id="misi">${esc(lanjut.nama)}</h2><p>${chip(lanjut.mapel)} <span class="muted">${esc(lanjut.fokus)}</span></p><a class="btn pri block" href="/app/tempat/${lanjut.id}">${st(lanjut) === "berjalan" ? "Lanjutkan" : "Mulai"}</a></section>` : ""}
<a class="petak" href="/app/peta"><img src="/img/dunia.webp?v=3" alt="" width="640" height="616" loading="lazy"><span><b>Peta petualangan</b><small>${LOKASI.length} tempat, banyak misi</small></span>${icon("panah")}</a>
<a class="btn block" href="/app/tryout">Kerjakan tryout</a>
<section class="card"><h2>Simpan hasil anak</h2><p>Sekarang hasil hanya ada di HP ini. Masuk supaya tersimpan dan bisa dipantau.</p><a class="btn block" href="/masuk">Masuk</a></section>${KOPI}` });
}

export function peta(p: Progres, lihat: MapelPeta | "daftar", nama = ""): string {
  const kartu = (l: Lokasi) => { const s = statusLokasi(l, p), r = rinci(l, p); return `<li><a class="dtp" href="/app/tempat/${l.id}">${gambarTempat(l, 340)}<span><b>${esc(l.nama)}</b><span>${esc(l.fokus)}</span><i style="--v:${Math.round((100 * r.selesai) / r.total)}%"></i><small>${s === "berjalan" ? `Bagian ${bagianKini(l, p).no} dari ${bagian(l).length}` : s === "selesai" ? "Selesai" : `${bagian(l).length} bagian`}</small></span></a></li>`; };
  const pilih = (k: MapelPeta | "daftar", href: string, label: string) => `<a href="${href}"${lihat === k ? ' aria-current="page"' : ""}>${label}</a>`;
  const isi = lihat === "daftar"
    ? (["mtk", "bi"] as MapelPeta[]).map((m) => `<section aria-labelledby="dm-${m}"><h2 id="dm-${m}">${PETA_MAPEL[m].nama}</h2><ol class="lokasi">${lokasiMapel(m).map(kartu).join("")}</ol></section>`).join("")
    : petaMapel(p, lihat, nama);
  return appPage({ title: lihat === "daftar" ? "Semua materi" : `Peta ${PETA_MAPEL[lihat].nama}`, active: "petualangan", body: `${PETA_CSS}<style>main .lokasi{margin-top:12px}.dtp{display:grid;grid-template-columns:112px minmax(0,1fr);border-radius:22px;overflow:hidden;background:var(--surface);color:var(--fg);text-decoration:none;box-shadow:var(--sh);touch-action:manipulation}.dtp:active{transform:translateY(2px)}.dtp .tgbr{width:112px;height:100%;aspect-ratio:auto;min-height:124px}.dtp>span{display:grid;align-content:center;gap:5px;padding:14px 16px;font-size:15px;line-height:1.35}.dtp b{font:800 19px/1.2 "Baloo TKA",system-ui,sans-serif}.dtp i{height:8px;margin-top:4px;border-radius:8px;background:var(--rule);overflow:hidden}.dtp i::after{content:"";display:block;height:100%;width:var(--v);background:var(--pri)}.dtp small{font-size:13.5px;font-weight:700;color:var(--mut)}</style><h1>Peta petualangan</h1><p class="muted">${lihat === "daftar" ? "Tiap tempat berisi penjelasan dan misi." : "Ketuk tempat yang ingin kamu kunjungi."}</p>
<nav class="segp" aria-label="Pilih peta">${pilih("mtk", "/app/peta", "Matematika")}${pilih("bi", "/app/peta?mapel=bi", "Bahasa Indonesia")}${pilih("daftar", "/app/peta?lihat=daftar", "Semua materi")}</nav>
${isi}` });
}

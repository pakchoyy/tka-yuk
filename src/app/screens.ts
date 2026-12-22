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
const ajakan: Record<Status, string> = { belum: "Mulai", berjalan: "Lanjutkan", selesai: "Ulangi", segera: "" };

export function beranda(p: Progres, nama?: string): string {
  const st = (l: Lokasi) => statusLokasi(l, p);
  const lanjut = terbuka.find((l) => st(l) === "berjalan") ?? terbuka.find((l) => st(l) === "belum");
  const selesai = terbuka.filter((l) => st(l) === "selesai").length, persen = Math.round((100 * selesai) / terbuka.length);
  const ulang = terbuka.filter((l) => { const s = p.get(l.kode!)?.skor; return s != null && s < AMBANG_ULANG; });
  return appPage({ title: "Petualangan", active: "petualangan", body: `<h1>Halo${nama ? `, ${esc(nama)}` : ""}! Yuk ${p.size ? "lanjutkan" : "mulai"} <mark>petualanganmu</mark></h1>
${lanjut ? `<section class="card soft" aria-labelledby="misi"><p class="kode">${st(lanjut) === "berjalan" ? "Sedang dikerjakan" : "Misi berikutnya"}</p><h2 id="misi">${esc(lanjut.nama)}</h2><p>${chip(lanjut.mapel)} <span class="muted">${esc(lanjut.fokus)}</span></p><a class="btn pri block" href="/app/misi/${lanjut.kode}">${ajakan[st(lanjut)]} misi</a></section>` : `<section class="card soft"><h2>Semua misi selesai</h2><p>Hebat! Sekarang coba tryout untuk mengukur kemampuanmu.</p><a class="btn pri block" href="/app/tryout">Buka tryout</a></section>`}
<section class="card" aria-labelledby="jalan"><h2 id="jalan">Perjalananmu</h2><div class="mrow"><span>Misi selesai</span><b>${selesai} dari ${terbuka.length}</b><div class="meter" role="img" aria-label="${persen} persen"><i style="--v:${persen}%"></i></div></div><a class="btn block" href="/app/peta">Buka peta petualangan</a></section>
${ulang.length ? `<section class="card" aria-labelledby="ulang"><h2 id="ulang">Perlu dipelajari lagi</h2><ul class="sw">${ulang.map((l) => `<li><div><b>${esc(l.nama)}</b><br><span class="muted small">Skor latihan ${p.get(l.kode!)!.skor}</span></div><a class="btn" href="/app/misi/${l.kode}/materi" aria-label="Ulangi ${esc(l.nama)}">Ulangi</a></li>`).join("")}</ul></section>` : ""}
${lanjut ? `<section class="card"><h2>Coba tryout</h2><p>Kerjakan tryout 30 soal dengan waktu, lalu pelajari pembahasannya.</p><a class="btn block" href="/app/tryout">Pilih tryout</a></section>` : ""}` });
}

export function peta(p: Progres, daftar: boolean): string {
  const kartu = (l: Lokasi) => { const s = statusLokasi(l, p); return `<li><div class="card"><h2>${esc(l.nama)}</h2><p>${chip(l.mapel)} <span class="muted">${esc(l.fokus)}</span></p><p>${pil(s)}</p>${l.kode ? `<a class="btn block" href="/app/misi/${l.kode}">${ajakan[s]} ${esc(l.nama)}</a>` : ""}</div></li>`; };
  return appPage({ title: "Peta petualangan", active: "petualangan", body: `${daftar ? "" : PETA_CSS}<h1>${daftar ? "Peta petualangan" : "Peta Matematika"}</h1>${daftar ? "" : "<p>Pilih tempat, mulai belajar</p>"}
<nav class="seg" aria-label="Tampilan peta"><a href="/app/peta"${daftar ? "" : ' aria-current="true"'}>Peta</a><a href="/app/peta?lihat=daftar"${daftar ? ' aria-current="true"' : ""}>Daftar</a></nav>
${daftar ? `<ol class="lokasi">${LOKASI.map(kartu).join("")}</ol>` : `${petaMatematika(p)}<h2>Bahasa Indonesia</h2><ol class="lokasi">${LOKASI.filter((l) => l.mapel !== "Matematika").map(kartu).join("")}</ol>`}` });
}

export function latihan(p: Progres): string {
  return appPage({ title: "Latihan", active: "latihan", body: `<h1>Latihan</h1><p>Pilih topik, lalu langsung ke bagian yang kamu perlukan.</p>
<section class="card"><h2>${JUDUL}</h2><p>${chip("Matematika")} ${pil(statusLokasi(LOKASI[0], p))}</p><p class="muted">Kampung Bilangan: perkalian sebagai kelompok</p><a class="btn pri block" href="/app/misi/${KODE}">Buka misi</a></section>
${MISI.map((m) => { const s = p.get(m.kode), u = `/app/misi/${m.kode}`; return `<section class="card"><h2>${esc(m.judul)}</h2><p>${chip(m.mapel)} ${pil(!s ? "belum" : s.selesai ? "selesai" : "berjalan")}</p><p class="muted">${esc(m.skills.join(", "))}</p>${s?.skor != null ? `<p>Skor latihan terakhir: <b>${s.skor}</b></p>` : ""}<a class="btn pri block" href="${u}/latihan/1">Kerjakan ${m.latihan.length} soal latihan</a><div class="row"><a class="btn" href="${u}/materi">Baca materi</a><a class="btn" href="${u}/cek">Kuis akhir</a></div></section>`; }).join("")}
<a class="btn block" href="/app/buku">Catatan latihan</a>` });
}

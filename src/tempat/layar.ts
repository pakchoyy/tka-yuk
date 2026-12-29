// Halaman satu tempat di peta: misi cerita (bila ada), lalu tiap materi dengan penjelasan bergambar dan deretan misinya.
import { appPage, icon } from "../app/layout";
import { esc } from "../util";
import { LOKASI, kunciMisi, rinci, type Lokasi, type Progres } from "../app/data";
import { materiOleh } from "../materi/isi";
import { misiByKode } from "../app/konten";
import { JUDUL } from "../kampung/data";

const CSS = `<style>.maju{display:flex;align-items:center;gap:12px;font-weight:800;font-size:15px}.maju i{flex:1;height:12px;border-radius:12px;background:var(--rule);overflow:hidden}.maju i::after{content:"";display:block;height:100%;width:var(--v);background:var(--pri);border-radius:12px}
.mat{display:grid;gap:12px}main .mat>*+*{margin-top:0}.mat header{display:flex;align-items:center;gap:12px}.mat header>i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:14px;background:var(--acc);color:var(--on-acc);font-style:normal;font-weight:900;font-size:19px}.mat h2{font-size:19px;line-height:1.25}.mat p{margin:0}
.ubin{list-style:none;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}main .ubin{padding:0}.ubin a{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:64px;border-radius:16px;background:var(--pri-soft);color:var(--fg);text-decoration:none;touch-action:manipulation}.ubin a:active{opacity:.6}.ubin b{font-size:19px;line-height:1.2;font-weight:900}.ubin small{font-size:12.5px;font-weight:700;color:var(--mut)}.ubin .done{background:var(--ok-bg);box-shadow:inset 0 0 0 2px var(--ok)}.ubin .ulang{background:#FFE7A8;color:#3B2A05}.ubin .ulang small{color:inherit}.ubin .kini{background:var(--pri);color:var(--pri-ink)}.ubin .kini small{color:inherit}
.lagi{box-shadow:none;background:var(--bg)}.lagi .ubin{padding:4px 12px 14px}@media(min-width:700px){.ubin{grid-template-columns:repeat(8,minmax(0,1fr))}}</style>`;
const TAMPIL = 8;
export function layarTempat(l: Lokasi, p: Progres, set: Map<string, number>, lemah: Map<string, number>): string {
  const r = rinci(l, p), bi = l.mapel !== "Matematika", se = LOKASI.filter((x) => x.mapel === l.mapel), lanjut = se[se.indexOf(l) + 1];
  let kini = false; // satu misi berikutnya yang disorot
  const cerita = l.kode ? p.get(l.kode) : undefined, sorotCerita = !!l.kode && !cerita?.selesai; if (sorotCerita) kini = true;
  const ubin = (m: string, i: number) => { const x = p.get(kunciMisi(m, i)), sorot = !kini && !x?.selesai, rendah = x?.skor != null && x.skor < 60; if (sorot) kini = true;
    return `<li><a href="/app/latihan/${m}/${i}/1" class="${x?.selesai ? (rendah ? "ulang" : "done") : sorot ? "kini" : ""}" aria-label="Misi ${i}${x?.selesai ? `, selesai, skor ${x.skor}` : ""}"><b>${i}</b><small>${x?.selesai ? `${rendah ? "Ulangi" : "Skor"} ${x.skor}` : sorot ? "Mulai" : "5 soal"}</small></a></li>`; };
  const materi = l.materi.map((s, no) => { const m = materiOleh(s)!, n = set.get(s) ?? 0, semua = Array.from({ length: n }, (_, i) => ubin(s, i + 1)), w = lemah.get(s);
    return `<section class="card mat"><header><i aria-hidden="true">${no + 1}</i><div><h2>${esc(m.judul)}</h2>${w === undefined ? "" : `<p class="small" style="color:var(--bad);font-weight:800">Perlu diulang, tryout benar ${w}%</p>`}</div></header><a class="btn block" href="/app/materi/${s}">Lihat penjelasannya dulu</a>${n ? `<ul class="ubin">${semua.slice(0, TAMPIL).join("")}</ul>${n > TAMPIL ? `<details class="lagi"><summary>${n - TAMPIL} misi lagi</summary><ul class="ubin">${semua.slice(TAMPIL).join("")}</ul></details>` : ""}` : `<p class="muted">Soalnya sedang diperbaiki.</p>`}</section>`; }).join("");
  return appPage({ title: l.nama, active: "petualangan", body: `${CSS}<a class="kbl" href="/app/peta${bi ? "?mapel=bi" : ""}">${icon("kembali")}Peta ${l.mapel}</a><h1>${esc(l.nama)}</h1><p>${esc(l.fokus)}</p>
<p class="maju"><i style="--v:${Math.round((100 * r.selesai) / r.total)}%"></i>${r.selesai} dari ${r.total} misi</p>
${l.kode ? `<section class="card soft"><h2>Misi pembuka: ${esc(l.id === "kampung" ? JUDUL : misiByKode(l.kode)!.skills[0])}</h2><p>${cerita?.selesai ? `Sudah selesai${cerita.skor === null ? "" : `, skor latihan ${cerita.skor}`}.` : "Belajar pelan-pelan, dengan contoh dan petunjuk."}</p><a class="btn${sorotCerita ? " pri" : ""} block" href="/app/misi/${l.kode}">${cerita?.selesai ? "Ulangi" : cerita ? "Lanjutkan" : "Mulai"}</a></section>` : ""}
${materi}
${lanjut ? `<a class="btn block" href="/app/tempat/${lanjut.id}">Tempat berikutnya: ${esc(lanjut.nama)}</a>` : ""}` });
}

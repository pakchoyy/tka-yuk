// Membuat ulang gambar soal supaya terbaca di HP: tabel, bagan, dan piktogram jadi HTML; diagram batang dan bangun digambar ulang dengan huruf besar.
// Pakai: node scripts/gambar/ubah.cjs masukan.json keluaran.json   (masukan: [[svg,[[id,kolom],...]],...])
const { chromium } = require("playwright"), fs = require("fs");
const attr = (s, n) => { const m = s.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? m[1] : null; }, num = (s, n) => Number(attr(s, n));
const texts = (s) => [...s.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ x: num(m[1], "x"), y: num(m[1], "y"), a: attr(m[1], "text-anchor"), t: m[2].trim(), w: attr(m[1], "font-weight") }));
const baris = (t) => { const r = []; for (const x of [...t].sort((a, b) => a.y - b.y)) { const l = r[r.length - 1]; l && Math.abs(l[0].y - x.y) < 5 ? l.push(x) : r.push([x]); } return r.map((l) => l.sort((a, b) => a.x - b.x)); };
const label = (s) => attr(s.match(/<svg[^>]*>/)[0], "aria-label") ?? "";
const angka = (t) => /^[\d.,]+( (m|cm|kg|menit))?$/.test(t);
const tabel = (s, judul = "", catatan = "") => { const r = baris(texts(s)), n = r[0].length; if (r.some((l) => l.length !== n)) throw Error("tabel " + label(s) + JSON.stringify(r.map((l) => l.length)));
  return tbl(r.map((l) => l.map((x) => x.t))); };
const tbl = (r, judul = "", kaki = "") => `<table class="tbq k${r[0].length}">${judul ? `<caption>${judul}</caption>` : ""}<thead><tr>${r[0].map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${r.slice(1).map((l) => `<tr>${l.map((c) => `<td${/^[\d.]+–[\d.]+$/.test(c) ? ' class="np"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>${kaki}`;
const alur = (l) => `<ol class="alurq">${l.map((x) => `<li>${/^[. ]+$/.test(x) ? '<span class="rumpang" aria-label="belum diisi">? ? ?</span>' : `<span>${x}</span>`}</li>`).join("")}</ol>`;
const ikon = (k, setengah) => k === "buku" ? `<svg viewBox="0 0 ${setengah ? 11 : 22} 26" width="${setengah ? 11 : 22}" height="26" aria-hidden="true"><rect width="${setengah ? 11 : 22}" height="26" rx="3" fill="#2563EB"/>${setengah ? "" : '<path d="M5 8h12" stroke="#fff" stroke-width="1.5"/>'}</svg>`
  : `<svg viewBox="0 0 ${setengah ? 13 : 26} 26" width="${setengah ? 13 : 26}" height="26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F59E0B"/></svg>`;
function pikto(s) {
  const buku = /<rect/.test(s), k = buku ? "buku" : "bulat";
  const penuh = buku ? [...s.matchAll(/<rect([^>]*)>/g)].filter((m) => num(m[1], "width") >= 14 && num(m[1], "height") >= 20).map((m) => num(m[1], "y") + 11) : [...s.matchAll(/<circle([^>]*)>/g)].filter((m) => num(m[1], "r") === 11).map((m) => num(m[1], "cy"));
  const paruh = buku ? [...s.matchAll(/<rect([^>]*)>/g)].filter((m) => num(m[1], "width") < 14 && num(m[1], "height") >= 20).map((m) => num(m[1], "y") + 11) : [...s.matchAll(/<path d="M ?[\d.]+ ([\d.]+) ?A ?11 11/g)].map((m) => Number(m[1]) + 11);
  const t = texts(s), baris = t.filter((x) => !x.t.startsWith("=")), kunci = t.filter((x) => x.t.startsWith("=")), dekat = (a, y) => a.filter((v) => Math.abs(v - (y - 4)) < 9).length;
  const bilang = (p, h) => `${p}${h ? " setengah" : ""} gambar`;
  return `<table class="pikto"><tbody>${baris.map((b) => { const p = dekat(penuh, b.y), h = dekat(paruh, b.y); if (!p && !h) throw Error("pikto " + b.t); return `<tr><th scope="row">${b.t}</th><td role="img" aria-label="${bilang(p, h)}">${ikon(k, 0).repeat(p)}${h ? ikon(k, 1) : ""}</td></tr>`; }).join("")}</tbody></table><p class="kuncip">${kunci.map((x, i) => `<span>${ikon(k, i === 1)} ${x.t}</span>`).join("")}</p>`;
}
function batang(s) {
  const t = texts(s), sumbu = t.filter((x) => x.a === "end" && /^\d+$/.test(x.t)).sort((a, b) => b.y - a.y);
  const garis = [...s.matchAll(/<line([^>]*)>/g)].map((m) => num(m[1], "y1")), y0 = Math.max(...garis), y1 = Math.min(...garis), maks = Number(sumbu[sumbu.length - 1].t);
  const rect = [...s.matchAll(/<rect([^>]*)>/g)].map((m) => ({ x: num(m[1], "x"), w: num(m[1], "width"), y: num(m[1], "y"), h: num(m[1], "height"), f: attr(m[1], "fill") })), bar = rect.filter((r) => Math.abs(r.y + r.h - y0) < 1), leg = rect.filter((r) => !bar.includes(r));
  const kat = t.filter((x) => x.y > y0 + 8).sort((a, b) => a.x - b.x), nilai = t.filter((x) => x.a === "middle" && x.y < y0 + 2 && /^\d+$/.test(x.t)), satuan = t.find((x) => x.t === "cm");
  const dua = kat.length > 5 && kat.some((k) => k.t.includes(" ")) || kat.some((k) => k.t.includes(" ") && k.t.length > 7), L = maks > 99 ? 40 : 32, W = 340, T = (leg.length ? 44 : satuan ? 34 : 14), H = 236, D = H + T, lb = (W - L - 2) / kat.length, Y = (v) => D - (v / maks) * H;
  const tx = (x, y, a, c, e = "") => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" text-anchor="${a}" font-size="16" fill="currentColor"${e}>${c}</text>`;
  let o = sumbu.map((v) => `<path d="M${L} ${+Y(+v.t).toFixed(1)}H${W}" stroke="currentColor" stroke-opacity="${v.t === "0" ? ".7" : ".2"}"/>` + tx(L - 6, Y(+v.t) + 5.5, "end", v.t)).join("");
  kat.forEach((k, i) => { const m = L + lb * (i + 0.5), b = bar.filter((r) => Math.abs(r.x + r.w / 2 - k.x) < 26).sort((a, c) => a.x - c.x), w = b.length > 1 ? lb * 0.38 : lb * 0.62;
    b.forEach((r, j) => { const v = Math.round((r.h / (y0 - y1)) * maks * 10) / 10, x = m - (w * b.length) / 2 + j * w; o += `<rect x="${+x.toFixed(1)}" y="${+Y(v).toFixed(1)}" width="${+w.toFixed(1)}" height="${+(D - Y(v)).toFixed(1)}" fill="${r.f}"/>`; const n = nilai.find((q) => Math.abs(q.x - (r.x + r.w / 2)) < 3); if (n) o += tx(m, Y(v) - 6, "middle", n.t, ' font-weight="700"'); });
    const p = dua ? k.t.split(" ") : [k.t]; p.forEach((q, j) => { o += tx(m, D + 21 + j * 18, "middle", q); }); });
  if (satuan) o += tx(L - 6, 14, "end", "cm");
  if (leg.length) { const l = t.filter((x) => x.y < y1 - 4 && !/^\d+$/.test(x.t)).sort((a, b) => a.x - b.x); leg.sort((a, b) => a.x - b.x).forEach((r, i) => { const x = L + 30 + i * 120; o += `<rect x="${x}" y="6" width="18" height="18" rx="4" fill="${r.f}"/>` + tx(x + 26, 20.5, "start", l[i].t); }); }
  return `<svg class="dg" viewBox="0 0 ${W} ${D + (dua ? 46 : 28)}" role="img" aria-label="${label(s)}">${o}</svg>`;
}
const KHUSUS = {
  "matematika-3-07": () => tbl([["Menu", "Harga"], ["Es teh", "Rp4.000 / gelas"], ["Bakso", "Rp12.500 / mangkuk"], ["Kue cubit", "Rp7.500 / porsi"], ["Jagung bakar", "Rp6.000 / buah"]], "Daftar Harga Stan Kelas 6", '<p class="infoq">Pukul 15.00 ke atas: bakso diskon 20%</p>'),
  "bahasa-indonesia-2-18": () => '<div class="edaran"><p class="kop">Pengumuman · SD Negeri Cempaka 3<b>PEKAN LITERASI &amp; BAZAR BUKU</b></p><p><i>"Satu buku, seribu jendela dunia"</i></p><p><b>Hari/tanggal:</b> Senin–Rabu, 18–20 Januari 2027<br><b>Waktu:</b> pukul 07.30–11.00<br><b>Tempat:</b> aula dan halaman sekolah</p><p><b>Kegiatan:</b></p><ul><li>Lomba membaca puisi (khusus kelas 4–6)</li><li>Bazar buku murah mulai Rp5.000</li><li>Tukar buku: bawa 1 buku layak baca, tukar dengan 1 buku lain</li></ul><p><b>Pendaftaran lomba</b> paling lambat Jumat, 15 Januari 2027, kepada Bu Ratna (wali kelas 6A).</p><p class="ttd">Panitia Pekan Literasi</p></div>',
  "bahasa-indonesia-3-16": () => '<ol class="garisw"><li><b>1948</b><span>Lahir di Watugede</span></li><li><b>1979</b><span>Mulai membuat pompa bambu</span></li><li><b>1985</b><span>Mengairi 10 hektare sawah</span></li><li><b>1990</b><span>Menerima penghargaan</span></li></ol>',
};
// Letak huruf yang dulu menumpuk garis atau keluar kotak.
const G = (...p) => (s) => p.reduce((t, [a, b]) => { if (!t.includes(a)) throw Error("tidak ketemu: " + a); return t.replace(a, b); }, s);
const PERBAIKI = {
  "matematika-1-14": (s) => s.replace(/<text x="123(\.\d+)?" y="80[.\d]*"/, '<text x="102" y="92"').replace(/<text x="294" y="179"/, '<text x="296" y="166"').replace(/<text x="66" y="179"/, '<text x="70" y="166"').replace(/<text x="340" y="169"/, '<text x="340" y="164"').replace(/ font-size="11">/g, ">"),
  "matematika-1-15": G(['<text x="84" y="95" text-anchor="end"', '<text x="98" y="95" text-anchor="start"']),
  "matematika-1-18": G(['x2="100" y2="36" stroke="#F59E0B"', 'x2="100" y2="50" stroke="#F59E0B"']),
  "matematika-2-12": G(['<text x="270" y="40" text-anchor="start" font-size="11" fill="currentColor">1 petak</text>', ""], ['<text x="270" y="54" text-anchor="start" font-size="11" fill="currentColor">= 1 cm', '<text x="125" y="182" text-anchor="middle" font-size="11" fill="currentColor">1 petak = 1 cm']),
  "matematika-3-18": G(['<text x="205" y="150" text-anchor="start" font-size="11" fill="currentColor">air 18 cm', '<text x="180" y="148" text-anchor="end" font-size="11" fill="currentColor">air 18 cm'], ['x1="200" y1="108" x2="200"', 'x1="190" y1="108" x2="190"']),
  "bahasa-indonesia-2-06": G(['<text x="200" y="90"', '<text x="214" y="80"'], ['<text x="84" y="40"', '<text x="84" y="52"']),
  "bahasa-indonesia-3-27": G(['<text x="160" y="48" text-anchor="middle" font-size="11" fill="currentColor">pohon trembesi', '<text x="160" y="78" text-anchor="middle" font-size="11" fill="currentColor">pohon trembesi'], ['<text x="75" y="124" text-anchor="middle" font-size="11" fill="#111827">Taman bermain', '<text x="73" y="116" text-anchor="middle" font-size="11" fill="#111827">Taman</text><text x="73" y="133" text-anchor="middle" font-size="11" fill="#111827">bermain'], ['<rect x="30" y="98" width="90"', '<rect x="30" y="98" width="86"'], ['<rect x="200" y="172" width="88"', '<rect x="178" y="172" width="116"'], ['<text x="244" y="196"', '<text x="236" y="196"'], ["Gerbang · Jl. Melati", "Gerbang, Jl. Melati"]),
};
function poster(s) {
  const k = s.split(/<rect x="[\d.]+" y="[\d.]+" width="104" height="102"[^>]*>/).slice(1), T = ["Basahi tangan dengan air", "Tuang sabun ke telapak", "Gosok kedua telapak tangan", "Gosok sela-sela jari dan kuku", "Bilas dengan air mengalir", "Keringkan dengan lap bersih"];
  return `<div class="edaran"><p class="kop"><b>AYO CUCI TANGAN PAKAI SABUN!</b></p><ol class="kartu6">${T.map((t, i) => { const g = k[i].replace(/<rect x="8" y="258"[\s\S]*$/, "").replace(/<text[^>]*>[^<]*<\/text>/g, "").replace(/<circle[^>]*r="10"[^>]*>/, "").replace("</svg>", ""), x = 8 + (i % 3) * 112, y = 34 + Math.floor(i / 3) * 110; return `<li><svg viewBox="${x + 20} ${y + 16} 64 60" aria-hidden="true">${g}</svg><span>${t}</span></li>`; }).join("")}</ol><p class="infoq">Gosok tangan minimal 20 detik!</p></div>`;
}
const jenis = (s, id) => { const v = attr(s.match(/<svg[^>]*>/)[0], "viewBox"), al = label(s);
  if (id === "bahasa-indonesia-1-17") return "poster"; if (KHUSUS[id]) return "khusus"; if (/^Piktogram/.test(al)) return "pikto";
  if (["bahasa-indonesia-1-05", "bahasa-indonesia-3-11"].includes(id) || v === "0 0 340 276") return "alur";
  if (["matematika-1-29", "matematika-2-29", "matematika-3-20", "bahasa-indonesia-1-28"].includes(id) || /^0 0 340 (122|152|182)$/.test(v)) return "tabel";
  if (["matematika-3-26", "bahasa-indonesia-2-15"].includes(id) || v === "0 0 340 210") return "batang"; return "bangun"; };
if (require.main === module) (async () => {
  const a = JSON.parse(fs.readFileSync(process.argv[2])), b = await chromium.launch(), p = await b.newPage(), hit = {}, out = [];
  for (const [s, v] of a) { const id = v[0][0], j = jenis(s, id); hit[j] = (hit[j] ?? 0) + 1; let h;
    if (j === "khusus") h = KHUSUS[id](); else if (j === "poster") h = poster(s); else if (j === "pikto") h = pikto(s); else if (j === "tabel") h = tabel(s); else if (j === "batang") h = batang(s);
    else if (j === "alur") { h = alur(baris(texts(s)).map((l) => (l.length > 1 ? l[1].t : l[0].t.replace(/^\d\. /, "")))); }
    else { await p.setContent(`<style>body{margin:0;font-family:Arial}svg{width:1000px;overflow:visible}</style>${(PERBAIKI[id] ?? ((x) => x))(s)}`);
      h = await p.evaluate(({ id, SK }) => { const g = document.querySelector("svg"), R = g.getBoundingClientRect(), V = g.getAttribute("viewBox").split(" ").map(Number), Z = R.width / V[2], T = [...g.querySelectorAll("text")], kotak = (e) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of e) { if (q.closest("defs")) continue; const m = q.getBoundingClientRect(), c = { x: (m.x - R.x) / Z + V[0], y: (m.y - R.y) / Z + V[1], width: m.width / Z, height: m.height / Z }; const w = parseFloat(q.getAttribute("stroke-width") || 1) / 2; x0 = Math.min(x0, c.x - w); y0 = Math.min(y0, c.y - w); x1 = Math.max(x1, c.x + c.width + w); y1 = Math.max(y1, c.y + c.height + w); } return [x0, y0, x1, y1]; };
        const bentuk = [...g.querySelectorAll("rect,circle,line,path,polygon,ellipse,polyline")], K = kotak(bentuk);
        // Huruf minimal setara 15 piksel saat gambar tampil selebar 290 piksel (gambar tidak dibesarkan lebih dari 320).
        const awal = T.map((t) => [parseFloat(t.getAttribute("font-size") || t.closest("[font-size]").getAttribute("font-size")), +t.getAttribute("y")]);
        for (let k = 0; k < 4; k++) { const A = kotak([...bentuk, ...T]), W = A[2] - A[0] + 8, f = Math.min(24, (SK[id] ?? 15) * W / 290); T.forEach((t, i) => { const [f0, y] = awal[i], n = Math.max(f0, f), d = n - f0; t.setAttribute("font-size", n.toFixed(1)); const bw = y > K[3] - 1, at = y < K[1] + 3; t.setAttribute("y", (y + (at ? 0 : bw ? 0.75 * d : 0.35 * d)).toFixed(1)); }); }
        const A = kotak([...bentuk, ...T]); g.setAttribute("viewBox", [A[0] - 4, A[1] - 4, A[2] - A[0] + 8, A[3] - A[1] + 8].map((v) => +v.toFixed(1)).join(" ")); g.querySelectorAll("g[font-size]").forEach((e) => e.removeAttribute("font-size")); g.setAttribute("class", "bg"); return g.outerHTML; }, { id, SK: {} });
      h = h.replace(/><\/(rect|circle|line|path|polygon|ellipse|polyline)>/g, "/>"); }
    out.push([h, v, s]); }
  console.log(hit); fs.writeFileSync(process.argv[3], JSON.stringify(out)); await b.close();
})();

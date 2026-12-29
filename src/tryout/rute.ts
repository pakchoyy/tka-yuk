// Rute dan layar tryout. Tamu memakai cookie perangkat; wali yang masuk menyimpan hasil per anak di database. Tanpa JavaScript pun jalan; skrip hanya menghitung mundur.
import type { Context, Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import type { Env } from "../env";
import { bacaSesi, csrfDari } from "../auth/sesi";
import { bolehBaca } from "../akun/repo";
import { appPage, icon } from "../app/layout";
import { esc } from "../util";
import { atur, bolehPaket, rupiah, sampai } from "../bayar/inti";
import { ambilTamu, kirimTamu, mulaiTamu, riwayatTamu, simpanTamu } from "./tamu";
import { materiUntuk } from "../materi/isi";
import { KOPI, tautMateri } from "../materi/rute";
import { DURASI, KELONGGARAN, PAKET, ambil, bacaJawab, benar, butirUntuk, pembaca, kirim, mulai, namaPaket, nilai, riwayat, simpanJawab, terisi, type Butir, type Jawab, type Percobaan } from "./inti";

type C = Context<{ Bindings: Env }>;
export const WAKTU_JS = 'const e=document.getElementById("sisa");if(e){const t=Date.now()+Number(e.dataset.ms);const f=()=>{const s=Math.max(0,Math.round((t-Date.now())/1000));e.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");if(!s){clearInterval(i);const k=document.getElementById("habis");if(k)k.hidden=false}};const i=setInterval(f,1000);f()}';

const CSS = `<style>.soal svg{max-width:100%;height:auto}.soal figure{margin:12px 0}.soal table{border-collapse:collapse;max-width:100%}.soal td,.soal th{border:1px solid var(--rule);padding:4px 8px}.soal{overflow-wrap:anywhere}.waktu{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;gap:12px;align-items:center}.waktu b{font-size:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.soal details{padding-bottom:1px}.soal details .nomor{padding:0 14px 14px}main .soal .nomor .btn{width:48px;min-height:48px;padding:0}.nomor{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}main .nomor{padding:0}.nomor a{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--surface);box-shadow:var(--sh);text-decoration:none;font-weight:800}.nomor a.isi{background:var(--pri);color:var(--pri-ink)}.ujian main{max-width:760px;padding:0 0 calc(96px + env(safe-area-inset-bottom))}#uj{margin:0}.dsoal{margin:0;padding:0;border:0;background:none;box-shadow:none}.ubar .lp{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.16);color:#fff;cursor:pointer}.ubar .lp[hidden]{display:none}#ajak{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:24px;background:rgba(8,20,18,.55)}#ajak[hidden]{display:none}#ajak>div{width:min(100%,360px);padding:22px;border-radius:22px;background:var(--surface);color:var(--fg);text-align:center}#ajak h2{font-size:21px;margin:0 0 6px}#ajak p{margin:0 0 16px;color:var(--mut)}#ajak .btn{width:100%;margin-top:8px}.ubar{position:sticky;top:0;z-index:40;box-sizing:border-box;height:calc(64px + env(safe-area-inset-top));display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 14px 8px;background:#0B5D57;color:#fff}.ubar .unama{flex:1;min-width:0;line-height:1.25}.ubar .unama b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ubar .unama span{font-size:14px;opacity:.9}.uwaktu{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:12px;background:#FFC94D;color:#2B2100;font-weight:800;font-variant-numeric:tabular-nums}.uwaktu b{font-size:18px}.dsoal>summary{list-style:none;display:flex;align-items:center;gap:6px;height:44px;padding:0 12px;border-radius:12px;background:#fff;color:#0B5D57;font-weight:800;font-size:15px;cursor:pointer;white-space:nowrap}.dsoal>summary::marker{content:""}.dsoal>summary::-webkit-details-marker{display:none}.dsoal>summary::after{display:none}.dsoal[open]>summary{background:#FFC94D;color:#2B2100}.dsoal .panel{position:fixed;left:0;right:0;top:calc(64px + env(safe-area-inset-top));bottom:0;z-index:39;overflow:auto;padding:18px 16px calc(24px + env(safe-area-inset-bottom));background:var(--bg);color:var(--fg)}.dsoal .panel h2{font-size:20px;margin:0 0 4px}.leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin:8px 0 14px;padding:0;list-style:none;font-size:14px}.leg i{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:6px;vertical-align:-2px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--rule)}.leg .d i,.kotak .isi{background:#0F766E;color:#fff;box-shadow:none}.leg .r i,.kotak .ragu{background:#FFC94D;color:#2B2100;box-shadow:none}.kotak{display:grid;grid-template-columns:repeat(auto-fill,minmax(48px,1fr));gap:8px;margin:0 0 18px;padding:0;list-style:none}.kotak button{width:100%;height:48px;border:0;border-radius:12px;background:var(--surface);color:var(--fg);box-shadow:inset 0 0 0 2px var(--rule);font:inherit;font-weight:800;cursor:pointer;touch-action:manipulation}.kotak .kini{outline:3px solid #0B5D57;outline-offset:2px}.ufont{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;font-size:14px;color:var(--mut)}.ufont div{display:flex;gap:6px}.ufont button{min-width:44px;height:36px;border:0;border-radius:10px;background:var(--surface);color:var(--fg);box-shadow:inset 0 0 0 2px var(--rule);font-weight:800;cursor:pointer}.ufont button[aria-pressed=true]{background:#0B5D57;color:#fff;box-shadow:none}.ufont button:nth-child(1){font-size:13px}.ufont button:nth-child(2){font-size:16px}.ufont button:nth-child(3){font-size:20px}.ukart{margin:0 12px;padding:18px 16px;border-radius:20px;background:var(--surface)}.ukart .no{display:inline-grid;place-items:center;min-width:40px;height:40px;padding:0 8px;margin-bottom:12px;border-radius:12px;background:#0B5D57;color:#fff;font-weight:800;font-size:18px}.f1 .ukart{font-size:19px}.f2 .ukart{font-size:22px}.f1 .ukart .opt,.f2 .ukart .opt{font-size:inherit}.ubawah{position:fixed;left:0;right:0;bottom:0;z-index:40;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--surface);box-shadow:0 -2px 12px rgba(8,20,18,.12)}.ub{display:flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;min-height:52px;padding:0 10px;border:0;border-radius:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.ub:active{opacity:.7}.ub.prev{background:var(--surface);color:#0B5D57;box-shadow:inset 0 0 0 2px #0B5D57}.ub.next{background:#0F766E;color:#fff}.ub.fin{background:#C2410C;color:#fff}.ub.ragu{background:#FFC94D;color:#2B2100}.ub.ragu:has(input:checked){background:#E8A317;box-shadow:inset 0 0 0 3px #2B2100}.ub.ragu input{width:20px;height:20px;margin:0 4px 0 0;accent-color:#2B2100}.ub[disabled]{visibility:hidden}.uaksi{display:grid;gap:10px}.uaksi .btn{width:100%}@media(max-width:370px){.dsoal>summary svg{display:none}.dsoal>summary{padding:0 10px;font-size:14px}.ubar{gap:8px;padding-left:12px;padding-right:12px}.ubar .unama span{white-space:nowrap}.ub{font-size:14px;padding:0 6px}.ub svg{display:none}.ub.ragu input{margin-right:2px}}@media(min-width:900px){.ujian main{max-width:820px}.ukart{margin:0}.ubawah{left:50%;width:820px;transform:translateX(-50%);border-radius:18px 18px 0 0}}</style>`;
const layar = (title: string, body: string, nav = true, ujian = false) => appPage({ title, active: "tryout", nav, ujian, body: CSS + body });
// Ragu-ragu dan ukuran tulisan hanya tanda di perangkat ini (localStorage); jawaban tetap disimpan server.
export const UJIAN_JS = `(()=>{const d=document,B=d.body;let akhir=0;
const jam=()=>{const e=d.getElementById("sisa");if(!e)return;if(!akhir)akhir=Date.now()+Number(e.dataset.ms);const t=Math.max(0,Math.round((akhir-Date.now())/1000));e.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");if(!t){const k=d.getElementById("habis");if(k)k.hidden=false}};setInterval(jam,1000);
const fs=()=>d.fullscreenElement||d.webkitFullscreenElement,bisaFs=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled),masukFs=()=>{const h=d.documentElement;(h.requestFullscreen||h.webkitRequestFullscreen).call(h).catch&&(h.requestFullscreen||h.webkitRequestFullscreen).call(h).catch(()=>{})};
const ukuran=()=>{let n=0;try{n=Number(localStorage.getItem("ukuran")||0)}catch(e){}B.classList.toggle("f1",n===1);B.classList.toggle("f2",n===2);d.querySelectorAll(".ufont button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.f)===n)))};
function pasang(){const f=d.getElementById("uj");if(!f)return;const id=f.dataset.id,no=f.dataset.no,k="ragu:"+id;let r=[];try{r=JSON.parse(localStorage.getItem(k)||"[]")}catch(e){}
const c=d.getElementById("ragu"),tandai=()=>d.querySelectorAll(".kotak button").forEach(b=>b.classList.toggle("ragu",r.includes(b.value)));
if(c){c.checked=r.includes(no);c.addEventListener("change",()=>{r=r.filter(x=>x!==no);if(c.checked)r.push(no);try{localStorage.setItem(k,JSON.stringify(r))}catch(e){}tandai()})}tandai();
d.querySelectorAll(".ufont button").forEach(b=>b.addEventListener("click",()=>{try{localStorage.setItem("ukuran",b.dataset.f)}catch(e){}ukuran()}));ukuran();const uf=d.querySelector(".ufont");if(uf)uf.hidden=false;
const lp=d.querySelector(".uaksi .lp");if(lp&&bisaFs){lp.hidden=!!fs();lp.addEventListener("click",()=>{d.querySelector(".dsoal").open=false;masukFs()})}
const aj=d.getElementById("ajak");let nanti=false;try{nanti=sessionStorage.getItem("lp-nanti")==="1"}catch(e){}
if(aj&&bisaFs&&!fs()&&!nanti){aj.hidden=false;aj.querySelector("[data-lp]").onclick=()=>{aj.hidden=true;masukFs()};aj.querySelector("[data-nanti]").onclick=()=>{aj.hidden=true;try{sessionStorage.setItem("lp-nanti","1")}catch(e){}}}
f.addEventListener("submit",async(e)=>{const s=e.submitter;if(!s||!window.fetch||!window.DOMParser)return;const ke=s.value;if(ke==="keluar")return;e.preventDefault();
const data=new FormData(f);data.set("ke",ke);f.querySelectorAll("button").forEach(b=>b.disabled=true);
try{const res=await fetch(f.action,{method:"POST",body:data,credentials:"same-origin"});const h=await res.text(),baru=new DOMParser().parseFromString(h,"text/html");
if(!res.ok||!baru.getElementById("uj")){location.href=res.url||f.action;return}
d.querySelector("main").innerHTML=baru.querySelector("main").innerHTML;d.title=baru.title;history.replaceState(null,"",res.url);scrollTo(0,0);jam();pasang()}catch(err){location.reload()}})}
d.addEventListener("fullscreenchange",()=>{const lp=d.querySelector(".uaksi .lp");if(lp&&bisaFs)lp.hidden=!!fs();const aj=d.getElementById("ajak");if(aj&&fs())aj.hidden=true});
const awal=d.querySelector("[data-ujian]");
if(awal&&window.fetch&&window.DOMParser){const buka=async(url,opt)=>{if(bisaFs&&!fs())masukFs();try{const res=await fetch(url,opt),h=await res.text(),baru=new DOMParser().parseFromString(h,"text/html");if(!res.ok||!baru.getElementById("uj")){location.href=res.url||url;return}B.className=baru.body.className;B.innerHTML=baru.body.innerHTML;d.title=baru.title;history.replaceState(null,"",res.url);scrollTo(0,0);jam();pasang()}catch(e){location.href=url}};
if(awal.tagName==="FORM")awal.addEventListener("submit",e=>{e.preventDefault();const b=awal.querySelector("button");if(b)b.disabled=true;buka(awal.action,{method:"POST",body:new FormData(awal),credentials:"same-origin"})});else awal.addEventListener("click",e=>{e.preventDefault();buka(awal.href,{credentials:"same-origin"})})}
jam();pasang()})();`;
const teks = (s: string) => esc(s).replace(/(\d) (?=\d+\/\d)/g, "$1\u00a0").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const tgl = (t: number) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(t));
const info = (judul: string, isi: string, tautan: string, label: string) => layar("Tryout", `<h1>Tryout</h1><section class="card"><p class="status mut">${icon("info")} ${judul}</p><p>${isi}</p><a class="btn pri block" href="${tautan}">${label}</a></section>`);
const L = "ABCDE";
const nm = (e: string) => e.replace(/^[A-Z]\.\d+\s+/, "");
const ikk = (d: string) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IK_LAMPU = ikk("M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3zM9.5 20h5"), IK_BINTANG = ikk("M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z");
const HCSS = `<style>.ulang{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.ulang li{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:var(--bad-bg);color:var(--fg);font-size:15px;line-height:1.3}.ulang em{font-style:normal;font-weight:800;font-size:13px;padding:2px 8px;border-radius:999px;background:var(--surface)}
.pb summary{display:flex;align-items:center;gap:10px;white-space:nowrap}.pb summary::after{margin-left:0;flex:none}.pb .soal{padding:4px 14px 16px}.pb .soal p{padding:0;color:inherit}.pb .soal>p{margin:0 0 10px;color:var(--fg)}.pb summary i{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-style:normal;font-weight:900;color:#fff;background:var(--ok)}.pb summary i.no{background:var(--bad)}.pb summary small{margin-left:auto;min-width:0;white-space:normal;text-align:right;line-height:1.3;font-size:14px;color:var(--mut);font-weight:700}
.lbl{display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--mut)}.lbl small{text-transform:none;letter-spacing:0;font-weight:600}
.pil{list-style:none;margin:10px 0;padding:0;display:grid;gap:8px}.pil li{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:14px;background:var(--bg)}.pil i{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--surface);font-style:normal;font-weight:800}.pil span{flex:1;min-width:0}.pil em{flex:none;font-style:normal;font-size:12px;font-weight:800;padding:3px 8px;border-radius:999px;background:var(--surface)}.kj{display:block;margin-top:4px;font-size:14px;line-height:1.45}.pil .kun{background:var(--ok-bg);box-shadow:inset 0 0 0 2px var(--ok)}.pil .kun i{background:var(--ok);color:#fff}.pil .sal{background:var(--bad-bg);box-shadow:inset 0 0 0 2px var(--bad)}.pil .sal i{background:var(--bad);color:#fff}
.kotak-b{margin:12px 0;padding:12px 14px;border-radius:16px}.kotak-b p{margin:0}.kotak-b .lbl{margin-bottom:6px}.bahas{background:var(--pri-soft)}.bahas .lbl{color:var(--fg)}.trik{background:#FFF1C7;color:#2B2100;border:2px dashed #E0A72A}.trik .lbl{color:#7A5200}</style>`;
const svg = (d: string) => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IK_MTK = svg("M4 4h16v16H4zM8 8v4M6 10h4M14 10h4M7 15l2 2M9 15l-2 2M14 15h4M14 18h4"), IK_BI = svg("M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"), IK_SURVEI = svg("M8 4h8v3H8zM6 5H5v15h14V5h-1M9 12l2 2 4-4");
const BALIK = `<a class="balik" href="/"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Halaman depan</a>`;
const TCSS = `<style>.balik{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin-bottom:4px;color:var(--pri);font-weight:800;text-decoration:none}.atur{list-style:none;margin:0;padding:8px 14px;display:grid;gap:4px}.atur li{display:flex;align-items:center;gap:12px;padding:8px 0}.atur li+li{border-top:1px solid var(--rule)}.atur svg{flex:none;width:40px;height:40px;padding:8px;border-radius:12px;background:#CDEFE6;color:#0B3B35}.tmapel.mtk .atur svg{background:#FFE7A8;color:#3B2A05}.atur b{display:block;font-size:16px}.atur span{font-size:14px;color:var(--mut)}.mulai{padding:4px 16px 18px}.mulai .btn{min-height:56px;font-size:18px}.ganti{display:flex;justify-content:center;align-items:center;min-height:48px;margin-top:6px;color:var(--pri);font-weight:800}.tmapel{margin:0 0 16px;border-radius:24px;overflow:hidden;background:var(--surface)}.tkep{display:flex;align-items:center;gap:14px;padding:16px 18px;background:#CDEFE6;color:#0B3B35}.tmapel.mtk .tkep{background:#FFE7A8;color:#3B2A05}.tmapel.segera .tkep{background:var(--surface);color:var(--mut)}.tkep svg{flex:none;width:44px;height:44px;padding:8px;border-radius:14px;background:#FFFDF6}.tkep h2{margin:0;font-size:20px;line-height:1.25}.tkep p{margin:0;font-size:14px}.tmapel ul{list-style:none;margin:0;padding:8px}.tbaris{display:flex;align-items:center;gap:12px;min-height:64px;padding:8px 10px;border-radius:16px;text-decoration:none;color:var(--fg)}.tbaris:active{background:var(--bg)}.tbaris i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#0F766E;color:#fff;font-style:normal;font-weight:800}.tmapel.mtk .tbaris i{background:#B45309}.tbaris span{flex:1;min-width:0}.tbaris b{display:block;font-size:17px}.tbaris small{color:var(--mut);font-size:14px}.tbaris em{font-style:normal;font-weight:800;padding:8px 14px;border-radius:12px;background:var(--bg);display:flex;align-items:center;gap:4px}.tbaris em.jalan{background:#FFC94D;color:#2B2100}.tmapel li+li{border-top:1px solid var(--rule)}
.tsub{margin:0 0 18px;color:var(--mut)}.tmapel{margin:0 0 20px;box-shadow:var(--sh)}.tmapel ul.ptiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px}@media(min-width:600px){.tmapel ul.ptiles{grid-template-columns:repeat(5,minmax(0,1fr))}}.ptiles li+li{border-top:0}.ptile{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;height:100%;padding:14px 6px 10px;border-radius:18px;background:var(--bg);color:var(--fg);text-decoration:none;box-shadow:inset 0 0 0 2px var(--rule)}.ptile:active{transform:scale(.97)}.ptile i{display:grid;place-items:center;width:44px;height:44px;margin-bottom:6px;border-radius:50%;background:#0F766E;color:#fff;font-style:normal;font-weight:900;font-size:20px}.tmapel.mtk .ptile i{background:#B45309}.ptile b{font-size:15.5px}.ptile small{font-size:13px;color:var(--mut);line-height:1.35}.ptile em{margin-top:auto;align-self:stretch;margin-top:10px;padding:8px 4px;border-radius:12px;background:#CDEFE6;color:#0B3B35;font-style:normal;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;gap:4px}.tmapel.mtk .ptile em{background:#FFE7A8;color:#3B2A05}.ptile.jalan{box-shadow:inset 0 0 0 2px #E0A72A}.ptile.jalan em{background:#FFC94D;color:#2B2100}</style>`;

// stim dan gambar adalah HTML buatan sendiri dari seed, bukan masukan pengguna.
const soalHtml = (b: Butir) => `${b.stimulus ? `<blockquote class="stim">${b.stimulus}</blockquote>` : ""}${b.gambar ?? ""}<p>${teks(b.pertanyaan)}</p>`;
function isian(b: Butir, j: Jawab | undefined): string {
  const opsi = (tipe: string, nama: string, nilaiOpsi: string, cek: boolean, k: string, isi: string) => `<label class="opt"><input type="${tipe}" name="${nama}" value="${nilaiOpsi}"${cek ? " checked" : ""}><span class="k" aria-hidden="true">${k}</span><span>${isi}</span></label>`;
  if (b.tipe === "PGK_KATEGORI") return b.pilihan.map((p, i) => `<fieldset class="opts"><legend>${teks(p)}</legend>${b.label!.map((l, v) => opsi("radio", `k${i}`, String(v), Array.isArray(j) && j[i] === v, l[0], esc(l))).join("")}</fieldset>`).join("");
  const ganda = b.tipe === "PGK_MCMA";
  return `<fieldset class="opts"><legend>${ganda ? "Pilih semua jawaban yang benar" : "Pilih satu jawaban"}</legend>${b.pilihan.map((p, i) => opsi(ganda ? "checkbox" : "radio", ganda ? `p${i}` : "pilih", String(i), ganda ? Array.isArray(j) && j.includes(i) : j === i, L[i], teks(p))).join("")}</fieldset>`;
}
const teksJawab = (b: Butir, j: Jawab | undefined) => {
  if (!terisi(b, j)) return "Belum dijawab";
  if (b.tipe === "PGK_KATEGORI") return (j as number[]).map((v, i) => `${i + 1}. ${b.label![v]}`).join(", ");
  return ([] as number[]).concat(j as Jawab).map((i) => L[i]).join(", ");
};

// Pernyataan soal kategori beserta kuncinya; jawaban anak ditampilkan bila ada.
const pernyataan = (b: Butir, j?: Jawab, anak = false) => `<ul class="pil">${b.pilihan.map((p, i) => { const k = (b.kunci as number[])[i], v = Array.isArray(j) ? j[i] : -1, ada = v >= 0; return `<li${anak ? ` class="${ada && v === k ? "kun" : "sal"}"` : ""}><i>${i + 1}</i><span>${teks(p)}<small class="kj">${anak ? `Jawabanmu: ${ada ? esc(b.label![v]) : "tidak dijawab"}<br>` : ""}Kunci: <b>${esc(b.label![k])}</b></small></span></li>`; }).join("")}</ul>`;

export function pasangTryout(app: Hono<{ Bindings: Env }>) {
  // Semua rute tryout: wali masuk, anak dipakai dan miliknya.
  async function siapa(c: C) {
    if (!c.env.DB) return { gagal: info("Belum aktif", "Tryout perlu akun, dan akun belum aktif di versi ini.", "/app/peta", "Buka peta petualangan") };
    const token = getCookie(c, "sesi"), user = await bacaSesi(c.env.DB, token, Date.now());
    if (!user || !token) return { db: c.env.DB, anak: "", uid: "", csrf: "tamu", tamu: true };
    const anak = (getCookie(c, "anak") ?? "").split(".")[0];
    if (!(await bolehBaca(c.env.DB, user.id, anak))) return { gagal: info("Pilih profil anak", "Tryout dikerjakan anak, jadi hasilnya disimpan ke profil anak. Buat atau pilih profilnya dulu.", "/app/ortu", "Buka halaman orang tua") };
    return { db: c.env.DB, anak, uid: user.id, csrf: await csrfDari(token), tamu: false };
  }
  type Siap = { db: D1Database; anak: string; uid: string; csrf: string; tamu: boolean };
  const sah = (c: C, csrf: string, f: Record<string, unknown>) => { const o = c.req.header("origin"); return (!o || o === new URL(c.req.url).origin) && f.csrf === csrf; };
  // Percobaan milik anak ini; bila waktunya habis, langsung dinilai.
  async function percobaan(c: C, s: Siap, id: string): Promise<Percobaan | undefined> {
    if (s.tamu) return ambilTamu(c, id);
    const p = await ambil(s.db, id, s.anak);
    if (!p || !PAKET.has(p.paket)) return undefined;
    if (p.selesai === null && Date.now() > p.tenggat + KELONGGARAN) { await kirim(s.db, p, Date.now()); return ambil(s.db, id, s.anak); }
    return p;
  }

  app.get("/app/tryout", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const r = s.tamu ? await riwayatTamu(c) : await riwayat(s.db, s.anak), now = Date.now();
    const jumlah = new Map<string, number>();
    const isi = await pembaca(s.db);
    for (const k of PAKET.keys()) jumlah.set(k, isi(k, now).length);
    const a = await atur(s.db), akses = !a.aktif || (await sampai(s.db, s.uid)) > now;
    const baris = (k: string, urut: number) => {
      const jalan = r.find((p) => p.paket === k && p.selesai === null && p.tenggat > now), kunci = !akses && !a.bebas.includes(k);
      const tuju = jalan ? `/app/tryout/sesi/${jalan.id}/1` : kunci ? "/app/paket" : `/app/tryout/${k}`, label = jalan ? "Lanjutkan" : kunci ? `${icon("kunci")} Buka` : "Mulai";
      const sk = r.find((p) => p.paket === k && p.skor !== null)?.skor, lbl = jalan || kunci || sk == null ? label : "Ulangi";
      return `<li><a class="ptile${jalan ? " jalan" : ""}" href="${tuju}" aria-label="${jalan ? "Lanjutkan" : kunci ? "Buka akses" : "Pilih"} ${esc(namaPaket(k))}"><i>${urut}</i><b>Paket ${urut}</b><small>${jumlah.get(k)} soal</small><small>${sk == null ? `${DURASI / 60000} menit` : `Skor ${sk}`}</small><em>${lbl}</em></a></li>`;
    };
    const mapel = [...new Set([...PAKET.values()].map((x) => x[0].mapel))].sort((x, y) => (x === "Bahasa Indonesia" ? -1 : y === "Bahasa Indonesia" ? 1 : 0));
    const kartu = mapel.map((m) => { const ks = [...PAKET.keys()].filter((k) => PAKET.get(k)![0].mapel === m); return `<section class="tmapel ${m === "Matematika" ? "mtk" : "bi"}"><div class="tkep">${m === "Matematika" ? IK_MTK : IK_BI}<div><h2>${esc(m)}</h2><p>${ks.length} paket</p></div></div><ul class="ptiles">${ks.map((k, i) => baris(k, i + 1)).join("")}</ul></section>`; }).join("");
    const lalu = r.filter((p) => p.selesai !== null || p.tenggat <= now);
    return c.html(layar("Tryout", `${TCSS}${s.tamu ? BALIK : ""}<h1>Tryout</h1><p class="tsub">Satu paket berisi 30 soal dengan waktu 75 menit, seperti ujian. Soal disusun mengacu pada kisi-kisi TKA SD dari Pusmendik.</p>${s.tamu ? `<p class="callout" style="margin:0 0 20px">Bisa langsung dikerjakan tanpa daftar. <a href="/masuk">Masuk</a> kalau ingin hasilnya tersimpan.</p>` : ""}${kartu}<section class="tmapel segera"><div class="tkep">${IK_SURVEI}<div><h2>Survei karakter dan lingkungan belajar</h2><p>Segera hadir</p></div></div></section>${lalu.length ? `<section class="card"><h2>Riwayat</h2><ul class="sw">${lalu.map((p) => `<li><div><b>${esc(namaPaket(p.paket))}</b><br><span class="muted small">${tgl(p.mulai)}${p.skor === null ? "" : ` · skor latihan ${p.skor}`}</span></div><a class="btn" href="/app/tryout/sesi/${p.id}/hasil">Lihat</a></li>`).join("")}</ul></section>` : ""}`, !s.tamu));
  });

  // Guru membaca soal, kunci, dan pembahasan tanpa mengerjakan dan tanpa profil anak.
  async function guru(c: C) { const u = c.env.DB ? await bacaSesi(c.env.DB, getCookie(c, "sesi"), Date.now()) : null; return u ? c.env.DB! : null; }
  app.get("/app/guru/soal", async (c) => {
    if (!(await guru(c))) return c.redirect("/masuk?ke=guru", 302);
    const mapel = [...new Set([...PAKET.values()].map((x) => x[0].mapel))];
    return c.html(layar("Soal untuk guru", `<style>.nomor{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.nomor a{display:grid;place-items:center;min-height:56px;border-radius:16px;background:var(--pri-soft);color:var(--pri);font-size:19px;font-weight:900;text-decoration:none;touch-action:manipulation}.nomor a:active{opacity:.6}</style><h1>Soal</h1><p>Baca soal, kunci, dan pembahasannya di sini. Anda tidak perlu mengerjakan.</p>${mapel.map((m) => { const ks = [...PAKET.keys()].filter((k) => PAKET.get(k)![0].mapel === m); return `<section class="card"><h2>${esc(m)}</h2><p class="muted">${ks.length} paket, pilih nomornya</p><div class="nomor">${ks.map((k, i) => `<a href="/app/guru/soal/${k}" aria-label="${esc(namaPaket(k))}">${i + 1}</a>`).join("")}</div></section>`; }).join("")}<section class="card"><h2>Bahan mengajar</h2><p>Penjelasan bergambar untuk setiap materi.</p><a class="btn block" href="/app/materi">Buka penjelasan bergambar</a></section>`));
  });
  app.get("/app/guru/soal/:paket", async (c) => {
    const db = await guru(c); if (!db) return c.redirect("/masuk?ke=guru", 302);
    const paket = c.req.param("paket"); if (!PAKET.has(paket)) return c.redirect("/app/guru/soal", 302);
    const butir = await butirUntuk(db, paket, Date.now());
    return c.html(layar(namaPaket(paket), `${HCSS}<a class="kbl" href="/app/guru/soal">${icon("kembali")}Semua paket</a><h1>${esc(namaPaket(paket))}</h1><p class="muted">Tekan nomor soal untuk membukanya. Soal ini buatan TKA Yuk, bukan soal resmi TKA.</p><section class="card">${butir.map((b, i) => { const [bahas, trik] = b.pembahasan.split(/\*\*Trik:?\*\*\s*/), kunci = ([] as number[]).concat(b.kunci as number | number[]);
      return `<details class="pb"><summary>Soal ${i + 1}<small>${esc(nm(b.elemen))}</small></summary><div class="soal">${soalHtml(b)}${b.tipe === "PGK_KATEGORI" ? pernyataan(b) : `<ul class="pil">${b.pilihan.map((o, k) => `<li class="${kunci.includes(k) ? "kun" : ""}"><i>${L[k]}</i><span>${teks(o)}</span>${kunci.includes(k) ? "<em>Kunci</em>" : ""}</li>`).join("")}</ul>`}<div class="kotak-b bahas"><p class="lbl">${IK_LAMPU}Pembahasan</p><p>${teks(bahas)}</p></div>${trik ? `<div class="kotak-b trik"><p class="lbl">${IK_BINTANG}Tips</p><p>${teks(trik)}</p></div>` : ""}<a class="btn" href="/app/lapor?butir=${b.id}">Laporkan soal ini</a></div></details>`; }).join("")}</section>`));
  });

  // Halaman sebelum mulai: tujuan tautan dari halaman depan. Waktu baru berjalan setelah tombol ditekan.
  app.get("/app/tryout/:paket", async (c) => {
    const paket = c.req.param("paket"); if (!PAKET.has(paket)) return c.redirect("/app/tryout", 302);
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    if (!(await bolehPaket(s.db, s.uid, paket, Date.now()))) return c.redirect("/app/paket", 302);
    const jalan = (s.tamu ? await riwayatTamu(c) : await riwayat(s.db, s.anak)).find((p) => p.paket === paket && p.selesai === null && p.tenggat > Date.now());
    const n = (await butirUntuk(s.db, paket, Date.now())).length;
    const mtk = PAKET.get(paket)![0].mapel === "Matematika";
    const ub = (ik: string, judul: string, isi: string) => `<li>${svg(ik)}<div><b>${judul}</b><span>${isi}</span></div></li>`;
    return c.html(layar(namaPaket(paket), `${TCSS}${s.tamu ? BALIK : ""}<section class="tmapel ${mtk ? "mtk" : "bi"}"><div class="tkep">${mtk ? IK_MTK : IK_BI}<div><h1 style="margin:0;font-size:24px">Tryout ${esc(namaPaket(paket))}</h1><p>${n} soal · ${DURASI / 60000} menit</p></div></div>
<ul class="atur">${ub("M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5", "Layar penuh", "Seperti ujian, supaya fokus.")}${ub("M5 13l4 4L19 7", "Tersimpan otomatis", "Setiap kali pindah soal.")}${ub("M12 8v5M12 16h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "Tandai ragu-ragu", "Untuk soal yang ingin dicek lagi.")}${ub("M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "Waktu tetap berjalan", "Walau halaman ditutup.")}</ul>
<div class="mulai">${s.tamu ? `<p class="small muted">Tanpa daftar, hasil hanya ada di perangkat ini.</p>` : ""}${jalan ? `<a class="btn pri block" data-ujian href="/app/tryout/sesi/${jalan.id}/1">Lanjutkan</a>` : `<form method="post" action="/app/tryout/${paket}/mulai" data-ujian><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn pri block" type="submit">Mulai sekarang</button></form>`}<a class="btn block" style="margin-top:12px" href="/app/tryout">Pilih paket lain</a></div></section><script src="/js/waktu.js?v=4" defer></script>`, !s.tamu));
  });
  app.post("/app/tryout/:paket/mulai", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    const paket = c.req.param("paket");
    if (!sah(c, s.csrf, await c.req.parseBody()) || !PAKET.has(paket)) return c.text("Ditolak", 403);
    if (!(await bolehPaket(s.db, s.uid, paket, Date.now()))) return c.redirect("/app/paket", 302);
    if (s.tamu) return c.redirect(`/app/tryout/sesi/${await mulaiTamu(c, paket)}/1`, 302);
    // Percobaan lama yang waktunya habis dinilai dulu supaya bisa mulai baru.
    for (const p of await riwayat(s.db, s.anak)) if (p.selesai === null && p.paket === paket) await percobaan(c, s, p.id);
    return c.redirect(`/app/tryout/sesi/${await mulai(s.db, s.anak, paket, Date.now())}/1`, 302);
  });

  // Penjelasan Pro. Anak dan tamu diarahkan ke pendamping; tidak ada pembayaran di halaman ini.
  app.get("/app/paket", async (c) => {
    const db = c.env.DB, a = db ? await atur(db) : null, user = db ? await bacaSesi(db, getCookie(c, "sesi"), Date.now()) : null;
    const tampil = (isi: string) => c.html(layar("Akses Pro", `<h1>Akses Pro</h1><section class="card">${isi}</section><a class="btn block" href="/app/tryout">Ke daftar tryout</a>`));
    if (!db || !a?.aktif) return tampil(`<p class="status mut">${icon("info")} Belum dijual</p><p>Pro adalah akses berbayar. Saat ini belum dijual, jadi semua misi yang sudah terbuka dan semua paket tryout bisa dipakai tanpa membayar.</p>`);
    const isi = `<p>Pro membuka semua paket tryout selama ${a.hari} hari: <b>${rupiah(a.harga)}</b>.</p>`;
    if (!user) return tampil(`${isi}<h2>Minta bantuan orang tua atau guru</h2><p>Akses Pro diurus orang tua atau guru lewat akunnya. Anak tidak perlu membayar apa pun di sini.</p><a class="btn pri block" href="/masuk?ke=paket">Masuk sebagai orang tua atau guru</a>`);
    const s2 = await sampai(db, user.id);
    return tampil(s2 > Date.now() ? `<p class="status ok">${icon("cek")} Aktif sampai ${tgl(s2)}</p>` : `${isi}<p class="callout">Bagian ini untuk orang tua atau guru.</p><h2>Cara bayar</h2><p>${teks(a.cara)}</p><p class="small muted">Setelah membayar, akses diaktifkan oleh admin, tidak otomatis.</p>`);
  });

  app.get("/app/tryout/sesi/:id/hasil", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai === null) return c.redirect(`/app/tryout/sesi/${p.id}/selesai`, 302);
    const butir = await butirUntuk(s.db, p.paket, p.mulai), j = JSON.parse(p.jawaban) as Record<string, Jawab>, h = nilai(butir, j);
    const ulang = h.elemen.filter((e) => e.benar / e.total < 0.6);
    return c.html(layar("Hasil tryout", `<h1>Hasil ${esc(namaPaket(p.paket))}</h1>
<section class="card"><h2>Skor latihan</h2><div class="skor"><b>${p.skor}</b><span>dari 100</span></div><p class="small muted">${p.benar} dari ${butir.length} soal benar. Ini skor latihan, bukan skor TKA resmi.</p></section>
${HCSS}<section class="card"><h2>Nilai per materi</h2><ul class="sw">${h.elemen.map((e) => `<li><div>${esc(nm(e.elemen))}</div><b>${e.benar} dari ${e.total}</b></li>`).join("")}</ul></section>
<section class="card"><h2>${ulang.length ? "Perlu dipelajari lagi" : "Sudah bagus"}</h2>${ulang.length ? `<p class="small muted">${ulang.length} materi bernilai di bawah 60%. Mulai dari yang paling atas.</p><ul class="ulang">${[...ulang].sort((x, y) => x.benar / x.total - y.benar / y.total).map((e) => `<li><span>${esc(nm(e.elemen))}</span><em>${e.benar}/${e.total}</em></li>`).join("")}</ul>` : `<p>Semua materi bernilai 60% ke atas.</p>`}</section>
<section class="card"><h2>Pembahasan</h2><p class="small muted">Tekan nomor soal untuk membuka pembahasannya.</p>${butir.map((b, i) => { const jw = j[`n${b.nomor}`], ok = benar(b, jw), [bahas, trik] = b.pembahasan.split(/\*\*Trik:?\*\*\s*/); const kunci = ([] as number[]).concat(b.kunci as number | number[]), pilih = terisi(b, jw) && b.tipe !== "PGK_KATEGORI" ? ([] as number[]).concat(jw as number | number[]) : [];
  return `<details class="pb"><summary><i class="${ok ? "ok" : "no"}" aria-hidden="true">${ok ? "✓" : "✕"}</i>Soal ${i + 1}<span class="sr">: </span><small>${ok ? "Benar" : terisi(b, jw) ? "Belum tepat" : "Tidak dijawab"}</small></summary><div class="soal"><p class="lbl">Soal</p>${soalHtml(b)}${b.tipe === "PGK_KATEGORI" ? pernyataan(b, jw, true) : `<ul class="pil">${b.pilihan.map((o, k) => `<li class="${kunci.includes(k) ? "kun" : pilih.includes(k) ? "sal" : ""}"><i>${L[k]}</i><span>${teks(o)}</span>${kunci.includes(k) ? "<em>Kunci</em>" : pilih.includes(k) ? "<em>Jawabanmu</em>" : ""}</li>`).join("")}</ul>${terisi(b, jw) ? "" : `<p class="small muted">Soal ini tidak dijawab.</p>`}`}
<div class="kotak-b bahas"><p class="lbl">${IK_LAMPU}Pembahasan</p><p>${teks(bahas)}</p></div>${trik ? `<div class="kotak-b trik"><p class="lbl">${IK_BINTANG}Tips <small>(bukan soal)</small></p><p>${teks(trik)}</p></div>` : ""}${tautMateri(materiUntuk(b))}${s.tamu ? "" : `<a class="btn" href="/app/lapor?butir=${b.id}">Laporkan soal ini</a>`}</div></details>`; }).join("")}</section>
${s.tamu ? `<section class="card soft"><h2>Simpan hasil berikutnya</h2><p>Hasil ini hanya ada di perangkat ini. Dengan akun orang tua, hasil berikutnya tersimpan, bisa dicetak, dan dapat sertifikat.</p><a class="btn block" href="/masuk">Masuk</a></section>` : `<div class="row"><a class="btn" href="/app/sertifikat/${p.id}">Sertifikat</a><a class="btn" href="/app/cetak/${p.id}">Cetak PDF</a></div>`}<a class="btn pri block" href="/app/tryout">Kembali ke daftar tryout</a><p class="small muted" style="text-align:center">TKA Yuk gratis. Kalau terbantu, boleh <a href="/traktir">traktir kopi</a> seikhlasnya.</p>${KOPI}`, !s.tamu));
  });

  app.get("/app/tryout/sesi/:id/selesai", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai !== null) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const j = JSON.parse(p.jawaban) as Record<string, Jawab>, butir = await butirUntuk(s.db, p.paket, p.mulai);
    const kosong = butir.filter((b) => !terisi(b, j[`n${b.nomor}`])).length;
    return c.html(layar("Kirim tryout", `<h1>Kirim jawaban?</h1><section class="card"><p>${kosong ? `Masih ada <b>${kosong} soal</b> belum lengkap.` : "Semua soal sudah diisi."} Setelah dikirim, jawaban tidak bisa diubah.</p><form method="post" action="/app/tryout/sesi/${p.id}/kirim"><input type="hidden" name="csrf" value="${s.csrf}"><button class="btn pri block" type="submit">Ya, kirim</button></form><a class="btn block" href="/app/tryout/sesi/${p.id}/1">Periksa lagi</a></section>`, !s.tamu));
  });
  app.post("/app/tryout/sesi/:id/kirim", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    if (!sah(c, s.csrf, await c.req.parseBody())) return c.text("Ditolak", 403);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai === null) { if (s.tamu) kirimTamu(c, p); else await kirim(s.db, p, Date.now()); }
    return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
  });

  app.get("/app/tryout/sesi/:id/:n", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.html(s.gagal!);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    if (p.selesai !== null) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const butir = await butirUntuk(s.db, p.paket, p.mulai), i = butir.findIndex((x) => String(x.nomor) === c.req.param("n")), b = butir[i];
    if (!b) return butir[0] ? c.redirect(`/app/tryout/sesi/${p.id}/${butir[0].nomor}`, 302) : c.redirect("/app/tryout", 302);
    const j = JSON.parse(p.jawaban) as Record<string, Jawab>, sisa = Math.max(0, p.tenggat - Date.now());
    const isiK = (x: Butir) => terisi(x, j[`n${x.nomor}`]), akhir = i === butir.length - 1;
    const kiri = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`, kanan = kiri.replace("M15 5l-7 7 7 7", "M9 5l7 7-7 7");
    return c.html(layar(`Soal ${i + 1}`, `<form method="post" action="/app/tryout/sesi/${p.id}/${b.nomor}" id="uj" data-id="${p.id}" data-no="${b.nomor}"><input type="hidden" name="csrf" value="${s.csrf}">
<div class="ubar"><div class="unama"><b>${esc(namaPaket(p.paket))}</b><span>Soal ${i + 1} dari ${butir.length}</span></div><div class="uwaktu"><span class="sr">Sisa waktu</span><b id="sisa" data-ms="${sisa}">${Math.ceil(sisa / 60000)} menit</b></div>
<details class="dsoal"><summary><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg><span>Nomor soal</span></summary><div class="panel"><h2>Nomor soal</h2><p class="small muted">${butir.filter(isiK).length} dari ${butir.length} sudah dijawab. Tekan nomor untuk pindah; jawaban ikut tersimpan.</p><ul class="leg"><li class="d"><i></i>Sudah dijawab</li><li class="r"><i></i>Ragu-ragu</li><li><i></i>Belum</li></ul>
<ul class="kotak">${butir.map((x, urut) => `<li><button class="${isiK(x) ? "isi" : ""}${x.nomor === b.nomor ? " kini" : ""}" type="submit" name="ke" value="${x.nomor}" aria-label="Soal ${urut + 1}${isiK(x) ? ", sudah dijawab" : ""}">${urut + 1}</button></li>`).join("")}</ul>
<div class="uaksi"><button class="btn lp" type="button" hidden>Layar penuh</button><button class="btn pri" type="submit" name="ke" value="selesai">Selesai dan kirim</button><button class="btn" type="submit" name="ke" value="keluar">Simpan dan keluar</button>${s.tamu ? "" : `<a class="btn" href="/app/lapor?butir=${b.id}">Laporkan soal ini</a>`}</div></div></details></div>
<div class="ufont" hidden><span>Ukuran tulisan</span><div><button type="button" data-f="0" aria-label="Tulisan kecil">A</button><button type="button" data-f="1" aria-label="Tulisan sedang">A</button><button type="button" data-f="2" aria-label="Tulisan besar">A</button></div></div>
<p class="callout" id="habis" role="alert" hidden style="margin:0 12px 12px">Waktu habis. <a href="/app/tryout/sesi/${p.id}/hasil">Lihat hasil</a></p>
<div class="ukart soal"><span class="no">${i + 1}</span>${soalHtml(b)}${isian(b, j[`n${b.nomor}`])}</div>
<div class="ubawah"><button class="ub prev" type="submit" name="ke" value="${i > 0 ? butir[i - 1].nomor : ""}"${i > 0 ? "" : " disabled"} aria-label="Soal sebelumnya">${kiri}<span>Kembali</span></button><label class="ub ragu"><input type="checkbox" id="ragu">Ragu-ragu</label>${akhir ? `<button class="ub fin" type="submit" name="ke" value="selesai">Selesai</button>` : `<button class="ub next" type="submit" name="ke" value="${butir[i + 1].nomor}"><span>Lanjut</span>${kanan}</button>`}</div></form>
<div id="ajak" hidden><div><h2>Kerjakan dengan layar penuh?</h2><p>Bilah browser disembunyikan supaya lebih fokus, seperti ujian.</p><button class="btn pri" type="button" data-lp>Ya, layar penuh</button><button class="btn" type="button" data-nanti>Nanti saja</button></div></div><script src="/js/waktu.js?v=4" defer></script>`, false, true));
  });
  app.post("/app/tryout/sesi/:id/:n", async (c) => {
    const s = await siapa(c); if ("gagal" in s) return c.text("Ditolak", 403);
    const f = await c.req.parseBody(); if (!sah(c, s.csrf, f)) return c.text("Ditolak", 403);
    const p = await percobaan(c, s, c.req.param("id")); if (!p) return c.text("Tidak ditemukan", 404);
    const b = (await butirUntuk(s.db, p.paket, p.mulai)).find((x) => String(x.nomor) === c.req.param("n"));
    if (p.selesai !== null || !b) return c.redirect(`/app/tryout/sesi/${p.id}/hasil`, 302);
    const jw = bacaJawab(b, f); if (jw !== null) { if (s.tamu) simpanTamu(c, p, b.nomor, jw); else await simpanJawab(s.db, p.id, b.nomor, jw, Date.now()); }
    const ke = String(f.ke ?? "");
    if (ke === "keluar") return c.redirect("/app/tryout", 302);
    return c.redirect(`/app/tryout/sesi/${p.id}/${/^\d{1,2}$/.test(ke) ? ke : "selesai"}`, 302);
  });
}

// ---- Latihan soal per materi: Bab → sub-bab → Latihan 1, 2, 3 (5 soal). Soal dari bank tryout, tanpa waktu, diperiksa di server. ----
const BI_TOPIK: Record<string, string> = { "A.1": "Kosakata dan istilah", "A.2": "Mengenali isi teks", "A.3": "Tabel, bagan, dan ikhtisar", "A.4": "Informasi tersurat", "B.1": "Ide pokok, watak, dan amanat", "B.2": "Perubahan dalam cerita", "B.3": "Makna ungkapan", "C.1": "Kaitan dengan kehidupan", "C.2": "Kesesuaian teks dan gambar", "C.3": "Perasaan pembaca" };
const BI_BAB: Record<string, string> = { A: "Menemukan informasi", B: "Memahami isi teks", C: "Menilai dan menanggapi teks" };
const topikDari = (b: Butir) => (b.mapel === "Matematika" ? nm(b.elemen) : BI_TOPIK[b.elemen.split(" ")[0]] ?? nm(b.elemen));
const babDari = (b: Butir) => (b.mapel === "Matematika" ? nm(b.elemen) : BI_BAB[b.elemen[0]] ?? "Lainnya");
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const PER_SET = 5;
// Bagi rata: 34 soal → 7 set (5,5,5,5,5,5,4); 6 soal → 2 set (3,3).
const bagiSet = <T,>(a: T[]) => { const n = Math.max(1, Math.ceil(a.length / PER_SET)), out: T[][] = []; let k = 0; for (let i = 0; i < n; i++) { const m = Math.ceil((a.length - k) / (n - i)); out.push(a.slice(k, k + m)); k += m; } return out; };
type Topik = { nama: string; mapel: string; bab: string; butir: Butir[]; set: Butir[][] };
const LCSS = `<style>.lsub{margin:0 0 14px;color:var(--mut)}.seg2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 18px;padding:5px;border-radius:999px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--rule)}.seg2 a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:999px;font-weight:800;color:var(--fg);text-decoration:none}.seg2 a[aria-current]{background:var(--pri);color:var(--pri-ink)}
.bab{margin:0 0 20px;border-radius:24px;overflow:hidden;background:var(--surface);box-shadow:var(--sh)}.bab>header{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--wb);color:#1F3B36}.bab>header i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#FFFDF6;font-style:normal;font-weight:900;font-size:18px}.bab>header small{display:block;font-size:13px;font-weight:700;opacity:.75}.bab>header h2{margin:0;font-size:19px;line-height:1.25}
.sub{padding:14px 16px 16px}.sub+.sub{border-top:1px solid var(--rule)}.sub h3{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 10px;font-size:16px}.sub h3 .ul{font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:999px;background:var(--bad-bg);color:var(--bad)}
.sets{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.sets a{display:flex;flex-direction:column;gap:2px;min-height:78px;padding:10px 12px;border-radius:16px;background:var(--bg);color:var(--fg);text-decoration:none;box-shadow:inset 0 0 0 2px var(--rule)}.sets a:active{transform:scale(.97)}.sets b{font-size:15px}.sets small{font-size:13px;color:var(--mut)}.sets a.done{background:var(--ok-bg);box-shadow:inset 0 0 0 2px var(--ok)}.sets a.done small{color:var(--ok);font-weight:800}
.ltkep{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 8px;font-weight:800;color:var(--mut);font-size:15px}.ltkep a{display:inline-flex;align-items:center;min-height:44px;color:var(--pri)}.titik{display:flex;gap:6px;margin:0 0 14px}.titik i{flex:1;height:8px;border-radius:8px;background:var(--rule)}.titik i.ok{background:var(--pri);opacity:.45}.titik i.kini{background:var(--pri)}
.vonis{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:14px 16px;border-radius:18px;font-weight:800;font-size:18px}.vonis i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:#fff;font-style:normal;font-size:20px}.vonis.ok{background:var(--ok-bg)}.vonis.ok i{background:var(--ok)}.vonis.no{background:var(--bad-bg)}.vonis.no i{background:var(--bad)}.skor{font-size:44px;font-weight:900;margin:4px 0}.bawahl{display:grid;gap:10px}</style>`;
const WARNA_BAB = ["#CDEFE6", "#FFE7A8", "#BFE0FF", "#FFD6E4"];
export function pasangLatihanSoal(app: Hono<{ Bindings: Env }>) {
  const latih = (title: string, body: string) => appPage({ title, active: "latihan", body: CSS + HCSS + LCSS + body });
  async function bank(c: C) {
    const now = Date.now(), semua: Butir[] = [];
    const isi = c.env.DB ? await pembaca(c.env.DB) : (k: string) => PAKET.get(k)!.filter((b) => !b.tersembunyi);
    for (const k of PAKET.keys()) semua.push(...isi(k, now));
    const topik = new Map<string, Topik>();
    for (const b of semua) { const n = topikDari(b), k = slug(n); const t = topik.get(k) ?? { nama: n, mapel: b.mapel, bab: babDari(b), butir: [], set: [] }; t.butir.push(b); topik.set(k, t); }
    for (const t of topik.values()) t.set = bagiSet(t.butir);
    return topik;
  }
  // Persentase benar per sub-bab dari tryout selesai (anak yang dipakai, atau perangkat ini bagi tamu).
  async function kekuatan(c: C) {
    const hasil = new Map<string, { b: number; t: number }>(); const db = c.env.DB; if (!db) return hasil;
    const user = await bacaSesi(db, getCookie(c, "sesi"), Date.now()), anak = (getCookie(c, "anak") ?? "").split(".")[0];
    const r = user ? (anak && (await bolehBaca(db, user.id, anak)) ? await riwayat(db, anak) : []) : await riwayatTamu(c);
    const baca = await pembaca(db);
    for (const p of r.filter((x) => x.selesai !== null && PAKET.has(x.paket))) {
      const j = JSON.parse(p.jawaban) as Record<string, Jawab>;
      for (const b of baca(p.paket, p.mulai)) { const k = slug(topikDari(b)), x = hasil.get(k) ?? { b: 0, t: 0 }; x.t++; if (benar(b, j[`n${b.nomor}`])) x.b++; hasil.set(k, x); }
    }
    return hasil;
  }
  // Nilai terbaik tiap latihan disimpan di cookie perangkat (bukan data akun).
  const nilaiLatihan = (c: C): Record<string, number> => { try { const o = JSON.parse(getCookie(c, "lt") ?? "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; } };
  app.get("/app/latihan", async (c) => {
    const m = c.req.query("m") === "mtk" ? "Matematika" : "Bahasa Indonesia", topik = await bank(c), kuat = await kekuatan(c), lt = nilaiLatihan(c);
    const pr = (k: string) => { const x = kuat.get(k); return x && x.t ? Math.round((100 * x.b) / x.t) : null; };
    const ks = [...topik.keys()].filter((k) => topik.get(k)!.mapel === m), bab = [...new Set(ks.map((k) => topik.get(k)!.bab))];
    const sub = (k: string, judul: boolean) => { const t = topik.get(k)!, p = pr(k);
      return `<div class="sub">${judul || (p !== null && p < 60) ? `<h3>${judul ? esc(t.nama) : ""}${p !== null && p < 60 ? `<span class="ul">Perlu diulang · ${p}%</span>` : ""}</h3>` : ""}<ul class="sets">${t.set.map((s, i) => { const n = lt[`${k}:${i + 1}`]; return `<li><a href="/app/latihan/${k}/${i + 1}/1"${n !== undefined ? ' class="done"' : ""}><b>Latihan ${i + 1}</b><small>${n !== undefined ? `✓ ${n} dari ${s.length}` : `${s.length} soal`}</small></a></li>`; }).join("")}</ul></div>`; };
    const kartu = bab.map((b, i) => { const isi = ks.filter((k) => topik.get(k)!.bab === b), mtk = m === "Matematika";
      return `<section class="bab" style="--wb:${WARNA_BAB[i % WARNA_BAB.length]}"><header><i>${i + 1}</i><div><small>Bab ${i + 1}${mtk ? "" : ` · ${isi.length} sub-bab`}</small><h2>${esc(b)}</h2></div></header>${isi.map((k) => sub(k, !mtk)).join("")}</section>`; }).join("");
    return c.html(latih("Latihan", `<h1>Latihan soal</h1><p class="lsub">Pilih bab, lalu kerjakan satu latihan. Satu latihan berisi sekitar ${PER_SET} soal, tanpa waktu, langsung ada pembahasannya.</p>
<nav class="seg2" aria-label="Mata pelajaran"><a href="/app/latihan"${m === "Bahasa Indonesia" ? ' aria-current="page"' : ""}>Bahasa Indonesia</a><a href="/app/latihan?m=mtk"${m === "Matematika" ? ' aria-current="page"' : ""}>Matematika</a></nav><p style="margin:0 0 18px"><a class="btn block" href="/app/materi#${m === "Matematika" ? "mtk" : "bi"}">Belum paham? Lihat penjelasan bergambar</a></p>${kartu}`));
  });
  const ambilSet = async (c: C) => { const t = (await bank(c)).get(c.req.param("topik") ?? ""), si = Number(c.req.param("set")), set = t && Number.isInteger(si) ? t.set[si - 1] : undefined; return t && set ? { t, si, set } : null; };
  const ambilSoal = async (c: C) => { const x = await ambilSet(c), n = Number(c.req.param("n")); return x && Number.isInteger(n) && n >= 1 && n <= x.set.length ? { ...x, n, b: x.set[n - 1] } : null; };
  const daftarUrl = (t: Topik) => `/app/latihan${t.mapel === "Matematika" ? "?m=mtk" : ""}`;
  const kepala = (t: Topik, si: number, n: number, len: number, hasil?: boolean[]) => `<div class="ltkep"><span>${esc(t.nama)} · Latihan ${si}</span><a href="${daftarUrl(t)}">Berhenti</a></div><div class="titik" role="img" aria-label="Soal ${n} dari ${len}">${Array.from({ length: len }, (_, i) => `<i class="${i < n - 1 || (hasil && i === n - 1) ? "ok" : i === n - 1 ? "kini" : ""}"></i>`).join("")}</div>`;
  app.get("/app/latihan/:topik/:n{[0-9]+}", (c) => c.redirect(`/app/latihan/${c.req.param("topik")}/1/1`, 302));
  app.get("/app/latihan/:topik/:set/selesai", async (c) => {
    const x = await ambilSet(c); if (!x) return c.redirect("/app/latihan", 302);
    const k = c.req.param("topik"), b = Math.max(0, Math.min(x.set.length, Number(c.req.query("b")) || 0)), lt = nilaiLatihan(c), kunci = `${k}:${x.si}`;
    lt[kunci] = Math.max(lt[kunci] ?? 0, b); setCookie(c, "lt", JSON.stringify(lt), { path: "/app", maxAge: 365 * 86400, sameSite: "Lax", secure: new URL(c.req.url).protocol === "https:" });
    const r = b / x.set.length, ada = x.si < x.t.set.length;
    return c.html(latih(`Latihan ${x.t.nama}`, `<div class="ltkep"><span>${esc(x.t.nama)} · Latihan ${x.si}</span></div><section class="card"><p class="muted">Jawaban benar</p><p class="skor">${b} dari ${x.set.length}</p><p>${r >= 0.8 ? "Hebat! Latihan ini sudah kamu kuasai." : r >= 0.6 ? "Sudah lumayan. Baca lagi pembahasan soal yang salah." : "Masih perlu diulang. Buka dulu Penjelasan bergambar, lalu latihan lagi."}</p><div class="bawahl">${ada ? `<a class="btn pri block" href="/app/latihan/${k}/${x.si + 1}/1">Lanjut ke Latihan ${x.si + 1}</a>` : ""}<a class="btn${ada ? "" : " pri"} block" href="/app/latihan/${k}/${x.si}/1">Ulangi Latihan ${x.si}</a><a class="btn block" href="${daftarUrl(x.t)}">Pilih bab lain</a></div></section>${KOPI}`));
  });
  app.get("/app/latihan/:topik/:set/:n", async (c) => {
    const x = await ambilSoal(c); if (!x) return c.redirect("/app/latihan", 302);
    const skor = Math.max(0, Math.min(x.n - 1, Number(c.req.query("b")) || 0));
    return c.html(latih(`Latihan ${x.t.nama}`, `${kepala(x.t, x.si, x.n, x.set.length)}<form method="get" action="/app/latihan/${c.req.param("topik")}/${x.si}/${x.n}/periksa" class="card soal"><input type="hidden" name="b" value="${skor}"><p class="small muted" style="margin:0 0 8px">Soal ${x.n} dari ${x.set.length}</p>${soalHtml(x.b)}${isian(x.b, undefined)}<button class="btn pri block" type="submit">Periksa jawaban</button></form>`));
  });
  app.get("/app/latihan/:topik/:set/:n/periksa", async (c) => {
    const x = await ambilSoal(c); if (!x) return c.redirect("/app/latihan", 302);
    const q = c.req.query(), jw = bacaJawab(x.b, q), tp = c.req.param("topik"), dasar = `/app/latihan/${tp}/${x.si}`;
    const awal = Math.max(0, Math.min(x.n - 1, Number(q.b) || 0));
    if (jw === null) return c.redirect(`${dasar}/${x.n}?b=${awal}`, 302);
    const ok = benar(x.b, jw), skor = awal + (ok ? 1 : 0), [bahas, trik] = x.b.pembahasan.split(/\*\*Trik:?\*\*\s*/);
    const kunci = ([] as number[]).concat(x.b.kunci as number | number[]), pilih = x.b.tipe === "PGK_KATEGORI" ? [] : ([] as number[]).concat(jw as number | number[]);
    const akhir = x.n >= x.set.length, lanjut = akhir ? `${dasar}/selesai?b=${skor}` : `${dasar}/${x.n + 1}?b=${skor}`;
    return c.html(latih(`Latihan ${x.t.nama}`, `${kepala(x.t, x.si, x.n, x.set.length, [ok])}<p class="vonis ${ok ? "ok" : "no"}" role="status"><i aria-hidden="true">${ok ? "✓" : "✕"}</i>${ok ? "Benar!" : "Belum tepat"}</p><section class="card soal">${soalHtml(x.b)}${x.b.tipe === "PGK_KATEGORI" ? `<p><b>Jawabanmu:</b> ${esc(teksJawab(x.b, jw))}<br><b>Kunci:</b> ${esc(teksJawab(x.b, x.b.kunci))}</p>` : `<ul class="pil">${x.b.pilihan.map((o, k) => `<li class="${kunci.includes(k) ? "kun" : pilih.includes(k) ? "sal" : ""}"><i>${L[k]}</i><span>${teks(o)}</span>${kunci.includes(k) ? "<em>Kunci</em>" : pilih.includes(k) ? "<em>Jawabanmu</em>" : ""}</li>`).join("")}</ul>`}
<div class="kotak-b bahas"><p class="lbl">${IK_LAMPU}Pembahasan</p><p>${teks(bahas)}</p></div>${trik ? `<div class="kotak-b trik"><p class="lbl">${IK_BINTANG}Tips <small>(bukan soal)</small></p><p>${teks(trik)}</p></div>` : ""}${ok ? "" : tautMateri(materiUntuk(x.b))}</section><a class="btn pri block" href="${lanjut}">${akhir ? "Lihat hasil" : "Soal berikutnya"}</a>`));
  });
}

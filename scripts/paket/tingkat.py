"""Membagi soal menjadi tiga tingkat: Pemanasan (1-3), Setara TKA (4-7), Tantangan (8-10). HANYA SEKALI, sesudah revisi.py.
Soal Matematika tanpa stimulus dipindah antarpaket menurut skor kesulitan, dalam kelompok tipe + elemen + materi yang sama.
Pakai: python3 scripts/paket/tingkat.py materi.json   ({id soal: slug materi}, dari materiUntuk)"""
import json,re,sys,collections as c
sys.dont_write_bytecode=True
from tingkat_soal import MTK,MCMA,BI
FF=("seed/butir-lama.json","seed/butir-baru.json"); D=[json.load(open(f)) for f in FF]; assert not any("tingkat" in d for d in D),"sudah dibagi"
X=[b for d in D for b in d["butir"]]; S={b["id"]:b for b in X}; mt=json.load(open(sys.argv[1]))
w=lambda s:len(re.sub("<svg.*?</svg>|<[^>]+>"," ",s or "",flags=re.S).split())
P=lambda i:int(i["paket"].split("-")[-1]); tk=lambda n:0 if n<4 else 1 if n<8 else 2
def skor(i): return i["level"]*3+min(6,len(re.findall("=",i["pembahasan"].split("**Trik")[0])))*.7+w(i["pertanyaan"]+" "+" ".join(i["pilihan"] if i["tipe"]!="PG" else []))/14
g=c.defaultdict(list)
for i in X:
    if i["mapel"]=="Matematika" and not i["stimulus"]: g[i["tipe"],i["elemen"],mt[i["id"]]].append(i)
ISI=("tipe","elemen","level","stimulus","pertanyaan","pilihan","label","kunci","pembahasan","gambar","status","telaah","sumber")
def geser(b,k):  # pindahkan jawaban benar ke posisi k; pilihan A-D yang menunjuk gambar tidak diubah
    if b["tipe"]=="PG" and [*b["pilihan"]]!=list("ABCD") and b["kunci"]!=k:
        p=b["pilihan"]=[*b["pilihan"]]; p[k],p[b["kunci"]]=p[b["kunci"]],p[k]; b["kunci"]=k
for l in g.values():
    slot=sorted(l,key=lambda i:(tk(P(i)),P(i),i["nomor"])); isi=[{k:i[k] for k in ISI} for i in sorted(l,key=skor)]
    kun=[i["kunci"] for i in slot]
    for s,v,k in zip(slot,isi,kun): s.update(json.loads(json.dumps(v))); geser(s,k) if s["tipe"]=="PG" else 0
def pg(b,q,benar,salah,why):
    assert b["tipe"]=="PG" and len({benar,*salah})==4,b["id"]; k=b["kunci"]; b.update(pertanyaan=q,pilihan=[*salah[:k],benar,*salah[k:]],pembahasan=why)
for id,q,k,s,cek,why,ada in MTK:
    b=S["matematika-"+id]; assert cek,id
    if ada: assert ada in (b["stimulus"] or "")+(b["gambar"] or ""),(id,ada)
    else: b.update(gambar=None,stimulus=None)
    pg(b,q,k,s,why); b["level"]=3
for id,q,ps,why in MCMA:
    b=S["matematika-"+id]; assert b["tipe"]=="PGK_MCMA" and not b["stimulus"],id
    b.update(level=3,gambar=None,pertanyaan=q,pilihan=[p for p,_ in ps],kunci=[i for i,(_,v) in enumerate(ps) if v],pembahasan=why)
for id,k,a,b_,c_,q,why in BI: pg(S["bahasa-indonesia-"+id],q,k,[a,b_,c_],why)
for f,d in zip(FF,D): d["tingkat"]=1; json.dump(d,open(f,"w"),ensure_ascii=False,indent=1)

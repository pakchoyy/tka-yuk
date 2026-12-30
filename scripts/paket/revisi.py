"""Menerapkan revisi_mtk.py dan revisi_bi.txt pada seed/*.json. Aman diulang. Jalankan sesudah buat.py: python3 scripts/paket/revisi.py"""
import json,re,sys
sys.dont_write_bytecode=True
from revisi_mtk import M,K,MC,BAHAS
F=("seed/butir-lama.json","seed/butir-baru.json"); D=[json.load(open(f)) for f in F]; S={b["id"]:b for d in D for b in d["butir"]}
def pasang(b,benar,salah):
    assert b["tipe"]=="PG" and len(salah)==3 and len({benar,*salah})==4,b["id"]
    b["pilihan"]=[*salah[:b["kunci"]],benar,*salah[b["kunci"]:]]
for id,lv,q,k,s,cek,why in M:
    b=S["matematika-"+id]; assert cek is True or cek==True,id; assert not b["gambar"] and not b["stimulus"],id; assert "**Trik:**" in why
    pasang(b,k,s); b.update(level=lv,pertanyaan=q,pembahasan=why)
for id,lv,q,ps,why in K:
    b=S["matematika-"+id]; assert b["tipe"]=="PGK_KATEGORI" and not b["gambar"] and not b["stimulus"],id; k=[0 if v else 1 for _,v in ps]; assert len(set(k))==2,id
    b.update(level=lv,pertanyaan=q,pilihan=[p for p,_ in ps],kunci=k,pembahasan=why)
for l in open("scripts/paket/revisi_bi.txt"):
    id,k,*s=[x.strip() for x in l.split("|")]; pasang(S["bahasa-indonesia-"+id],k,s)
q,ps,why=MC; k=[i for i,(_,v) in enumerate(ps) if v]; assert 2<=len(k)<len(ps)
S["matematika-3-06"].update(level=3,pertanyaan=q,pilihan=[p for p,_ in ps],kunci=k,pembahasan=why)
for id,t in BAHAS.items(): S["bahasa-indonesia-"+id]["pembahasan"]=t
for f,d in zip(F,D): json.dump(d,open(f,"w"),ensure_ascii=False,indent=1)

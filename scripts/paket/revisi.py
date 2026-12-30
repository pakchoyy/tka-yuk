"""Menerapkan revisi_mtk.py dan revisi_bi.txt pada seed/*.json. Aman diulang. Jalankan sesudah buat.py: python3 scripts/paket/revisi.py"""
import json,re,sys
sys.dont_write_bytecode=True
from revisi_mtk import M,K,MC,BAHAS
from revisi_gambar import MTK,BI
F=("seed/butir-lama.json","seed/butir-baru.json"); D=[json.load(open(f)) for f in F]; assert not any("tingkat" in d for d in D),"soal sudah dibagi per tingkat; ubah langsung di seed"
S={b["id"]:b for d in D for b in d["butir"]}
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
for id,lv,q,ps,why,g in MTK:
    b=S["matematika-"+id]; assert "**Trik:**" in why; ok=[i for i,(_,v) in enumerate(ps) if v]
    if b["tipe"]=="PG": assert ok==[0] and len(ps)==4,id; pasang(b,ps[0][0],[p for p,_ in ps[1:]])
    elif b["tipe"]=="PGK_MCMA": assert 2<=len(ok)<len(ps)==5,id; b.update(pilihan=[p for p,_ in ps],kunci=ok)
    else: assert 0<len(ok)<len(ps)==3,id; b.update(pilihan=[p for p,_ in ps],kunci=[0 if v else 1 for _,v in ps])
    assert not b["stimulus"],id; b.update(level=lv,pertanyaan=q,pembahasan=why,gambar=g)
for id,g,ok,why in BI:
    b=S["bahasa-indonesia-"+id]; assert b["tipe"]=="PGK_MCMA" and b["elemen"].startswith("A.2"),id
    b.update(gambar=g,pertanyaan="Dina membuat infografis setelah membaca teks. Pilih **semua** nomor yang keterangannya **sesuai** dengan teks!",pilihan=[f"Nomor {i}" for i in range(1,6)],kunci=[i-1 for i in ok],pembahasan=why)
for f,d in zip(F,D): json.dump(d,open(f,"w"),ensure_ascii=False,indent=1)

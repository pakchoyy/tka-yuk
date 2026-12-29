"""Alat bantu menyusun paket soal. Kunci soal hitungan berasal dari perhitungan (nilai True/False), bukan diketik."""
import re
from fractions import Fraction as F
T=lambda x,y,s,a="middle",z=12,w="":f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{z}" fill="currentColor"{" font-weight=\"700\"" if w else ""}>{s}</text>'
def fig(cap,vb,aria,isi): return f'<figure class="lt-fig"><figcaption>{cap}</figcaption><svg viewBox="{vb}" role="img" aria-label="{aria}">{isi}</svg></figure>'
def batang(cap,lab,val,step,unit):
    top=(max(val)//step+1)*step; H=166; g=""
    for i in range(0,top+1,step):
        y=round(180-H*i/top,1); g+=f'<line x1="38" x2="334" y1="{y}" y2="{y}" stroke="currentColor" stroke-opacity=".15"/>'+T(32,round(y+4,1),i,"end",11)
    w=296/len(val)
    for i,(l,v) in enumerate(zip(lab,val)):
        h=round(H*v/top,1); g+=f'<rect x="{round(38+w*i+w*.18,1)}" y="{round(180-h,1)}" width="{round(w*.64,1)}" height="{h}" rx="3" fill="#2563EB"/>'+T(round(38+w*(i+.5),1),200,l,"middle",11)
    return fig(cap,"0 0 340 210",cap+": "+", ".join(f"{l} {v} {unit}" for l,v in zip(lab,val)),g)
def pikto(cap,lab,sim,nilai,unit):
    g=""
    for i,(l,v) in enumerate(zip(lab,sim)):
        y=22+32*i; g+=T(8,y+4,l,"start")
        for k in range(int(v)): g+=f'<circle cx="{108+30*k}" cy="{y}" r="11" fill="#F59E0B"/>'
        if v%1: x=108+30*int(v); g+=f'<path d="M {x} {y-11} A 11 11 0 0 0 {x} {y+11} Z" fill="#F59E0B"/>'
        g+=f'<line x1="0" x2="360" y1="{y+15}" y2="{y+15}" stroke="currentColor" stroke-opacity=".15"/>'
    y=22+32*len(lab)+4
    g+=f'<circle cx="20" cy="{y}" r="8" fill="#F59E0B"/>'+T(34,y+4,f"= {nilai} {unit}","start")+f'<path d="M 190 {y-8} A 8 8 0 0 0 190 {y+8} Z" fill="#F59E0B"/>'+T(200,y+4,f"= {nilai//2} {unit}","start")
    return fig(cap,f"0 0 360 {y+16}","Piktogram: "+", ".join(f"{l} {int(v)}{' setengah' if v%1 else ''} simbol" for l,v in zip(lab,sim))+f"; 1 simbol = {nilai} {unit}",g)
def tabel(cap,kep,baris,kol):
    g=f'<rect x="2" y="2" width="336" height="28" fill="#2563EB" fill-opacity=".2"/>'
    for x,k in zip(kol,kep): g+=T(x,20,k,"start",12,"b")
    for i,b in enumerate(baris):
        y=30+30*i
        if i%2: g+=f'<rect x="2" y="{y}" width="336" height="30" fill="#93C5FD" fill-opacity=".25"/>'
        for x,k in zip(kol,b): g+=T(x,y+19,k,"start",11.5)
    h=28+30*len(baris); g+=f'<rect x="2" y="2" width="336" height="{h}" fill="none" stroke="currentColor" stroke-opacity=".6"/>'
    for x in kol[1:]: g+=f'<line x1="{x-6}" x2="{x-6}" y1="2" y2="{h+2}" stroke="currentColor" stroke-opacity=".4"/>'
    return fig(cap,f"0 0 340 {h+4}",cap+": "+"; ".join(", ".join(map(str,b)) for b in baris),g)
def bagan(cap,kotak):
    g=""
    for i,k in enumerate(kotak):
        y=4+46*i; g+=f'<rect x="10" y="{y}" width="320" height="34" rx="8" fill="#93C5FD" fill-opacity=".3" stroke="currentColor" stroke-opacity=".5"/>'+T(24,y+22,i+1,"start",13,"b")+T(44,y+22,k,"start")
        if i: g+=f'<path d="M170 {y-11}v7m-4-4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/>'
    return fig(cap,f"0 0 340 {46*len(kotak)}","Bagan: "+", ".join(f"{i+1} {k}" for i,k in enumerate(kotak)),g)
class Paket:
    # posisi kunci PG bergiliran supaya A–D seimbang
    URUT=[2,0,3,1,1,3,0,2,3,0,1,2,0,2,1,3,1,0]
    def __init__(s,id,mapel): s.id,s.mapel,s.b,s.st,s.pg=id,mapel,[],None,0
    def _t(s,tipe,el,lv,q,p,k,why,gbr,label=None):
        n=len(s.b)+1; assert len(set(p))==len(p),(s.id,n,p); assert "**Trik:**" in why or s.mapel!="Matematika",(s.id,n)
        s.b.append(dict(id=f"{s.id}-{n:02d}",mapel=s.mapel,paket=s.id,nomor=n,tipe=tipe,elemen=el,level=lv,stimulus=s.st,pertanyaan=q,pilihan=p,label=label,kunci=k,pembahasan=why,gambar=gbr,status="DRAFT",telaah=None,sumber="Disusun sendiri mengacu pada kerangka TKA SD Pusmendik; bukan soal TKA resmi"))
    def PG(s,el,lv,q,benar,salah,why,cek=True,gbr=None,tetap=None):
        assert cek is True,(s.id,len(s.b)+1,"hitungan tidak cocok"); assert len(salah)==3
        i=s.URUT[s.pg]; s.pg+=1; p=list(salah)
        if tetap is None: p.insert(i,benar)
        else: i,p=tetap,[*salah[:tetap],benar,*salah[tetap:]]
        s._t("PG",el,lv,q,p,i,why,gbr)
    def MC(s,el,lv,q,ps,why,gbr=None):
        k=[i for i,(_,v) in enumerate(ps) if v]; assert 2<=len(k)<len(ps),(s.id,len(s.b)+1,k)
        s._t("PGK_MCMA",el,lv,q,[p for p,_ in ps],k,why,gbr)
    def KT(s,el,lv,q,ps,why,label=("Benar","Salah"),gbr=None):
        k=[0 if v else 1 for _,v in ps]; assert len(set(k))==2,(s.id,len(s.b)+1,k)
        s._t("PGK_KATEGORI",el,lv,q,[p for p,_ in ps],k,why,gbr,list(label))

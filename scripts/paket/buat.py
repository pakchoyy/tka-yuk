"""Membuat seed/butir-baru.json. Jalankan: python3 scripts/paket/buat.py (dari akar repo)"""
import json,re,collections,sys
sys.dont_write_bytecode=True
import mtk,bi,mtk2,bi2
out=[]
for p in (mtk.m4,mtk.m5,mtk2.m6,mtk2.m7,mtk2.m8,mtk2.m9,mtk2.m10,bi.b4,bi.b5,bi2.b6,bi2.b7,bi2.b8,bi2.b9,bi2.b10):
    t=collections.Counter(x["tipe"] for x in p.b); assert t=={"PG":18,"PGK_MCMA":6,"PGK_KATEGORI":6},(p.id,t); assert len(p.b)==30
    k=collections.Counter(x["kunci"] for x in p.b if x["tipe"]=="PG"); assert min(k.values())>=4 and len(k)==4,(p.id,k)
    out+=p.b
for (pk,j),(par,puisi) in bi.TEKS.items():
    if puisi: continue
    s=" ".join(par); w=len(s.split()); kal=[x for x in re.split(r'(?<=[.!?])["”]?\s+',s) if x]
    r=w/len(kal); mx=max(kal,key=lambda x:len(x.split()))
    print(pk,j,"kata",w,"kalimat",len(kal),"rata",round(r,1),"terpanjang",len(mx.split()),mx)
for n in range(4,11): assert len({x["elemen"][:3] for x in out if x["paket"]==f"bahasa-indonesia-{n}"})==10,n
assert len({x["pertanyaan"]+(x["stimulus"] or "")+str(x["pilihan"]) for x in out})==len(out)
json.dump({"versi":1,"butir":out},open("seed/butir-baru.json","w"),ensure_ascii=False,indent=1); print(len(out))
print("Lanjutkan dengan scripts/gambar/ubah.cjs lalu scripts/paket/revisi.py")

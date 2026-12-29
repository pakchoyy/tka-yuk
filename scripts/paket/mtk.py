from alat import *
B,G,D="Bilangan","Geometri dan Pengukuran","Data"
BS="Tentukan Benar atau Salah setiap pernyataan!"
PL="Pilih **semua** pernyataan yang benar!"
# ===================== PAKET 4 =====================
m4=p=Paket("matematika-4","Matematika")
p.PG(B,1,"Urutan bilangan berikut dari yang **terkecil** adalah ….\n5/8; 0,6; 64%; 2/3","0,6; 5/8; 64%; 2/3",["5/8; 0,6; 64%; 2/3","0,6; 64%; 5/8; 2/3","2/3; 64%; 5/8; 0,6"],
 "Ubah ke desimal: 5/8 = 0,625; 64% = 0,64; 2/3 ≈ 0,667. Dari terkecil: 0,6 → 0,625 → 0,64 → 0,667.\n**Trik:** samakan bentuknya dulu, lalu bandingkan angka di belakang koma satu per satu.",F(6,10)<F(5,8)<F(64,100)<F(2,3))
g="".join(f'<rect x="{20+48*(i%5)}" y="{10+46*(i//5)}" width="48" height="46" fill="{"#F59E0B" if i<4 else "none"}" fill-opacity=".7" stroke="currentColor"/>' for i in range(10))
p.PG(B,1,"Pak Made mengecat sebagian papan seperti gambar. Semua kotak sama besar. Pecahan paling sederhana untuk bagian yang sudah dicat adalah ….","2/5",["4/6","1/4","3/5"],
 "Ada 10 kotak dan 4 kotak dicat: 4/10. Bagi pembilang dan penyebut dengan 2: 4/10 = 2/5.\n4/6 salah karena membandingkan bagian dicat dengan bagian belum dicat.\n**Trik:** penyebut adalah banyak **seluruh** bagian.",F(4,10)==F(2,5),fig("Papan yang sebagian dicat","0 0 280 112","Papan dibagi 10 kotak sama besar, 4 kotak diwarnai",g))
p.PG(B,1,"Hasil dari 5/6 − 1/4 adalah ….","7/12",["4/2","1/3","13/12"],
 "Samakan penyebut menjadi 12: 5/6 = 10/12 dan 1/4 = 3/12. Lalu 10/12 − 3/12 = 7/12.\n13/12 adalah hasil penjumlahannya.\n**Trik:** penyebut bersama didapat dari KPK kedua penyebut.",F(5,6)-F(1,4)==F(7,12))
p.PG(B,1,"Hasil dari 36 × 25 + 144 : 12 adalah ….","912",["87","900","924"],
 "Kerjakan kali dan bagi dulu: 36 × 25 = 900 dan 144 : 12 = 12. Lalu 900 + 12 = 912.\n87 muncul jika dihitung dari kiri tanpa mendahulukan pembagian.\n**Trik:** 36 × 25 sama dengan 9 × 100.",36*25+144//12==912 and (36*25+144)//12==87)
p.PG(B,2,"Kelas 6 mempunyai 24 siswa. Sebanyak 5/8 dari mereka mengikuti lomba tari di desa wisata. Banyak siswa yang mengikuti lomba tari adalah … siswa.","15",["3","9","16"],
 "5/8 × 24 = (24 : 8) × 5 = 3 × 5 = 15 siswa.\n3 baru seperdelapannya; 9 adalah siswa yang tidak ikut.\n**Trik:** bagi dengan penyebut, lalu kalikan dengan pembilang.",F(5,8)*24==15)
p.PG(B,2,"Bu Komang mempunyai 4/5 liter madu. Madu itu dituang sama rata ke dalam 6 botol kecil. Isi setiap botol adalah … liter.","2/15",["24/5","2/3","4/11"],
 "4/5 : 6 = 4/5 × 1/6 = 4/30 = 2/15 liter.\n24/5 salah karena dikalikan 6, padahal madunya dibagi.\n**Trik:** membagi dengan 6 sama dengan mengalikan dengan 1/6.",F(4,5)/6==F(2,15))
p.PG(B,2,"Harga sepasang sepatu Rp150.000. Toko memberi diskon 30%. Harga yang harus dibayar adalah ….","Rp105.000",["Rp45.000","Rp120.000","Rp115.000"],
 "Diskon = 30% × Rp150.000 = Rp45.000. Harga bayar = Rp150.000 − Rp45.000 = Rp105.000.\nRp45.000 adalah besar diskonnya. Rp120.000 salah karena diskon dianggap Rp30.000.\n**Trik:** diskon 30% berarti membayar 70%.",150000*70//100==105000)
p.PG(B,2,"Lampu merah berkedip setiap 10 detik. Lampu biru berkedip setiap 12 detik. Keduanya berkedip bersamaan pukul 19.00.00. Keduanya akan berkedip bersamaan lagi pukul ….","19.01.00",["19.00.22","19.00.30","19.02.00"],
 "KPK dari 10 dan 12 adalah 60. Jadi keduanya bersamaan lagi setelah 60 detik = 1 menit, yaitu pukul 19.01.00.\n19.00.22 salah karena 10 dan 12 dijumlahkan. 19.02.00 juga bersamaan, tetapi bukan yang pertama.\n**Trik:** \"bersamaan lagi\" berarti KPK.",60%10==0 and 60%12==0 and all(n%10 or n%12 for n in range(1,60)))
p.MC(B,2,"Panitia mempunyai 36 pensil dan 60 buku. Semuanya dibagi menjadi beberapa paket hadiah. Isi setiap paket sama, banyak paket sebanyak-banyaknya, dan tidak ada sisa.\n"+PL,
 [("Banyak paket paling banyak 12.",True),("Setiap paket berisi 3 pensil.",36//12==3),("Setiap paket berisi 4 buku.",60//12==4),("Jika hanya dibuat 6 paket, setiap paket berisi 10 buku.",60//6==10)],
 "FPB dari 36 dan 60 adalah 12, jadi paling banyak 12 paket (benar). 36 : 12 = 3 pensil (benar). 60 : 12 = 5 buku, bukan 4 (salah). 60 : 6 = 10 buku (benar).\n**Trik:** \"sebanyak-banyaknya tanpa sisa\" berarti FPB.")
p.MC(B,1,"Pilih **semua** bilangan yang senilai dengan 1 1/4!",[("5/4",F(5,4)==F(5,4)),("1,4",F(14,10)==F(5,4)),("1,25",F(125,100)==F(5,4)),("125%",True),("10/8",F(10,8)==F(5,4))],
 "1 1/4 = 5/4 = 1,25 = 125% (ketiganya benar). 10/8 disederhanakan menjadi 5/4 (benar). 1,4 = 1 4/10 = 1 2/5 (salah).\n**Trik:** 1/4 = 0,25, bukan 0,4.")
p.KT(B,3,"Pak Wayan mempunyai pita sepanjang 2 1/4 m. Ia memakai 5/6 m untuk menghias pintu.\n"+BS,
 [("Sisa pita Pak Wayan 1 5/12 m.",F(9,4)-F(5,6)==F(17,12)),("Sisa pita Pak Wayan lebih dari 1 1/2 m.",F(17,12)>F(3,2)),("Jika ia memakai lagi 3/4 m, sisa pitanya 2/3 m.",F(17,12)-F(3,4)==F(2,3))],
 "2 1/4 = 27/12 dan 5/6 = 10/12. Sisa 27/12 − 10/12 = 17/12 = 1 5/12 m (benar). 1 1/2 = 18/12, lebih besar daripada 17/12 (salah). 17/12 − 9/12 = 8/12 = 2/3 m (benar).\n**Trik:** ubah semua ke penyebut 12 sekali saja.")
p.KT(B,3,"Harga di kantin: nasi kuning Rp8.500, es teh Rp3.000, dan gorengan Rp1.500.\n"+BS,
 [("Harga 2 nasi kuning dan 2 es teh adalah Rp23.000.",2*8500+2*3000==23000),("Uang Rp20.000 cukup untuk 1 nasi kuning, 2 es teh, dan 4 gorengan.",8500+6000+6000<=20000),("Harga 2 gorengan sama dengan harga 1 es teh.",2*1500==3000)],
 "2 × 8.500 + 2 × 3.000 = 17.000 + 6.000 = 23.000 (benar). 8.500 + 6.000 + 6.000 = 20.500, lebih dari 20.000 (salah). 2 × 1.500 = 3.000 (benar).\n**Trik:** hitung total tiap jenis dulu, baru jumlahkan.")
p.PG(G,1,"Layang-layang Putu berbentuk segi empat. Keempat sisinya sama panjang. Sudut yang berhadapan sama besar, tetapi tidak ada sudut siku-siku. Bangun datar yang sesuai adalah ….","belah ketupat",["persegi","persegi panjang","trapesium"],
 "Empat sisi sama panjang dimiliki persegi dan belah ketupat. Karena sudutnya tidak siku-siku, bangun itu belah ketupat.\n**Trik:** gunakan satu ciri untuk mencoret pilihan, lalu lanjut ke ciri berikutnya.")
p.PG(G,2,"Pada sebuah dadu, jumlah titik pada dua sisi yang berhadapan selalu 7. Sisi atas dadu menunjukkan 2 titik dan sisi depannya 3 titik. Jumlah titik pada sisi bawah dan sisi belakang adalah ….","9",["5","7","12"],
 "Sisi bawah berhadapan dengan sisi atas: 7 − 2 = 5. Sisi belakang berhadapan dengan sisi depan: 7 − 3 = 4. Jumlahnya 5 + 4 = 9.\n5 baru sisi atas dan depan, atau sisi bawah saja.\n**Trik:** pasangkan dulu sisi yang berhadapan: atas–bawah, depan–belakang.",(7-2)+(7-3)==9)
g='<polygon points="90,30 330,30 270,150 30,150" fill="#93C5FD" fill-opacity=".45" stroke="currentColor" stroke-width="2"/><line x1="90" y1="30" x2="90" y2="150" stroke="currentColor" stroke-dasharray="5 4"/><rect x="90" y="140" width="10" height="10" fill="none" stroke="currentColor"/>'+T(150,170,"15 m")+T(98,95,"8 m","start")+T(50,86,"9 m","end")
p.PG(G,2,"Taman desa berbentuk jajargenjang seperti gambar. Luas taman itu adalah … m².","120",["135","60","48"],
 "Luas jajargenjang = alas × tinggi = 15 × 8 = 120 m².\n135 salah karena memakai sisi miring 9 m. 60 salah karena dibagi 2 seperti segitiga.\n**Trik:** tinggi selalu tegak lurus dengan alas.",15*8==120,fig("Taman desa","0 0 360 180","Jajargenjang dengan alas 15 m, tinggi 8 m, dan sisi miring 9 m",g))
p.KT(G,3,"Kebun Pak Nyoman berbentuk persegi panjang berukuran 20 m × 12 m. Di dalamnya ada kolam berbentuk persegi dengan panjang sisi 5 m.\n"+BS,
 [("Luas seluruh kebun 240 m².",20*12==240),("Luas kebun di luar kolam 215 m².",240-25==215),("Keliling kebun 32 m.",2*(20+12)==32)],
 "Luas kebun 20 × 12 = 240 m² (benar). Luas kolam 5 × 5 = 25 m², sisanya 240 − 25 = 215 m² (benar). Keliling 2 × (20 + 12) = 64 m, bukan 32 m (salah).\n**Trik:** keliling persegi panjang menghitung dua panjang dan dua lebar.")
p.PG(G,1,"Kereta berangkat pukul 09.35 dan tiba pukul 13.10. Lama perjalanan kereta itu adalah ….","3 jam 35 menit",["4 jam 25 menit","3 jam 25 menit","4 jam 35 menit"],
 "Dari 09.35 ke 12.35 ada 3 jam. Dari 12.35 ke 13.10 ada 35 menit. Jadi 3 jam 35 menit.\n4 jam 25 menit salah karena menghitung 13 − 9 dan 35 − 10 terpisah.\n**Trik:** maju per jam dulu, sisanya dihitung dalam menit.",(13*60+10)-(9*60+35)==3*60+35)
g='<polygon points="60,160 300,160 60,20" fill="#F472B6" fill-opacity=".3" stroke="currentColor" stroke-width="2"/><rect x="60" y="146" width="14" height="14" fill="none" stroke="currentColor"/>'+T(252,153,"35°","end")+T(74,66,"?","start",15)
p.PG(G,1,"Penyangga rak berbentuk segitiga siku-siku seperti gambar. Besar sudut yang bertanda tanya adalah ….","55°",["65°","125°","145°"],
 "Jumlah sudut segitiga 180°. Sudut siku-siku 90°, jadi 180° − 90° − 35° = 55°.\n145° salah karena sudut siku-siku belum dikurangkan.\n**Trik:** pada segitiga siku-siku, dua sudut lainnya berjumlah 90°.",180-90-35==55,fig("Penyangga rak (tidak berskala)","0 0 360 175","Segitiga siku-siku dengan satu sudut 35 derajat dan satu sudut ditanyakan",g))
p.PG(G,2,"Bus wisata melaju dengan kecepatan rata-rata 72 km/jam selama 1 jam 15 menit. Jarak yang ditempuh bus adalah … km.","90",["72","87","108"],
 "1 jam 15 menit = 1 1/4 jam. Jarak = 72 × 1 1/4 = 72 + 18 = 90 km.\n87 salah karena 72 langsung ditambah 15.\n**Trik:** 15 menit = 1/4 jam, jadi tambah seperempat dari 72.",72*F(5,4)==90)
p.PG(G,1,"Ibu mencampur 3,5 liter air dengan 750 ml sirup. Volume campuran seluruhnya adalah … ml.","4.250",["1.100","3.575","4.150"],
 "3,5 liter = 3.500 ml. Lalu 3.500 + 750 = 4.250 ml.\n1.100 salah karena 3,5 liter dianggap 350 ml.\n**Trik:** 1 liter = 1.000 ml, jadi dari liter ke ml dikali 1.000.",3500+750==4250)
p.MC(G,2,"Berat sekarung kecil kopi adalah 2,4 kg.\nPilih **semua** ukuran yang sama dengan 2,4 kg!",[("2.400 g",True),("24 hg",24*100==2400),("240 dag",240*10==2400),("24 g",24==2400),("2 kg 40 g",2040==2400)],
 "1 kg = 10 hg = 100 dag = 1.000 g. Jadi 2,4 kg = 24 hg = 240 dag = 2.400 g (benar). 24 g jauh lebih ringan (salah). 2 kg 40 g = 2.040 g (salah).\n**Trik:** turun satu tangga satuan berarti dikali 10.")
p.MC(G,2,"Bak mandi berbentuk balok berukuran 80 cm × 50 cm × 60 cm (panjang × lebar × tinggi). Bak itu terisi air 3/4 bagian.\n"+PL,
 [("Bak penuh menampung 240 liter air.",80*50*60==240000),("Air di dalam bak 180 liter.",240*F(3,4)==180),("Tinggi air di dalam bak 40 cm.",60*F(3,4)==40),("Agar penuh, perlu ditambah 60 liter air.",240-180==60)],
 "Volume 80 × 50 × 60 = 240.000 cm³ = 240 liter (benar). 3/4 × 240 = 180 liter (benar). Tinggi air 3/4 × 60 = 45 cm, bukan 40 cm (salah). 240 − 180 = 60 liter (benar).\n**Trik:** 1.000 cm³ = 1 liter.")
g='<rect x="50" y="90" width="250" height="50" fill="#93C5FD" fill-opacity=".45" stroke="currentColor" stroke-width="2"/><rect x="125" y="40" width="100" height="50" fill="#F59E0B" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>'+T(175,158,"10 dm")+T(175,32,"4 dm")+T(306,119,"2 dm","start")+T(231,69,"2 dm","start")
p.KT(G,3,"Podium lomba disusun dari dua balok yang ditumpuk. Gambar menunjukkan podium dari depan. Lebar kedua balok ke belakang sama, yaitu 4 dm.\n"+BS,
 [("Volume podium seluruhnya 112 dm³.",10*4*2+4*4*2==112),("Volume balok bawah dua setengah kali volume balok atas.",80==F(5,2)*32),("Tinggi podium seluruhnya 5 dm.",2+2==5)],
 "Balok bawah 10 × 4 × 2 = 80 dm³. Balok atas 4 × 4 × 2 = 32 dm³. Jumlahnya 112 dm³ (benar). 80 : 32 = 2,5 (benar). Tingginya 2 + 2 = 4 dm (salah).\n**Trik:** hitung volume tiap balok, baru jumlahkan.",gbr=fig("Podium dilihat dari depan","0 0 360 170","Balok bawah panjang 10 dm tinggi 2 dm, balok atas panjang 4 dm tinggi 2 dm",g))
v=[15,20,10,25,30,20]; p.st="<p>Siswa SD Tunas Hijau mengumpulkan botol plastik selama satu bulan. Hasilnya disajikan pada diagram berikut.</p>"+batang("Botol plastik yang dikumpulkan (kg)",["Kelas 1","Kelas 2","Kelas 3","Kelas 4","Kelas 5","Kelas 6"],v,5,"kg")
p.PG(D,1,"Selisih hasil terbanyak dan hasil paling sedikit adalah … kg.","20",["10","15","25"],
 "Terbanyak kelas 5 (30 kg). Paling sedikit kelas 3 (10 kg). Selisihnya 30 − 10 = 20 kg.\n**Trik:** cari batang tertinggi dan terendah, lalu kurangkan.",max(v)-min(v)==20)
p.MC(D,2,"Pilih **semua** pernyataan yang benar berdasarkan diagram!",[("Jumlah botol plastik seluruhnya 120 kg.",sum(v)==120),("Hasil kelas 5 tiga kali hasil kelas 3.",v[4]==3*v[2]),("Hasil kelas 4 lebih banyak daripada hasil kelas 5.",v[3]>v[4]),("Hasil kelas 2 sama dengan hasil kelas 6.",v[1]==v[5])],
 "15 + 20 + 10 + 25 + 30 + 20 = 120 kg (benar). 30 = 3 × 10 (benar). Kelas 4 mengumpulkan 25 kg, kurang dari 30 kg (salah). Kelas 2 dan kelas 6 sama-sama 20 kg (benar).\n**Trik:** tulis angka di atas setiap batang dulu.")
p.KT(D,3,"Tentukan Benar atau Salah setiap pernyataan berdasarkan diagram!",[("Kelas 4 sampai 6 mengumpulkan 30 kg lebih banyak daripada kelas 1 sampai 3.",sum(v[3:])-sum(v[:3])==30),("Hasil kelas 5 adalah 25% dari hasil seluruhnya.",F(v[4],sum(v))==F(1,4)),("Jika kelas 3 menambah 10 kg, hasilnya sama dengan hasil kelas 4.",v[2]+10==v[3])],
 "Kelas 4–6: 25 + 30 + 20 = 75 kg. Kelas 1–3: 15 + 20 + 10 = 45 kg. Selisihnya 30 kg (benar). 30 dari 120 = 1/4 = 25% (benar). 10 + 10 = 20 kg, sedangkan kelas 4 mengumpulkan 25 kg (salah).\n**Trik:** 25% sama dengan seperempat.")
s=[3,4.5,2,5]; w=[int(x*8) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak pohon yang ditanam empat dusun.</p>"+pikto("Pohon yang ditanam",["Dusun Asri","Dusun Bumi","Dusun Cemara","Dusun Damai"],s,8,"pohon")
p.PG(D,1,"Banyak pohon yang ditanam Dusun Bumi adalah … pohon.","36",["32","40","4,5"],
 "Dusun Bumi mempunyai 4 simbol utuh dan 1 setengah simbol: 4 × 8 + 4 = 36 pohon.\n32 salah karena setengah simbol tidak dihitung.\n**Trik:** baca keterangan nilai satu simbol sebelum menghitung.",w[1]==36)
p.MC(D,2,"Pilih **semua** pernyataan yang benar berdasarkan piktogram!",[("Jumlah pohon yang ditanam empat dusun 116 pohon.",sum(w)==116),("Dusun Damai menanam 16 pohon lebih banyak daripada Dusun Asri.",w[3]-w[0]==16),("Dusun Cemara menanam setengah dari pohon Dusun Asri.",2*w[2]==w[0]),("Pohon Dusun Asri dan Dusun Cemara digabung sama banyak dengan pohon Dusun Damai.",w[0]+w[2]==w[3])],
 "Asri 24, Bumi 36, Cemara 16, Damai 40. Jumlahnya 116 (benar). 40 − 24 = 16 (benar). Setengah dari 24 adalah 12, bukan 16 (salah). 24 + 16 = 40 (benar).\n**Trik:** ubah setiap baris menjadi angka sekali saja.")
u,f=[33,34,35,36,37],[4,7,9,6,4]; p.st="<p>Bu Guru mendata ukuran sepatu 30 siswa kelas 6.</p>"+tabel("Ukuran sepatu siswa kelas 6",["Ukuran sepatu","Banyak siswa"],list(zip(u,f)),[40,200])
p.PG(D,2,"Banyak siswa yang ukuran sepatunya **paling besar 35** adalah … siswa.","20",["9","11","19"],
 "\"Paling besar 35\" berarti ukuran 33, 34, dan 35. Banyaknya 4 + 7 + 9 = 20 siswa.\n11 salah karena ukuran 35 belum dihitung. 19 adalah siswa dengan ukuran 35 atau lebih.\n**Trik:** ubah \"paling besar 35\" menjadi \"35 atau kurang\".",sum(f[:3])==20 and sum(f)==30 and sum(f[2:])==19)
p.KT(D,3,"Tentukan Benar atau Salah setiap pernyataan berdasarkan tabel!",[("Ukuran sepatu yang paling banyak dipakai siswa adalah 35.",f.index(max(f))==2),("Siswa dengan ukuran sepatu 35 ada 30% dari seluruh siswa.",F(9,30)==F(3,10)),("Setengah dari seluruh siswa memakai sepatu ukuran 36 atau lebih.",sum(f[3:])==15)],
 "Banyak siswa terbesar adalah 9, yaitu ukuran 35 (benar). 9 dari 30 = 3/10 = 30% (benar). Ukuran 36 dan 37: 6 + 4 = 10 siswa, sedangkan setengah dari 30 adalah 15 (salah).\n**Trik:** bandingkan dengan jumlah seluruh siswa, bukan dengan satu baris saja.")
# ===================== PAKET 5 =====================
m5=p=Paket("matematika-5","Matematika")
p.PG(B,1,"Urutan bilangan berikut dari yang **terbesar** adalah ….\n0,45; 1/2; 48%; 2/5","1/2; 48%; 0,45; 2/5",["48%; 1/2; 0,45; 2/5","2/5; 0,45; 48%; 1/2","1/2; 0,45; 48%; 2/5"],
 "Ubah ke persen: 0,45 = 45%; 1/2 = 50%; 2/5 = 40%. Dari terbesar: 50% → 48% → 45% → 40%.\n**Trik:** perhatikan kata \"terbesar\" agar urutannya tidak terbalik.",F(1,2)>F(48,100)>F(45,100)>F(2,5))
g='<line x1="20" y1="40" x2="350" y2="40" stroke="currentColor" stroke-width="2"/>'+"".join(f'<line x1="{30+38*i}" y1="33" x2="{30+38*i}" y2="47" stroke="currentColor" stroke-width="2"/>' for i in range(9))+T(30,64,"0")+T(334,64,"1")+f'<circle cx="{30+38*5}" cy="40" r="6" fill="#DC2626"/>'+T(30+38*5,24,"Q",w="b")
p.PG(B,1,"Jarak 0 sampai 1 pada garis bilangan dibagi menjadi bagian yang sama besar. Titik Q menunjukkan bilangan ….","5/8",["5/9","6/9","4/8"],
 "Dari 0 sampai 1 ada 8 ruas, jadi setiap ruas 1/8. Titik Q berada di akhir ruas ke-5, jadi Q = 5/8.\n6/9 salah karena yang dihitung garis tegaknya, bukan ruasnya.\n**Trik:** hitung ruas (jarak), bukan garis.",True,fig("Garis bilangan","0 0 370 72","Garis bilangan 0 sampai 1 dibagi 8 ruas sama besar; titik Q di garis bagi ke-5",g))
p.PG(B,1,"Hasil dari 1 2/3 + 3/4 adalah ….","2 5/12",["1 5/7","1 5/12","2 1/12"],
 "1 2/3 = 20/12 dan 3/4 = 9/12. Jumlahnya 29/12 = 2 5/12.\n1 5/7 salah karena pembilang dan penyebut dijumlahkan langsung.\n**Trik:** samakan penyebut dulu, baru jumlahkan pembilangnya.",F(5,3)+F(3,4)==F(29,12))
p.PG(B,2,"Pedagang menerima 15 karung jeruk. Setiap karung berisi 48 jeruk. Sebanyak 35 jeruk busuk dibuang. Sisanya dimasukkan sama banyak ke dalam 5 keranjang. Isi setiap keranjang adalah … jeruk.","137",["144","151","685"],
 "15 × 48 = 720 jeruk. 720 − 35 = 685 jeruk. 685 : 5 = 137 jeruk.\n144 salah karena jeruk busuk belum dikurangkan. 685 belum dibagi 5.\n**Trik:** kerjakan sesuai urutan cerita: kali, kurang, lalu bagi.",(15*48-35)/5==137 and 720/5==144 and (720+35)/5==151)
p.PG(B,2,"Panitia pasar malam menyiapkan 60 kursi. Sebanyak 7/10 kursi sudah terisi. Banyak kursi yang sudah terisi adalah … kursi.","42",["6","18","53"],
 "7/10 × 60 = (60 : 10) × 7 = 6 × 7 = 42 kursi.\n18 adalah kursi yang masih kosong.\n**Trik:** cek yang ditanya: kursi terisi atau kursi kosong.",F(7,10)*60==42)
p.PG(B,2,"Pita sepanjang 5/6 m dipotong menjadi 5 bagian sama panjang. Panjang setiap potong adalah … m.","1/6",["25/6","1/5","5/11"],
 "5/6 : 5 = 5/6 × 1/5 = 5/30 = 1/6 m.\n25/6 salah karena dikalikan 5.\n**Trik:** 5/6 berarti lima buah 1/6, jadi dibagi 5 hasilnya satu buah 1/6.",F(5,6)/5==F(1,6))
p.PG(B,2,"Dari 60 siswa, 45 siswa mengikuti wisata ke pantai. Persentase siswa yang mengikuti wisata adalah ….","75%",["15%","45%","80%"],
 "45/60 = 3/4 = 75%.\n45% salah karena banyak siswa langsung diberi tanda persen. 15 adalah banyak siswa yang tidak ikut.\n**Trik:** sederhanakan pecahannya dulu, lalu ubah ke persen.",F(45,60)==F(3,4))
p.PG(B,2,"Rudi mempunyai dua tali, masing-masing 45 cm dan 60 cm. Kedua tali dipotong menjadi bagian yang sama panjang tanpa sisa. Panjang terbesar setiap potong adalah … cm.","15",["5","12","30"],
 "Faktor persekutuan terbesar dari 45 dan 60 adalah 15.\n5 dapat membagi keduanya, tetapi bukan yang terbesar. 30 tidak dapat membagi 45.\n**Trik:** \"terpanjang tanpa sisa\" berarti FPB.",max(i for i in range(1,46) if 45%i==0 and 60%i==0)==15)
p.MC(B,3,"Ayu datang ke taman baca setiap 6 hari. Beni datang setiap 8 hari. Pada tanggal 1 Maret keduanya bertemu di sana.\n"+PL,
 [("Mereka bertemu lagi pada tanggal 25 Maret.",1+24==25),("Mereka bertemu setiap 14 hari.",24==14),("Setelah 1 Maret, Ayu datang 4 kali sampai tanggal 25 Maret.",24//6==4),("Setelah 1 Maret, Beni datang 3 kali sampai tanggal 25 Maret.",24//8==3)],
 "KPK dari 6 dan 8 adalah 24. Jadi mereka bertemu lagi 24 hari kemudian: 25 Maret (benar), bukan setiap 14 hari (salah). Ayu datang tanggal 7, 13, 19, dan 25: 4 kali (benar). Beni datang tanggal 9, 17, dan 25: 3 kali (benar).\n**Trik:** tuliskan tanggalnya satu per satu untuk memeriksa.")
p.MC(B,1,"Pilih **semua** bilangan yang nilainya **kurang dari** 1/2!",[("3/8",F(3,8)<F(1,2)),("0,6",F(6,10)<F(1,2)),("45%",True),("5/9",F(5,9)<F(1,2)),("2/5",F(2,5)<F(1,2))],
 "3/8 kurang dari 4/8 (benar). 45% kurang dari 50% (benar). 2/5 = 0,4 (benar). 0,6 dan 5/9 lebih dari setengah (salah).\n**Trik:** pecahan kurang dari 1/2 jika pembilangnya kurang dari setengah penyebut.")
p.KT(B,3,"Tiga siswa membandingkan 3/5 dan 2/3.\nAni: \"3/5 lebih besar, karena 5 lebih besar daripada 3.\"\nBudi: \"2/3 lebih besar, karena 9/15 kurang dari 10/15.\"\nCici: \"Selisih kedua pecahan itu 1/15.\"\n"+BS,
 [("Pendapat Ani benar.",F(3,5)>F(2,3)),("Pendapat Budi benar.",F(3,5)==F(9,15) and F(2,3)==F(10,15) and F(9,15)<F(10,15)),("Pendapat Cici benar.",F(2,3)-F(3,5)==F(1,15))],
 "Samakan penyebut: 3/5 = 9/15 dan 2/3 = 10/15. Jadi 2/3 lebih besar: Ani salah dan Budi benar. Selisihnya 10/15 − 9/15 = 1/15: Cici benar.\n**Trik:** jangan membandingkan penyebutnya saja.")
p.KT(B,3,"Harga tiket masuk pantai Rp40.000. Anak-anak mendapat diskon 25%.\n"+BS,
 [("Harga tiket anak Rp30.000.",40000*3//4==30000),("Diskon 25% sama dengan potongan 1/3 harga.",F(1,4)==F(1,3)),("Dua orang dewasa dan dua anak membayar Rp140.000.",2*40000+2*30000==140000)],
 "Diskon 25% × 40.000 = 10.000, jadi tiket anak Rp30.000 (benar). 25% = 1/4, bukan 1/3 (salah). 2 × 40.000 + 2 × 30.000 = 140.000 (benar).\n**Trik:** 25% = 1/4, 50% = 1/2, 75% = 3/4.")
p.PG(G,1,"Kertas berbentuk persegi panjang dipotong lurus dari satu sudut ke sudut di hadapannya. Potongan yang diperoleh berbentuk dua ….","segitiga siku-siku",["segitiga sama sisi","persegi","trapesium"],
 "Setiap potongan memiliki satu sudut siku-siku dari persegi panjang. Jadi terbentuk dua segitiga siku-siku.\n**Trik:** buktikan dengan selembar kertas dan gunting.")
p.PG(G,2,"Kotak-kotak kubus ditumpuk di gudang. Lapisan bawah terdiri atas 4 baris, setiap baris berisi 3 kubus. Lapisan atas terdiri atas 2 baris berisi 3 kubus, tepat di atas lapisan bawah. Jika dilihat dari **atas**, banyak persegi yang tampak adalah ….","12",["6","10","18"],
 "Dari atas, kubus lapisan atas menutupi kubus di bawahnya. Yang tampak tetap 4 × 3 = 12 persegi.\n18 adalah banyak semua kubus (12 + 6).\n**Trik:** tampak atas hanya bergantung pada luas alas susunan.",4*3==12)
g='<rect x="100" y="80" width="120" height="120" fill="#93C5FD" fill-opacity=".45" stroke="currentColor" stroke-width="2"/><polygon points="100,80 220,80 160,10" fill="#F59E0B" fill-opacity=".35" stroke="currentColor" stroke-width="2"/><line x1="160" y1="10" x2="160" y2="80" stroke="currentColor" stroke-dasharray="5 4"/>'+T(160,216,"6 m")+T(94,144,"6 m","end")+T(166,56,"4 m","start")
p.PG(G,2,"Dinding depan pondok terdiri atas persegi dan segitiga seperti gambar. Luas dinding itu adalah … m².","48",["36","60","40"],
 "Luas persegi 6 × 6 = 36 m². Luas segitiga 6 × 4 : 2 = 12 m². Jumlahnya 36 + 12 = 48 m².\n60 salah karena luas segitiga lupa dibagi 2.\n**Trik:** pisahkan bangun gabungan menjadi bangun yang kamu kenal.",36+6*4//2==48 and 36+24==60,fig("Dinding depan pondok","0 0 320 222","Persegi dengan sisi 6 m dan segitiga di atasnya setinggi 4 m",g))
p.KT(G,3,"Perhatikan sudut terkecil yang dibentuk jarum jam dan jarum menit.\n"+BS,
 [("Pada pukul 03.00, sudutnya 90°.",3*30==90),("Pada pukul 06.00, sudutnya termasuk sudut lancip.",6*30<90),("Pada pukul 09.00, sudutnya sama besar dengan sudut pada pukul 03.00.",(12-9)*30==3*30)],
 "Jarak antarangka 30°. Pukul 03.00: 3 × 30° = 90° (benar). Pukul 06.00: 6 × 30° = 180°, yaitu sudut lurus (salah). Pukul 09.00: jarak terdekat ke angka 12 ada 3 angka, jadi 90° (benar).\n**Trik:** hitung jarak angka lewat sisi yang lebih dekat.")
p.PG(G,1,"Rombongan berangkat pukul 07.50. Perjalanan ke kebun teh memakan waktu 2 jam 45 menit. Rombongan tiba pukul ….","10.35",["09.95","10.25","11.35"],
 "07.50 + 2 jam = 09.50. Lalu 09.50 + 45 menit = 10.35.\n09.95 salah karena 1 jam hanya 60 menit.\n**Trik:** 45 menit = 10 menit sampai 10.00, lalu tambah 35 menit.",7*60+50+165==10*60+35)
g='<line x1="30" y1="130" x2="330" y2="130" stroke="currentColor" stroke-width="2"/><line x1="180" y1="130" x2="246" y2="20" stroke="currentColor" stroke-width="2"/><circle cx="180" cy="130" r="4" fill="currentColor"/>'+T(150,112,"118°")+T(222,120,"?","middle",15)
g=g.replace('x2="246" y2="20"','x2="239" y2="19"')
p.PG(G,1,"Tangga disandarkan sehingga membentuk dua sudut pada garis lurus seperti gambar. Besar sudut yang bertanda tanya adalah ….","62°",["28°","72°","118°"],
 "Dua sudut pada garis lurus berjumlah 180°. Jadi 180° − 118° = 62°.\n**Trik:** garis lurus 180°, sudut siku-siku 90°.",180-118==62,fig("Dua sudut pada garis lurus","0 0 360 145","Garis lurus dengan satu garis miring; satu sudut 118 derajat dan sudut di sebelahnya ditanyakan",g))
p.PG(G,2,"Jarak kota ke pantai 150 km. Mobil melaju dengan kecepatan rata-rata 60 km/jam. Lama perjalanan mobil itu adalah ….","2 jam 30 menit",["2 jam 5 menit","2 jam 50 menit","3 jam 30 menit"],
 "Waktu = jarak : kecepatan = 150 : 60 = 2,5 jam = 2 jam 30 menit.\n2 jam 5 menit salah karena 0,5 jam dianggap 5 menit.\n**Trik:** 0,5 jam = 30 menit.",F(150,60)==F(5,2))
p.PG(G,1,"Dimas berjalan sejauh 1,2 km, lalu berlari sejauh 35 dam. Jarak seluruhnya adalah … m.","1.550",["1.235","4.700","470"],
 "1,2 km = 1.200 m. 35 dam = 350 m. Jumlahnya 1.550 m.\n1.235 salah karena 35 dam dianggap 35 m. 4.700 salah karena 35 dam dianggap 3.500 m.\n**Trik:** 1 dam = 10 m.",1200+350==1550)
p.MC(G,2,"Film anak diputar selama 2 jam 30 menit.\nPilih **semua** ukuran waktu yang sama!",[("150 menit",2*60+30==150),("230 menit",230==150),("2,5 jam",True),("9.000 detik",150*60==9000)],
 "2 jam 30 menit = 120 + 30 = 150 menit (benar), bukan 230 menit (salah). 30 menit = 0,5 jam, jadi 2,5 jam (benar). 150 × 60 = 9.000 detik (benar).\n**Trik:** 1 jam = 60 menit, jangan digabung seperti angka biasa.")
p.MC(G,3,"Sebuah kotak berbentuk kubus dengan panjang rusuk 20 cm.\n"+PL,[("Volume kotak 8.000 cm³.",20**3==8000),("Volume kotak sama dengan 8 liter.",8000//1000==8),("Jika panjang rusuknya dua kali lipat, volumenya dua kali lipat.",40**3==2*20**3),("Empat kotak dapat mengisi penuh peti berukuran 40 cm × 40 cm × 20 cm.",4*8000==40*40*20)],
 "20 × 20 × 20 = 8.000 cm³ (benar) = 8 liter (benar). Rusuk 40 cm: volumenya 64.000 cm³, delapan kali lipat (salah). Peti 40 × 40 × 20 = 32.000 cm³ = 4 kotak, tersusun 2 × 2 (benar).\n**Trik:** rusuk dua kali lipat membuat volume 2 × 2 × 2 = 8 kali lipat.")
p.KT(G,3,"Lapangan bulu tangkis mini berbentuk persegi panjang. Kelilingnya 50 m dan lebarnya 10 m.\n"+BS,[("Panjang lapangan 15 m.",(50-2*10)/2==15),("Luas lapangan 150 m².",15*10==150),("Persegi dengan keliling yang sama mempunyai panjang sisi 12 m.",50/4==12)],
 "Panjang + lebar = 50 : 2 = 25 m, jadi panjangnya 25 − 10 = 15 m (benar). Luas 15 × 10 = 150 m² (benar). Sisi persegi 50 : 4 = 12,5 m, bukan 12 m (salah).\n**Trik:** setengah keliling = panjang + lebar.")
v=[80,60,100,40,120]; p.st="<p>Diagram berikut menunjukkan banyak tiket pasar malam yang terjual dalam lima hari.</p>"+batang("Tiket pasar malam yang terjual (lembar)",["Senin","Selasa","Rabu","Kamis","Jumat"],v,20,"lembar")
p.PG(D,1,"Tiket yang terjual hari Rabu lebih banyak … lembar daripada hari Kamis.","60",["40","20","140"],
 "Rabu 100 lembar dan Kamis 40 lembar. Selisihnya 100 − 40 = 60 lembar.\n140 adalah jumlahnya, bukan selisihnya.\n**Trik:** \"lebih banyak … daripada\" berarti dikurangkan.",v[2]-v[3]==60)
p.MC(D,2,"Pilih **semua** pernyataan yang benar berdasarkan diagram!",[("Jumlah tiket yang terjual lima hari 400 lembar.",sum(v)==400),("Tiket hari Selasa setengah dari tiket hari Jumat.",2*v[1]==v[4]),("Tiket hari Senin dan Kamis digabung lebih banyak daripada tiket hari Jumat.",v[0]+v[3]>v[4]),("Tiket hari Jumat 30% dari jumlah seluruh tiket.",F(v[4],sum(v))==F(3,10))],
 "80 + 60 + 100 + 40 + 120 = 400 (benar). 60 adalah setengah dari 120 (benar). 80 + 40 = 120, sama banyak dengan Jumat, bukan lebih banyak (salah). 120 dari 400 = 30/100 = 30% (benar).\n**Trik:** bedakan \"lebih banyak\" dengan \"sama banyak\".")
p.KT(D,3,"Tentukan Benar atau Salah setiap pernyataan berdasarkan diagram!",[("Kenaikan penjualan terbesar terjadi dari Kamis ke Jumat.",max(range(4),key=lambda i:v[i+1]-v[i])==3),("Tiket yang terjual Senin sampai Rabu lebih sedikit daripada Kamis dan Jumat.",sum(v[:3])<sum(v[3:])),("Jika harga tiket Rp5.000, uang penjualan hari Rabu Rp500.000.",v[2]*5000==500000)],
 "Kamis ke Jumat naik 80, sedangkan Selasa ke Rabu naik 40 (benar). Senin–Rabu 240 lembar, Kamis–Jumat 160 lembar (salah). 100 × Rp5.000 = Rp500.000 (benar).\n**Trik:** hitung selisih setiap dua hari yang berurutan.")
J=["Cerita","Sains","Sejarah","Komik"]; P_=[12,9,5,14]; L_=[8,11,7,16]
p.st="<p>Tabel berikut menunjukkan banyak buku yang dipinjam siswa kelas 6 selama satu pekan.</p>"+tabel("Buku yang dipinjam siswa kelas 6",["Jenis buku","Perempuan","Laki-laki"],list(zip(J,P_,L_)),[14,130,240])
p.PG(D,1,"Banyak buku sains yang dipinjam seluruhnya adalah … buku.","20",["9","11","2"],
 "Buku sains dipinjam 9 siswa perempuan dan 11 siswa laki-laki: 9 + 11 = 20 buku.\n2 adalah selisihnya.\n**Trik:** \"seluruhnya\" berarti jumlahkan satu baris penuh.",P_[1]+L_[1]==20)
p.MC(D,2,"Pilih **semua** pernyataan yang benar berdasarkan tabel!",[("Buku yang paling banyak dipinjam adalah komik.",max(range(4),key=lambda i:P_[i]+L_[i])==3),("Jumlah semua buku yang dipinjam 82 buku.",sum(P_+L_)==82),("Buku sejarah lebih banyak dipinjam siswa perempuan.",P_[2]>L_[2]),("Hanya pada buku cerita, siswa perempuan meminjam lebih banyak.",[a>b for a,b in zip(P_,L_)]==[True,False,False,False])],
 "Komik 14 + 16 = 30 buku, paling banyak (benar). Perempuan 40 buku dan laki-laki 42 buku, jumlahnya 82 (benar). Buku sejarah: perempuan 5, laki-laki 7 (salah). Hanya buku cerita yang lebih banyak dipinjam perempuan, 12 banding 8 (benar).\n**Trik:** tambahkan kolom \"jumlah\" di kertas buram.")
s=[2.5,4,3,1.5]; w=[int(x*12) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak es krim yang terjual di empat stan.</p>"+pikto("Es krim yang terjual",["Stan Anggrek","Stan Bakung","Stan Cempaka","Stan Dahlia"],s,12,"es krim")
p.PG(D,2,"Selisih es krim yang terjual di Stan Bakung dan Stan Dahlia adalah … es krim.","30",["2,5","24","36"],
 "Stan Bakung 4 × 12 = 48. Stan Dahlia 12 + 6 = 18. Selisihnya 48 − 18 = 30 es krim.\n2,5 adalah selisih simbolnya, belum dikali 12.\n**Trik:** setengah simbol bernilai 12 : 2 = 6.",w[1]-w[3]==30)
p.KT(D,3,"Tentukan Benar atau Salah setiap pernyataan berdasarkan piktogram!",[("Es krim yang terjual di keempat stan 132 buah.",sum(w)==132),("Stan Anggrek menjual lebih banyak daripada Stan Cempaka.",w[0]>w[2]),("Stan Cempaka menjual dua kali penjualan Stan Dahlia.",w[2]==2*w[3])],
 "Anggrek 30, Bakung 48, Cempaka 36, Dahlia 18. Jumlahnya 132 (benar). 30 kurang dari 36 (salah). 36 = 2 × 18 (benar).\n**Trik:** hitung dulu semua simbol: 11 simbol × 12 = 132.")

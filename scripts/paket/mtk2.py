from alat import *
B,G,D="Bilangan","Geometri dan Pengukuran","Data"
BS="Tentukan Benar atau Salah setiap pernyataan!"
PL="Pilih **semua** pernyataan yang benar!"
DB="Pilih **semua** pernyataan yang benar berdasarkan diagram!"
DS="Tentukan Benar atau Salah setiap pernyataan berdasarkan diagram!"
TB="Pilih **semua** pernyataan yang benar berdasarkan tabel!"
TS="Tentukan Benar atau Salah setiap pernyataan berdasarkan tabel!"
PB="Pilih **semua** pernyataan yang benar berdasarkan piktogram!"
PS="Tentukan Benar atau Salah setiap pernyataan berdasarkan piktogram!"
def kotak(x,y,w,h,f="#93C5FD"): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>'
def poli(t,f="#93C5FD"): return f'<polygon points="{t}" fill="{f}" fill-opacity=".45" stroke="currentColor" stroke-width="2"/>'
def garis(a,b,c,d,w=2,x=""): return f'<line x1="{a}" y1="{b}" x2="{c}" y2="{d}" stroke="currentColor" stroke-width="{w}"{x}/>'
def petak(baris,kol,isi,cap,aria,s=40):
    return fig(cap,f"0 0 {kol*s+40} {baris*s+20}",aria,"".join(f'<rect x="{20+s*(i%kol)}" y="{10+s*(i//kol)}" width="{s}" height="{s}" fill="{"#F59E0B" if i<isi else "none"}" fill-opacity=".7" stroke="currentColor"/>' for i in range(baris*kol)))
def grsbil(n,k,nama):
    s=320/n; return fig("Garis bilangan","0 0 370 72",f"Garis bilangan 0 sampai 1 dibagi {n} ruas sama besar; titik {nama} di garis bagi ke-{k}",garis(15,40,360,40)+"".join(garis(round(25+s*i,1),33,round(25+s*i,1),47) for i in range(n+1))+T(25,64,"0")+T(345,64,"1")+f'<circle cx="{round(25+s*k,1)}" cy="40" r="6" fill="#DC2626"/>'+T(round(25+s*k,1),24,nama,w="b"))
def fpb(a,b):
    while b: a,b=b,a%b
    return a
def kpk(a,b): return a*b//fpb(a,b)
# ===================== PAKET 6 =====================
m6=p=Paket("matematika-6","Matematika")
p.PG(B,1,"Urutan bilangan berikut dari yang **terkecil** adalah ….\n0,3; 1/4; 28%; 2/5","1/4; 28%; 0,3; 2/5",["0,3; 28%; 1/4; 2/5","1/4; 0,3; 28%; 2/5","2/5; 0,3; 28%; 1/4"],
 "Ubah ke persen: 0,3 = 30%; 1/4 = 25%; 2/5 = 40%. Dari terkecil: 25% → 28% → 30% → 40%.\n**Trik:** 0,3 sama dengan 0,30, jadi 30%, bukan 3%.",F(1,4)<F(28,100)<F(3,10)<F(2,5))
p.PG(B,1,"Petak kebun Bu Marni dibagi menjadi kotak yang sama besar. Kotak berwarna sudah ditanami bayam. Pecahan paling sederhana untuk bagian yang sudah ditanami adalah ….","3/4",["9/3","2/3","1/4"],
 "Ada 12 kotak dan 9 kotak berwarna: 9/12. Bagi pembilang dan penyebut dengan 3, hasilnya 3/4.\n1/4 adalah bagian yang belum ditanami.\n**Trik:** cek dari bagian kosongnya: 3 dari 12 = 1/4, jadi sisanya 3/4.",F(9,12)==F(3,4),petak(3,4,9,"Petak kebun","Kebun dibagi 12 kotak sama besar, 9 kotak berwarna"))
p.PG(B,1,"Hasil dari 3 1/3 − 1 1/2 adalah ….","1 5/6",["2 1/6","1 1/6","2 5/6"],
 "3 1/3 = 20/6 dan 1 1/2 = 9/6. Lalu 20/6 − 9/6 = 11/6 = 1 5/6.\n2 1/6 muncul jika 1/2 − 1/3 dihitung terbalik.\n**Trik:** ubah pecahan campuran menjadi pecahan biasa dulu.",F(10,3)-F(3,2)==F(11,6))
p.PG(B,1,"Hasil dari 840 : 7 − 15 × 6 adalah ….","30",["630","210","105"],
 "Kerjakan bagi dan kali dulu: 840 : 7 = 120 dan 15 × 6 = 90. Lalu 120 − 90 = 30.\n630 salah karena 120 − 15 dihitung dulu, baru dikali 6.\n**Trik:** beri garis bawah pada bagian kali dan bagi.",840//7-15*6==30 and (120-15)*6==630)
p.PG(B,2,"Pak Rahmat memelihara 48 ekor ayam. Sebanyak 5/6 dari ayam itu adalah ayam betina. Banyak ayam jantan Pak Rahmat adalah … ekor.","8",["40","6","42"],
 "Ayam betina 5/6 × 48 = 40 ekor. Ayam jantan 48 − 40 = 8 ekor.\n40 adalah banyak ayam betina.\n**Trik:** langsung hitung sisanya: 1/6 × 48 = 8.",48-F(5,6)*48==8)
p.PG(B,2,"Sebanyak 6/7 kg pakan dibagi sama rata untuk 3 kandang. Setiap kandang mendapat pakan … kg.","2/7",["18/7","6/10","3/7"],
 "6/7 : 3 = 6/7 × 1/3 = 6/21 = 2/7 kg.\n18/7 salah karena dikalikan 3.\n**Trik:** jika pembilang habis dibagi, bagi saja pembilangnya: 6 : 3 = 2.",F(6,7)/3==F(2,7))
p.PG(B,2,"Harga sebuah kandang burung Rp120.000. Toko memberi diskon 15%. Harga yang harus dibayar adalah ….","Rp102.000",["Rp18.000","Rp105.000","Rp100.000"],
 "10% dari 120.000 = 12.000 dan 5% = 6.000. Diskonnya 18.000. Harga bayar 120.000 − 18.000 = Rp102.000.\nRp105.000 salah karena 15% dianggap Rp15.000.\n**Trik:** 15% = 10% + setengah dari 10%.",120000*85//100==102000)
p.PG(B,2,"Kandang A dibersihkan setiap 9 hari dan kandang B setiap 12 hari. Hari ini kedua kandang dibersihkan bersama. Keduanya akan dibersihkan bersama lagi … hari kemudian.","36",["21","3","108"],
 "KPK dari 9 dan 12 adalah 36.\n21 salah karena dijumlahkan. 3 adalah FPB-nya. 108 kelipatan bersama, tetapi bukan yang pertama.\n**Trik:** tulis kelipatan 12: 12, 24, 36. Yang pertama habis dibagi 9 adalah 36.",kpk(9,12)==36)
p.MC(B,2,"Bu Marni mempunyai 45 telur ayam dan 75 telur bebek. Semua telur dimasukkan ke beberapa kotak. Setiap kotak berisi telur ayam sama banyak dan telur bebek sama banyak, tanpa sisa.\n"+PL,
 [("Banyak kotak paling banyak 15.",fpb(45,75)==15),("Jika dipakai 15 kotak, setiap kotak berisi 3 telur ayam.",45//15==3),("Jika dipakai 15 kotak, setiap kotak berisi 8 butir telur.",45//15+75//15==8),("Telur itu dapat dimasukkan ke 9 kotak tanpa sisa.",75%9==0)],
 "FPB dari 45 dan 75 adalah 15 (benar). Isi setiap kotak 3 telur ayam dan 5 telur bebek, jumlahnya 8 (keduanya benar). 75 tidak habis dibagi 9 (salah).\n**Trik:** banyak kotak harus membagi habis kedua bilangan.")
p.MC(B,1,"Pilih **semua** bilangan yang senilai dengan 0,35!",[("35%",True),("7/20",F(7,20)==F(35,100)),("3/5",F(3,5)==F(35,100)),("35/100",True),("0,035",F(35,1000)==F(35,100))],
 "0,35 = 35/100 = 35% (benar). 35/100 disederhanakan dengan 5 menjadi 7/20 (benar). 3/5 = 0,6 (salah). 0,035 sepuluh kali lebih kecil (salah).\n**Trik:** dua angka di belakang koma berarti per seratus.")
p.KT(B,3,"Tangki air berisi 5 1/2 liter. Pagi hari dipakai 1 3/4 liter. Sore hari dipakai 2 1/4 liter.\n"+BS,
 [("Air yang dipakai pagi dan sore 4 liter.",F(7,4)+F(9,4)==4),("Sisa air di tangki 1 1/2 liter.",F(11,2)-4==F(3,2)),("Air yang dipakai pagi hari lebih banyak daripada sore hari.",F(7,4)>F(9,4))],
 "1 3/4 + 2 1/4 = 4 liter (benar). Sisanya 5 1/2 − 4 = 1 1/2 liter (benar). 1 3/4 kurang dari 2 1/4 (salah).\n**Trik:** 3/4 dan 1/4 berpasangan menjadi 1.")
p.KT(B,3,"Harga pakan ayam Rp12.500 per kilogram. Pak Rahmat membeli 6 kg dan membayar dengan selembar uang Rp100.000.\n"+BS,
 [("Harga pakan yang dibeli Rp75.000.",12500*6==75000),("Uang kembaliannya Rp35.000.",100000-75000==35000),("Uang Rp100.000 paling banyak cukup untuk 8 kg pakan.",100000//12500==8)],
 "6 × 12.500 = 75.000 (benar). Kembaliannya 100.000 − 75.000 = 25.000 (salah). 8 × 12.500 = 100.000 (benar).\n**Trik:** 12.500 × 8 = 100.000, seperti 125 × 8 = 1.000.")
p.PG(G,1,"Sebuah segitiga mempunyai dua sisi yang sama panjang, yaitu 8 cm, dan sisi ketiga 5 cm. Segitiga itu disebut segitiga ….","sama kaki",["sama sisi","sembarang","siku-siku"],
 "Segitiga dengan tepat dua sisi sama panjang disebut segitiga sama kaki. Segitiga sama sisi memiliki tiga sisi sama panjang.\n**Trik:** hitung ada berapa sisi yang sama panjang.")
p.PG(G,2,"Kubus-kubus kecil disusun menjadi balok. Susunannya 5 kubus ke kanan, 2 kubus ke belakang, dan 3 kubus ke atas. Jika dilihat dari **samping kanan**, banyak persegi yang tampak adalah ….","6",["10","15","30"],
 "Dari samping terlihat arah belakang dan atas: 2 × 3 = 6 persegi.\n15 adalah tampak depan (5 × 3). 10 adalah tampak atas (5 × 2). 30 adalah banyak semua kubus.\n**Trik:** tampak samping tidak dipengaruhi panjang ke kanan.",2*3==6)
g=poli("90,30 210,30 290,140 30,140")+garis(90,30,90,140,1,' stroke-dasharray="5 4"')+T(150,22,"10 m")+T(160,158,"18 m")+T(98,92,"7 m","start")
p.PG(G,2,"Kolam ikan Pak Rahmat berbentuk trapesium seperti gambar. Luas kolam itu adalah … m².","98",["196","126","70"],
 "Luas trapesium = jumlah sisi sejajar × tinggi : 2 = (10 + 18) × 7 : 2 = 98 m².\n196 salah karena belum dibagi 2.\n**Trik:** 7 : 2 tidak bulat, jadi bagi 28 dulu: 14 × 7 = 98.",(10+18)*7//2==98,fig("Kolam ikan (tidak berskala)","0 0 320 170","Trapesium dengan sisi sejajar 10 m dan 18 m serta tinggi 7 m",g))
p.KT(G,3,"Kandang kelinci berbentuk persegi panjang berukuran 9 m × 6 m. Kandang ayam berbentuk persegi dengan panjang sisi 7 m.\n"+BS,
 [("Kandang kelinci lebih luas daripada kandang ayam.",54>49),("Keliling kandang ayam lebih panjang daripada keliling kandang kelinci.",28>30),("Selisih luas kedua kandang 5 m².",54-49==5)],
 "Luas kandang kelinci 9 × 6 = 54 m². Luas kandang ayam 7 × 7 = 49 m² (benar), selisihnya 5 m² (benar). Keliling kandang ayam 28 m, sedangkan kandang kelinci 30 m (salah).\n**Trik:** tulis luas dan keliling keduanya dalam tabel kecil.")
p.PG(G,1,"Rapat wali murid dimulai pukul 08.45 dan selesai pukul 11.20. Lama rapat itu adalah ….","2 jam 35 menit",["3 jam 35 menit","2 jam 25 menit","3 jam 25 menit"],
 "Dari 08.45 ke 10.45 ada 2 jam. Dari 10.45 ke 11.20 ada 35 menit. Jadi 2 jam 35 menit.\n**Trik:** 08.45 + 3 jam = 11.45, sudah lewat. Jadi jamnya hanya 2.",(11*60+20)-(8*60+45)==155)
g=garis(40,140,200,140)+garis(200,140,330,140)+garis(200,140,150,30)+garis(200,140,280,50)+T(150,122,"65°")+T(208,78,"?","middle",15)+T(256,126,"48°")
p.PG(G,2,"Tiga sudut terletak pada satu garis lurus seperti gambar. Besar sudut yang bertanda tanya adalah ….","67°",["113°","77°","57°"],
 "Jumlah ketiga sudut 180°. Jadi 180° − 65° − 48° = 67°.\n113° adalah jumlah dua sudut yang sudah diketahui.\n**Trik:** periksa: 65 + 48 + 67 = 180.",180-65-48==67,fig("Tiga sudut pada garis lurus (tidak berskala)","0 0 370 155","Garis lurus dengan dua garis dari satu titik; sudutnya 65 derajat, tanda tanya, dan 48 derajat",g))
p.PG(G,2,"Bu Sinta bersepeda sejauh 24 km dalam waktu 1 jam 30 menit. Kecepatan rata-ratanya adalah … km/jam.","16",["18","20","36"],
 "1 jam 30 menit = 1,5 jam. Kecepatan = 24 : 1,5 = 16 km/jam.\n36 salah karena 24 dikali 1,5.\n**Trik:** 30 menit ditempuh 8 km, jadi 1 jam 16 km.",F(24)/F(3,2)==16)
p.PG(G,1,"Induk sapi menghasilkan 12 liter susu. Susu itu dimasukkan ke botol berisi 750 ml. Banyak botol yang terisi penuh adalah ….","16",["9","12","160"],
 "12 liter = 12.000 ml. Lalu 12.000 : 750 = 16 botol.\n**Trik:** 4 botol berisi 3.000 ml = 3 liter. Jadi 12 liter mengisi 4 × 4 = 16 botol.",12000//750==16 and 12000%750==0)
p.MC(G,2,"Seekor anak kambing beratnya 3 kg 5 hg.\nPilih **semua** ukuran yang sama!",[("3,5 kg",True),("3.500 g",3000+500==3500),("350 g",350==3500),("35 hg",35*100==3500),("3.050 g",3050==3500)],
 "5 hg = 500 g = 0,5 kg. Jadi beratnya 3,5 kg = 3.500 g = 35 hg (benar). 350 g terlalu ringan (salah). 3.050 g = 3 kg 50 g (salah).\n**Trik:** 1 hg = 100 g, bukan 10 g.")
p.MC(G,3,"Peti berbentuk balok berukuran 60 cm × 40 cm × 20 cm. Peti itu akan diisi kubus dengan panjang rusuk 10 cm.\n"+PL,
 [("Volume peti 48.000 cm³.",60*40*20==48000),("Peti dapat memuat 48 kubus.",6*4*2==48),("Lapisan paling bawah memuat 20 kubus.",6*4==20),("Volume sebuah kubus 1 liter.",10**3==1000)],
 "60 × 40 × 20 = 48.000 cm³ (benar). Kubus: 6 × 4 × 2 = 48 buah (benar). Lapisan bawah 6 × 4 = 24 kubus (salah). 10 × 10 × 10 = 1.000 cm³ = 1 liter (benar).\n**Trik:** hitung kubus sepanjang tiap sisi, lalu kalikan.")
p.KT(G,2,"Jam dinding menunjukkan pukul 02.00 tepat.\n"+BS,
 [("Sudut terkecil antara jarum jam dan jarum menit 60°.",2*30==60),("Sudut itu termasuk sudut tumpul.",60>90),("Tiga puluh menit kemudian, jam menunjukkan pukul 02.30.",True)],
 "Jarak antarangka 30°, jadi 2 × 30° = 60° (benar). Sudut 60° kurang dari 90°, jadi lancip (salah). 02.00 + 30 menit = 02.30 (benar).\n**Trik:** 360° dibagi 12 angka = 30°.")
h=["Senin","Selasa","Rabu","Kamis","Jumat"]; v=[40,35,50,45,30]; p.st="<p>Diagram berikut menunjukkan hasil panen telur Pak Rahmat selama lima hari.</p>"+batang("Panen telur (butir)",h,v,10,"butir")
p.PG(D,1,"Jumlah telur yang dipanen pada hari Senin dan Selasa adalah … butir.","75",["70","80","85"],
 "Senin 40 butir dan Selasa 35 butir. Jumlahnya 75 butir.\n**Trik:** ujung batang di tengah dua garis berarti nilainya di tengah: antara 30 dan 40 adalah 35.",v[0]+v[1]==75)
p.MC(D,2,DB,[("Panen terbanyak terjadi pada hari Rabu.",v.index(max(v))==2),("Jumlah panen lima hari 200 butir.",sum(v)==200),("Panen hari Jumat setengah dari panen hari Rabu.",2*v[4]==v[2]),("Panen hari Kamis 15 butir lebih banyak daripada hari Jumat.",v[3]-v[4]==15)],
 "Batang tertinggi hari Rabu (benar). 40 + 35 + 50 + 45 + 30 = 200 (benar). Setengah dari 50 adalah 25, bukan 30 (salah). 45 − 30 = 15 (benar).\n**Trik:** tulis angka setiap batang sebelum membaca pernyataan.")
p.KT(D,3,DS,[("Panen hari Rabu 25% dari panen lima hari.",F(v[2],sum(v))==F(1,4)),("Panen selalu turun dari hari ke hari.",all(v[i]>v[i+1] for i in range(4))),("Jika satu wadah memuat 25 butir, semua telur memerlukan 8 wadah.",sum(v)/25==8)],
 "50 dari 200 = 1/4 = 25% (benar). Dari Selasa ke Rabu panen naik (salah). 200 : 25 = 8 wadah (benar).\n**Trik:** kata \"selalu\" gugur jika ada satu saja contoh yang berbeda.")
n=["Ayam","Bebek","Kambing","Kelinci"]; s=[5,3.5,1.5,2]; w=[int(x*10) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak hewan ternak di Desa Sukamaju.</p>"+pikto("Hewan ternak",n,s,10,"ekor")
p.PG(D,1,"Banyak bebek di Desa Sukamaju adalah … ekor.","35",["30","40","3,5"],
 "Ada 3 simbol utuh dan setengah simbol: 3 × 10 + 5 = 35 ekor.\n30 salah karena setengah simbol tidak dihitung.\n**Trik:** setengah simbol bernilai setengah dari 10, yaitu 5.",w[1]==35)
p.MC(D,2,PB,[("Jumlah hewan ternak seluruhnya 120 ekor.",sum(w)==120),("Banyak ayam lebih dari tiga kali banyak kambing.",w[0]>3*w[2]),("Banyak kelinci 10 ekor lebih sedikit daripada bebek.",w[1]-w[3]==10),("Kambing dan kelinci digabung sama banyak dengan bebek.",w[2]+w[3]==w[1])],
 "Ayam 50, bebek 35, kambing 15, kelinci 20. Jumlahnya 120 (benar). 3 × 15 = 45, kurang dari 50 (benar). 35 − 20 = 15, bukan 10 (salah). 15 + 20 = 35 (benar).\n**Trik:** tulis angka di samping setiap baris.")
u,f=[7,8,9,10],[5,8,9,3]; p.st="<p>Tabel berikut menunjukkan nilai ulangan Matematika siswa kelas 6.</p>"+tabel("Nilai ulangan Matematika",["Nilai","Banyak siswa"],list(zip(u,f)),[40,200])
p.PG(D,2,"Siswa dengan nilai **lebih dari 8** mendapat hadiah stiker. Banyak siswa yang mendapat stiker adalah … siswa.","12",["9","17","20"],
 "Lebih dari 8 berarti nilai 9 dan 10: 9 + 3 = 12 siswa.\n20 salah karena siswa bernilai 8 ikut dihitung.\n**Trik:** \"lebih dari 8\" tidak termasuk 8.",sum(f[2:])==12)
p.KT(D,3,TS,[("Banyak siswa yang mengikuti ulangan 25 siswa.",sum(f)==25),("Siswa yang mendapat nilai 7 ada 20% dari seluruh siswa.",F(5,25)==F(1,5)),("Nilai yang paling banyak diperoleh siswa adalah 10.",f.index(max(f))==3)],
 "5 + 8 + 9 + 3 = 25 siswa (benar). 5 dari 25 = 1/5 = 20% (benar). Banyak siswa terbesar 9, yaitu untuk nilai 9 (salah).\n**Trik:** nilai terbesar berbeda dengan nilai yang paling banyak diperoleh.")
# ===================== PAKET 7 =====================
m7=p=Paket("matematika-7","Matematika")
p.PG(B,1,"Empat botol berisi jus: botol A 3/4 liter, botol B 7/10 liter, botol C 0,8 liter, dan botol D 5/8 liter. Botol yang isinya **paling banyak** adalah botol ….","C",["A","B","D"],
 "Ubah ke desimal: 3/4 = 0,75; 7/10 = 0,7; 5/8 = 0,625. Yang terbesar 0,8, yaitu botol C.\n**Trik:** 7/10 = 0,70 dan 3/4 = 0,75, jadi keduanya kurang dari 0,8.",max(F(8,10),F(3,4),F(7,10),F(5,8))==F(8,10),tetap=2)
p.PG(B,1,"Titik R pada garis bilangan menunjukkan bilangan ….","0,7",["0,07","7/11","0,8"],
 "Dari 0 sampai 1 ada 10 ruas, jadi setiap ruas 1/10. Titik R berada di akhir ruas ke-7, yaitu 7/10 = 0,7.\n7/11 salah karena yang dihitung garisnya, bukan ruasnya.\n**Trik:** 1/10 = 0,1.",F(7,10)==F(7,10),grsbil(10,7,"R"))
p.PG(B,1,"Hasil dari 7/8 + 5/12 adalah ….","1 7/24",["12/20","1 1/4","1 1/24"],
 "Samakan penyebut menjadi 24: 7/8 = 21/24 dan 5/12 = 10/24. Jumlahnya 31/24 = 1 7/24.\n12/20 salah karena pembilang dan penyebut dijumlahkan.\n**Trik:** KPK dari 8 dan 12 adalah 24, tidak perlu 96.",F(7,8)+F(5,12)==F(31,24))
p.PG(B,2,"Koki membuat 18 loyang roti. Setiap loyang berisi 24 roti. Roti itu dibagikan sama banyak kepada 12 panti asuhan. Setiap panti asuhan menerima … roti.","36",["42","432","9"],
 "18 × 24 = 432 roti. 432 : 12 = 36 roti.\n432 belum dibagi 12.\n**Trik:** 24 : 12 = 2, jadi cukup hitung 18 × 2 = 36.",18*24//12==36)
p.PG(B,2,"Setiap porsi bubur memerlukan 3/8 liter santan. Santan untuk 20 porsi adalah … liter.","7 1/2",["6","20 3/8","60"],
 "20 × 3/8 = 60/8 = 7 1/2 liter.\n60 baru pembilangnya, belum dibagi 8.\n**Trik:** 8 porsi memerlukan 3 liter, 16 porsi 6 liter, 4 porsi lagi 1 1/2 liter.",20*F(3,8)==F(15,2))
p.PG(B,2,"Sebotol sirup berisi 9/10 liter. Sirup itu habis dipakai dalam 6 hari, sama banyak setiap hari. Pemakaian setiap hari adalah … liter.","3/20",["54/10","9/16","3/10"],
 "9/10 : 6 = 9/60 = 3/20 liter.\n54/10 salah karena dikalikan 6.\n**Trik:** periksa: 6 × 3/20 = 18/20 = 9/10.",F(9,10)/6==F(3,20))
p.PG(B,2,"Dari 80 kue yang dibuat, 28 kue berisi cokelat. Persentase kue yang berisi cokelat adalah ….","35%",["28%","52%","40%"],
 "28/80 = 7/20 = 35/100 = 35%.\n28% salah karena banyak kue langsung diberi tanda persen.\n**Trik:** 10% dari 80 adalah 8. Jadi 28 = 3,5 kali 8, yaitu 35%.",F(28,80)==F(35,100))
p.PG(B,2,"Dina mempunyai 54 permen susu dan 72 permen buah. Ia membuat bungkusan dengan isi yang sama tanpa sisa. Banyak bungkusan **paling banyak** adalah ….","18",["9","6","216"],
 "FPB dari 54 dan 72 adalah 18.\n9 dan 6 membagi keduanya, tetapi bukan yang terbesar. 216 adalah KPK-nya.\n**Trik:** selisih 72 − 54 = 18. FPB selalu membagi habis selisih kedua bilangan.",fpb(54,72)==18)
p.MC(B,2,"Tiga lampu hias menyala bergantian. Lampu merah menyala setiap 4 detik, kuning setiap 5 detik, dan hijau setiap 10 detik. Mula-mula ketiganya menyala bersama.\n"+PL,
 [("Ketiganya menyala bersama lagi setelah 20 detik.",kpk(kpk(4,5),10)==20),("Lampu kuning dan hijau menyala bersama setiap 10 detik.",kpk(5,10)==10),("Lampu merah dan kuning menyala bersama setiap 9 detik.",kpk(4,5)==9),("Dalam 1 menit pertama, ketiganya menyala bersama lagi 3 kali.",60//20==3)],
 "KPK dari 4, 5, dan 10 adalah 20 (benar). KPK dari 5 dan 10 adalah 10 (benar). KPK dari 4 dan 5 adalah 20, bukan 9 (salah). Detik ke-20, 40, dan 60: 3 kali (benar).\n**Trik:** bersamaan lagi berarti KPK, bukan penjumlahan.")
p.MC(B,1,"Pilih **semua** pasangan bilangan yang senilai!",[("2/5 dan 40%",F(2,5)==F(40,100)),("0,6 dan 6/100",F(6,10)==F(6,100)),("9/12 dan 3/4",F(9,12)==F(3,4)),("1,5 dan 3/2",F(15,10)==F(3,2)),("1/8 dan 0,18",F(1,8)==F(18,100))],
 "2/5 = 40/100 = 40% (benar). 9/12 dibagi 3 menjadi 3/4 (benar). 3/2 = 1,5 (benar). 0,6 = 60/100 (salah). 1/8 = 0,125 (salah).\n**Trik:** ubah keduanya ke bentuk yang sama, lalu bandingkan.")
p.KT(B,3,"Resep donat untuk 12 buah memerlukan 1/2 kg tepung dan 3/20 kg gula. Bu Lilis akan membuat 36 donat.\n"+BS,
 [("Tepung yang diperlukan 1 1/2 kg.",3*F(1,2)==F(3,2)),("Gula yang diperlukan 9/20 kg.",3*F(3,20)==F(9,20)),("Berat tepung dan gula seluruhnya 2 kg.",F(3,2)+F(9,20)==2)],
 "36 donat = 3 kali resep. Tepung 3 × 1/2 = 1 1/2 kg (benar). Gula 3 × 3/20 = 9/20 kg (benar). Jumlahnya 30/20 + 9/20 = 39/20 = 1 19/20 kg, belum 2 kg (salah).\n**Trik:** cari dulu berapa kali resepnya.")
p.KT(B,3,"Sebuah tas berharga Rp200.000. Toko A memberi diskon 20%. Toko B memberi potongan harga Rp35.000.\n"+BS,
 [("Harga tas di Toko A Rp160.000.",200000*8//10==160000),("Toko B lebih murah daripada Toko A.",200000-35000<160000),("Selisih harga di kedua toko Rp5.000.",165000-160000==5000)],
 "Diskon Toko A 20% × 200.000 = 40.000, jadi harganya 160.000 (benar). Toko B 200.000 − 35.000 = 165.000, lebih mahal (salah). Selisihnya 5.000 (benar).\n**Trik:** bandingkan besar potongannya: 40.000 dan 35.000.")
p.PG(G,1,"Segi banyak yang mempunyai 5 sisi dan 5 sudut disebut ….","segi lima",["segi empat","segi enam","lingkaran"],
 "Nama segi banyak mengikuti banyak sisinya. Lima sisi berarti segi lima.\n**Trik:** hitung sisinya sambil memberi tanda agar tidak terhitung dua kali.")
def kub(b): # b: tinggi per kolom, tampak depan
    s=34; m=max(b); return "".join(kotak(40+s*i,10+s*(m-1-j),s,s) for i,t in enumerate(b) for j in range(t))
p.PG(G,2,"Gambar menunjukkan tampak **depan** susunan kubus. Susunan itu hanya satu lapis ke belakang. Banyak kubus pada susunan itu adalah ….","7",["4","6","12"],
 "Hitung per kolom: 3 + 1 + 2 + 1 = 7 kubus.\n4 hanya kubus pada baris bawah.\n**Trik:** susunannya satu lapis, jadi satu persegi berarti satu kubus.",3+1+2+1==7,fig("Tampak depan susunan kubus","0 0 220 124","Empat kolom kubus dengan tinggi 3, 1, 2, dan 1 kubus",kub([3,1,2,1])))
g=poli("40,20 240,20 240,80 140,80 140,140 40,140")+T(140,14,"20 m")+T(34,84,"12 m","end")+T(246,54,"6 m","start")+T(90,157,"10 m")
p.PG(G,2,"Halaman rumah Beni berbentuk seperti gambar. Semua sudutnya siku-siku. Luas halaman itu adalah … m².","180",["240","120","48"],
 "Potong menjadi dua: 20 × 6 = 120 m² dan 10 × (12 − 6) = 60 m². Jumlahnya 180 m².\n240 adalah luas persegi panjang penuh 20 × 12.\n**Trik:** atau hitung 240 dikurangi bagian yang hilang: 10 × 6 = 60.",20*6+10*6==180,fig("Halaman rumah (tidak berskala)","0 0 290 165","Bangun berbentuk huruf L dengan panjang 20 m, tinggi 12 m, sisi kanan 6 m, dan sisi bawah 10 m",g))
p.KT(G,3,"Lapangan voli mini berbentuk persegi panjang berukuran 16 m × 8 m. Beni berlari mengelilingi lapangan itu 5 kali.\n"+BS,
 [("Keliling lapangan 48 m.",2*(16+8)==48),("Beni berlari sejauh 240 m.",5*48==240),("Jarak lari Beni lebih dari seperempat kilometer.",240>250)],
 "2 × (16 + 8) = 48 m (benar). 5 × 48 = 240 m (benar). Seperempat kilometer = 250 m, lebih jauh dari 240 m (salah).\n**Trik:** 1/4 × 1.000 m = 250 m.")
p.PG(G,1,"Kue dimasukkan ke oven pukul 14.35. Kue matang setelah 50 menit. Kue matang pukul ….","15.25",["14.85","15.15","15.35"],
 "14.35 + 25 menit = 15.00. Tambah 25 menit lagi menjadi 15.25.\n14.85 salah karena menit paling besar 59.\n**Trik:** pecah 50 menit menjadi 25 + 25.",14*60+35+50==15*60+25)
p.PG(G,2,"Sebuah segi empat mempunyai sudut 90°, 110°, dan 75°. Besar sudut keempat adalah ….","85°",["95°","105°","275°"],
 "Jumlah sudut segi empat 360°. Jadi 360° − 90° − 110° − 75° = 85°.\n275° adalah jumlah tiga sudut yang diketahui.\n**Trik:** segi empat dapat dibagi menjadi dua segitiga: 2 × 180° = 360°.",360-90-110-75==85)
p.PG(G,2,"Kapal feri berlayar dengan kecepatan rata-rata 30 km/jam. Jarak penyeberangan 45 km. Kapal berangkat pukul 09.00. Kapal tiba pukul ….","10.30",["10.15","10.50","11.30"],
 "Waktu = 45 : 30 = 1,5 jam = 1 jam 30 menit. 09.00 + 1 jam 30 menit = 10.30.\n10.50 salah karena 1,5 jam dianggap 1 jam 50 menit.\n**Trik:** 30 km dalam 1 jam, sisa 15 km dalam setengah jam.",F(45,30)==F(3,2))
p.PG(G,1,"Taksiran yang paling masuk akal untuk isi sebuah **gelas minum** adalah ….","250 ml",["25 liter","2 ml","250 liter"],
 "Gelas minum biasanya berisi sekitar seperempat liter, yaitu 250 ml. 25 liter seperti isi ember besar. 2 ml hanya beberapa tetes.\n**Trik:** bandingkan dengan botol air 600 ml.")
p.MC(G,2,"Pilih **semua** ukuran yang sama dengan 0,75 liter!",[("750 ml",True),("75 cl",75*10==750),("7,5 dl",F(75,10)*100==750),("75 ml",75==750),("7.500 ml",7500==750)],
 "1 liter = 10 dl = 100 cl = 1.000 ml. Jadi 0,75 liter = 7,5 dl = 75 cl = 750 ml (benar). 75 ml terlalu sedikit dan 7.500 ml terlalu banyak (salah).\n**Trik:** turun satu tangga berarti dikali 10.")
p.MC(G,2,"Kardus susu berbentuk balok berukuran 10 cm × 6 cm × 20 cm.\n"+PL,
 [("Volume kardus 1.200 cm³.",10*6*20==1200),("Kardus dapat memuat 1,2 liter susu.",F(1200,1000)==F(12,10)),("Jika tingginya menjadi 40 cm, volumenya dua kali semula.",10*6*40==2400),("Luas alas kardus 120 cm².",10*6==120)],
 "10 × 6 × 20 = 1.200 cm³ (benar) = 1,2 liter (benar). Tinggi dua kali lipat membuat volume dua kali lipat (benar). Luas alas 10 × 6 = 60 cm² (salah).\n**Trik:** volume balok = luas alas × tinggi.")
g=kotak(40,60,200,80)+kotak(40,20,80,40,"#F59E0B")+T(140,157,"10 cm")+T(80,14,"4 cm")+T(246,104,"4 cm","start")+T(126,44,"2 cm","start")
p.KT(G,3,"Dua balok kayu ditumpuk seperti gambar tampak depan. Lebar kedua balok ke belakang sama, yaitu 5 cm.\n"+BS,
 [("Volume balok bawah 200 cm³.",10*4*5==200),("Volume balok atas 40 cm³.",4*2*5==40),("Volume seluruhnya 220 cm³.",240==220)],
 "Balok bawah 10 × 4 × 5 = 200 cm³ (benar). Balok atas 4 × 2 × 5 = 40 cm³ (benar). Jumlahnya 240 cm³ (salah).\n**Trik:** ukuran ke belakang tidak tampak pada gambar, jadi baca di soal.",gbr=fig("Tampak depan dua balok kayu","0 0 300 165","Balok bawah panjang 10 cm tinggi 4 cm, balok atas panjang 4 cm tinggi 2 cm",g))
v=[60,45,75,30,45]; p.st="<p>Diagram berikut menunjukkan makanan yang terjual di kantin dalam sepekan.</p>"+batang("Makanan yang terjual (porsi)",["Nasi","Mi","Bakso","Soto","Pecel"],v,15,"porsi")
p.PG(D,1,"Makanan yang terjual sama banyak adalah ….","mi dan pecel",["nasi dan bakso","mi dan soto","bakso dan soto"],
 "Batang mi dan pecel sama tinggi, yaitu 45 porsi.\n**Trik:** cari dua batang yang ujungnya sejajar.",v[1]==v[4])
p.MC(D,2,DB,[("Bakso terjual paling banyak.",max(v)==v[2]),("Nasi terjual dua kali lebih banyak daripada soto.",v[0]==2*v[3]),("Jumlah makanan yang terjual 255 porsi.",sum(v)==255),("Selisih bakso dan mi 45 porsi.",v[2]-v[1]==45)],
 "Bakso 75 porsi, paling banyak (benar). 60 = 2 × 30 (benar). 60 + 45 + 75 + 30 + 45 = 255 (benar). 75 − 45 = 30 porsi (salah).\n**Trik:** satu garis pada diagram ini bernilai 15.")
p.KT(D,3,DS,[("Jika harga soto Rp10.000 per porsi, uang penjualan soto Rp300.000.",v[3]*10000==300000),("Mi dan soto digabung sama banyak dengan bakso.",v[1]+v[3]==v[2]),("Nasi yang terjual lebih dari seperempat seluruh makanan.",F(v[0],sum(v))>F(1,4))],
 "30 × 10.000 = 300.000 (benar). 45 + 30 = 75 (benar). Seperempat dari 255 lebih dari 63, sedangkan nasi hanya 60 porsi (salah).\n**Trik:** hitung 4 × 60 = 240, masih kurang dari 255.")
n=["Kelas 4","Kelas 5","Kelas 6"]; a,b_=[12,15,10],[14,9,16]
p.st="<p>Tabel berikut menunjukkan siswa yang memilih kegiatan olahraga.</p>"+tabel("Pilihan kegiatan olahraga",["Kelas","Renang","Senam"],list(zip(n,a,b_)),[14,130,240])
p.PG(D,2,"Selisih seluruh siswa yang memilih renang dan senam adalah … siswa.","2",["6","37","39"],
 "Renang 12 + 15 + 10 = 37. Senam 14 + 9 + 16 = 39. Selisihnya 2 siswa.\n**Trik:** jumlahkan setiap kolom dulu.",sum(b_)-sum(a)==2)
p.MC(D,2,TB,[("Jumlah siswa kelas 6 yang mendata pilihannya 26 siswa.",a[2]+b_[2]==26),("Renang paling banyak dipilih siswa kelas 5.",max(a)==a[1]),("Senam paling sedikit dipilih siswa kelas 4.",min(b_)==b_[0]),("Jumlah seluruh siswa 76 orang.",sum(a+b_)==76)],
 "Kelas 6: 10 + 16 = 26 (benar). Renang terbanyak 15, kelas 5 (benar). Senam paling sedikit 9, yaitu kelas 5 (salah). 37 + 39 = 76 (benar).\n**Trik:** baris untuk kelas, kolom untuk kegiatan. Jangan tertukar.")
n=["Merah","Biru","Hijau","Kuning"]; s=[3,2.5,4,1.5]; w=[int(x*6) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak balon untuk pesta.</p>"+pikto("Balon untuk pesta",n,s,6,"balon")
p.PG(D,2,"Panitia memerlukan 24 balon biru. Balon biru yang masih kurang adalah … balon.","9",["15","6","12"],
 "Balon biru 2 × 6 + 3 = 15 balon. Kurangnya 24 − 15 = 9 balon.\n15 adalah balon biru yang sudah ada.\n**Trik:** soal seperti ini mempunyai dua langkah: baca, lalu kurangkan.",24-w[1]==9)
p.KT(D,3,PS,[("Jumlah semua balon 66 buah.",sum(w)==66),("Balon hijau 6 buah lebih banyak daripada balon merah.",w[2]-w[0]==6),("Balon kuning sepertiga dari balon merah.",3*w[3]==w[0])],
 "Merah 18, biru 15, hijau 24, kuning 9. Jumlahnya 66 (benar). 24 − 18 = 6 (benar). Sepertiga dari 18 adalah 6, bukan 9 (salah).\n**Trik:** 11 simbol × 6 = 66.")
# ===================== PAKET 8 =====================
m8=p=Paket("matematika-8","Matematika")
p.PG(B,1,"Urutan bilangan berikut dari yang **terbesar** adalah ….\n5/6; 0,8; 78%; 3/4","5/6; 0,8; 78%; 3/4",["3/4; 78%; 0,8; 5/6","0,8; 5/6; 78%; 3/4","78%; 5/6; 0,8; 3/4"],
 "Ubah ke desimal: 5/6 ≈ 0,833; 78% = 0,78; 3/4 = 0,75. Dari terbesar: 0,833 → 0,8 → 0,78 → 0,75.\n**Trik:** 5/6 kurang 1/6 dari satu, 3/4 kurang 1/4 dari satu. Yang kurangnya lebih kecil, nilainya lebih besar.",F(5,6)>F(8,10)>F(78,100)>F(3,4))
p.PG(B,1,"Bagian berwarna pada gambar menunjukkan sawah yang sudah dipanen. Semua kotak sama besar. Persentase sawah yang **belum** dipanen adalah ….","60%",["40%","8%","12%"],
 "Ada 20 kotak dan 8 kotak berwarna. Yang belum dipanen 12 dari 20 = 60/100 = 60%.\n40% adalah bagian yang sudah dipanen. 12% salah karena banyak kotak langsung diberi tanda persen.\n**Trik:** satu dari 20 kotak bernilai 5%.",F(12,20)==F(60,100),petak(4,5,8,"Petak sawah","Sawah dibagi 20 kotak sama besar, 8 kotak berwarna"))
p.PG(B,1,"Hasil dari 4 − 1 3/8 adalah ….","2 5/8",["3 3/8","2 3/8","3 5/8"],
 "4 = 3 8/8. Lalu 3 8/8 − 1 3/8 = 2 5/8.\n3 5/8 salah karena angka 4 belum dipinjam satu.\n**Trik:** periksa: 2 5/8 + 1 3/8 = 4.",4-F(11,8)==F(21,8))
p.PG(B,2,"Koperasi tani mempunyai 2.400 kg gabah. Sebanyak 950 kg dijual. Sisanya dimasukkan ke karung berisi 50 kg. Banyak karung yang diperlukan adalah ….","29",["19","48","67"],
 "2.400 − 950 = 1.450 kg. Lalu 1.450 : 50 = 29 karung.\n19 adalah karung untuk gabah yang dijual. 48 salah karena gabah yang dijual belum dikurangkan.\n**Trik:** bagi 50 sama dengan bagi 100, lalu kali 2.",(2400-950)//50==29 and 950//50==19)
p.PG(B,2,"Pak Tono memanen 135 kg tomat. Sebanyak 4/9 bagian dijual ke pasar. Tomat yang dijual ke pasar adalah … kg.","60",["15","75","108"],
 "4/9 × 135 = (135 : 9) × 4 = 15 × 4 = 60 kg.\n75 adalah tomat yang tidak dijual ke pasar.\n**Trik:** cari 1/9 bagian dulu.",F(4,9)*135==60)
p.PG(B,2,"Pupuk cair 3 1/2 liter dibagi sama banyak ke dalam 7 semprotan. Isi setiap semprotan adalah … liter.","1/2",["1/4","2","3/14"],
 "3 1/2 = 7/2. Lalu 7/2 : 7 = 1/2 liter.\n2 salah karena pembagiannya terbalik.\n**Trik:** 7/2 berarti tujuh buah setengah, dibagi 7 hasilnya satu buah setengah.",F(7,2)/7==F(1,2))
p.PG(B,2,"Harga 1 kg cabai Rp48.000. Pekan ini harganya naik 25%. Harga cabai sekarang adalah … per kilogram.","Rp60.000",["Rp12.000","Rp36.000","Rp73.000"],
 "Kenaikan 25% × 48.000 = 12.000. Harga sekarang 48.000 + 12.000 = Rp60.000.\nRp36.000 salah karena harganya dikurangi.\n**Trik:** kata \"naik\" berarti ditambah.",48000*125//100==60000)
p.PG(B,2,"Pak Tono akan menanam 84 bibit terung dan 60 bibit cabai. Setiap baris berisi satu jenis bibit. Banyak bibit setiap baris sama dan sebanyak-banyaknya. Banyak **baris** yang diperlukan adalah ….","12",["7","5","144"],
 "FPB dari 84 dan 60 adalah 12 bibit per baris. Baris terung 84 : 12 = 7 dan baris cabai 60 : 12 = 5. Jumlahnya 12 baris.\n7 hanya baris terung.\n**Trik:** baca lagi yang ditanya: isi baris atau banyak baris.",84//fpb(84,60)+60//fpb(84,60)==12)
p.MC(B,3,"Sawah Pak Tono disiram setiap 4 hari. Sawah Pak Budi disiram setiap 10 hari. Pada tanggal 5 Juni kedua sawah disiram bersama.\n"+PL,
 [("Kedua sawah disiram bersama lagi pada tanggal 25 Juni.",5+kpk(4,10)==25),("Sawah Pak Tono disiram pada tanggal 17 Juni.",(17-5)%4==0),("Sawah Pak Budi disiram pada tanggal 20 Juni.",(20-5)%10==0),("Kedua sawah disiram bersama setiap 40 hari sekali saja.",kpk(4,10)==40)],
 "KPK dari 4 dan 10 adalah 20, jadi 5 + 20 = 25 Juni (benar). Sawah Pak Tono: 9, 13, 17 Juni (benar). Sawah Pak Budi: 15 dan 25 Juni, bukan 20 (salah). Jaraknya 20 hari, bukan 40 (salah).\n**Trik:** KPK tidak selalu sama dengan hasil kali kedua bilangan.")
p.MC(B,1,"Pilih **semua** bilangan yang merupakan faktor dari 48 **dan** faktor dari 72!",[("6",48%6==0 and 72%6==0),("8",48%8==0 and 72%8==0),("9",48%9==0 and 72%9==0),("16",48%16==0 and 72%16==0),("24",48%24==0 and 72%24==0)],
 "48 = 6 × 8 dan 72 = 6 × 12, jadi 6 memenuhi. 48 : 8 = 6 dan 72 : 8 = 9, jadi 8 memenuhi. 24 juga membagi keduanya. 9 tidak membagi 48, dan 16 tidak membagi 72.\n**Trik:** faktor persekutuan selalu membagi FPB-nya, yaitu 24.")
p.KT(B,3,"Tiga petani membandingkan bagian sawah yang sudah ditanami. Sawah mereka sama luas. Pak Ali 5/8 bagian, Pak Edo 7/12 bagian, dan Pak Joko 2/3 bagian.\n"+BS,
 [("Sawah Pak Joko paling luas yang sudah ditanami.",F(2,3)>F(5,8)>F(7,12)),("Bagian Pak Edo lebih besar daripada bagian Pak Ali.",F(7,12)>F(5,8)),("Selisih bagian Pak Joko dan Pak Ali 1/24.",F(2,3)-F(5,8)==F(1,24))],
 "Samakan penyebut menjadi 24: Pak Ali 15/24, Pak Edo 14/24, Pak Joko 16/24. Pak Joko terbesar (benar). 14/24 kurang dari 15/24 (salah). 16/24 − 15/24 = 1/24 (benar).\n**Trik:** KPK dari 8, 12, dan 3 adalah 24.")
p.KT(B,2,"Bu Yani membeli 4 kg wortel seharga Rp14.000 per kilogram dan 3 ikat bayam seharga Rp2.500 per ikat.\n"+BS,
 [("Harga wortel seluruhnya Rp56.000.",4*14000==56000),("Jumlah yang harus dibayar Rp63.500.",56000+7500==63500),("Harga bayam seluruhnya lebih mahal daripada 1 kg wortel.",7500>14000)],
 "4 × 14.000 = 56.000 (benar). 3 × 2.500 = 7.500, jumlahnya 63.500 (benar). 7.500 lebih murah daripada 14.000 (salah).\n**Trik:** hitung setiap jenis barang dalam baris terpisah.")
p.PG(G,1,"Pernyataan yang benar tentang **trapesium** adalah ….","mempunyai tepat sepasang sisi sejajar",["keempat sisinya selalu sama panjang","keempat sudutnya selalu siku-siku","mempunyai dua pasang sisi sejajar"],
 "Trapesium hanya mempunyai satu pasang sisi yang sejajar. Dua pasang sisi sejajar adalah ciri jajargenjang.\n**Trik:** bayangkan atap rumah: sisi atas dan bawah sejajar, sisi miringnya tidak.")
p.PG(G,2,"Sebuah balok disusun dari 24 kubus kecil. Tampak depannya terdiri atas 12 persegi dan tampak atasnya 8 persegi. Panjang balok 4 kubus. Lebar balok ke belakang adalah … kubus.","2",["3","4","6"],
 "Tampak atas = panjang × lebar: 8 = 4 × lebar, jadi lebarnya 2 kubus. Tingginya 12 : 4 = 3 kubus. Periksa: 4 × 2 × 3 = 24.\n3 adalah tingginya.\n**Trik:** tampak atas memakai panjang dan lebar, bukan tinggi.",4*2*3==24 and 8/4==2 and 12/4==3)
g=poli("40,150 280,150 200,30")+garis(200,30,200,150,1,' stroke-dasharray="5 4"')+T(160,168,"24 m")+T(208,100,"15 m","start")
p.PG(G,2,"Kebun cabai berbentuk segitiga seperti gambar. Setiap meter persegi ditanami 4 bibit. Banyak bibit yang diperlukan adalah ….","720",["180","360","1.440"],
 "Luas segitiga = 24 × 15 : 2 = 180 m². Bibitnya 180 × 4 = 720.\n1.440 salah karena luas belum dibagi 2.\n**Trik:** 24 : 2 = 12, lalu 12 × 15 = 180.",24*15//2*4==720,fig("Kebun cabai (tidak berskala)","0 0 320 180","Segitiga dengan alas 24 m dan tinggi 15 m",g))
p.KT(G,3,"Dua petak sawah berbentuk persegi panjang. Sawah A berukuran 30 m × 20 m. Sawah B berukuran 40 m × 10 m.\n"+BS,
 [("Keliling kedua sawah sama panjang.",2*50==2*(40+10)),("Luas kedua sawah sama besar.",600==400),("Selisih luas kedua sawah 200 m².",600-400==200)],
 "Keliling sawah A 2 × 50 = 100 m dan sawah B 2 × 50 = 100 m (benar). Luas A 600 m² dan luas B 400 m² (salah), selisihnya 200 m² (benar).\n**Trik:** keliling yang sama tidak berarti luasnya sama.")
p.PG(G,2,"Pompa air dinyalakan pukul 06.20 selama 95 menit. Pompa dimatikan pukul ….","07.55",["07.15","08.05","07.95"],
 "95 menit = 1 jam 35 menit. 06.20 + 1 jam = 07.20. Tambah 35 menit menjadi 07.55.\n**Trik:** ubah menit menjadi jam dan menit dulu.",6*60+20+95==7*60+55)
p.PG(G,1,"Sudut 135° termasuk sudut ….","tumpul",["lancip","siku-siku","lurus"],
 "Sudut tumpul besarnya lebih dari 90° dan kurang dari 180°.\n**Trik:** bandingkan dengan pojok buku (90°). Jika lebih lebar, sudutnya tumpul.",90<135<180)
p.PG(G,2,"Traktor menempuh 9 km dalam waktu 45 menit. Kecepatan rata-rata traktor itu adalah … km/jam.","12",["5","6,75","20"],
 "45 menit = 3/4 jam. Setiap 15 menit traktor menempuh 3 km. Dalam 60 menit: 4 × 3 = 12 km.\n5 salah karena 45 dibagi 9.\n**Trik:** cari jarak untuk 15 menit, lalu kalikan 4.",F(9)/F(3,4)==12)
p.PG(G,2,"Bak air berbentuk kubus dengan panjang rusuk 50 cm. Bak itu kosong. Air yang diperlukan untuk mengisi penuh bak itu adalah … liter.","125",["12,5","150","2.500"],
 "50 × 50 × 50 = 125.000 cm³ = 125 liter.\n150 salah karena 50 ditambah tiga kali.\n**Trik:** 50 cm = 5 dm, lalu 5 × 5 × 5 = 125 dm³ = 125 liter.",50**3//1000==125)
p.MC(G,2,"Berat sekarung pupuk 25 kg. Pak Tono sudah memakai 7.500 g.\n"+PL,
 [("Sisa pupuk 17,5 kg.",25000-7500==17500),("Pupuk yang dipakai 7,5 kg.",True),("Sisa pupuk 1.750 dag.",17500==1750*10),("Pupuk yang dipakai lebih dari setengah karung.",7500>12500)],
 "7.500 g = 7,5 kg (benar). 25 − 7,5 = 17,5 kg (benar) = 17.500 g = 1.750 dag (benar). Setengah karung 12,5 kg, lebih banyak daripada 7,5 kg (salah).\n**Trik:** 1 dag = 10 g.")
g=kotak(40,20,100,120)+kotak(140,80,120,60,"#F59E0B")+T(90,157,"5 m")+T(200,157,"6 m")+T(34,84,"6 m","end")+T(266,114,"3 m","start")
p.MC(G,3,"Denah gudang terdiri atas dua persegi panjang seperti gambar.\n"+PL,
 [("Luas bagian kiri 30 m².",5*6==30),("Luas bagian kanan 18 m².",6*3==18),("Luas seluruh gudang 66 m².",48==66),("Keliling seluruh gudang 34 m.",11+3+6+3+5+6==34)],
 "Bagian kiri 5 × 6 = 30 m² (benar). Bagian kanan 6 × 3 = 18 m² (benar). Seluruhnya 48 m², bukan 66 (salah). Kelilingnya 11 + 3 + 6 + 3 + 5 + 6 = 34 m (benar).\n**Trik:** untuk keliling, telusuri tepi luarnya saja.",fig("Denah gudang (tidak berskala)","0 0 310 165","Persegi panjang 5 m kali 6 m di kiri dan persegi panjang 6 m kali 3 m di kanan, rata bawah",g))
p.KT(G,3,"Tempat pakan berbentuk balok berukuran 100 cm × 30 cm × 20 cm.\n"+BS,
 [("Volumenya 60 liter.",100*30*20==60000),("Jika diisi setengahnya, tinggi pakan 10 cm.",20/2==10),("Dua tempat pakan yang sama memuat 100 liter.",2*60==100)],
 "100 × 30 × 20 = 60.000 cm³ = 60 liter (benar). Setengah dari tinggi 20 cm adalah 10 cm (benar). Dua tempat memuat 120 liter (salah).\n**Trik:** isi setengah berarti tingginya juga setengah, karena alasnya tetap.")
h=["Jan","Feb","Mar","Apr","Mei","Jun"]; v=[8,12,20,16,10,6]; p.st="<p>Diagram berikut menunjukkan banyak hari hujan di Desa Makmur.</p>"+batang("Banyak hari hujan",h,v,4,"hari")
p.PG(D,1,"Selisih banyak hari hujan pada bulan Maret dan Juni adalah … hari.","14",["6","20","26"],
 "Maret 20 hari dan Juni 6 hari. Selisihnya 14 hari.\n26 adalah jumlahnya.\n**Trik:** ujung batang Juni berada di tengah 4 dan 8, jadi nilainya 6.",v[2]-v[5]==14)
p.MC(D,2,DB,[("Bulan Maret mempunyai hari hujan paling banyak.",max(v)==v[2]),("Jumlah hari hujan enam bulan 72 hari.",sum(v)==72),("Hari hujan bulan April dua kali bulan Januari.",v[3]==2*v[0]),("Hari hujan terus berkurang sejak bulan Februari.",all(v[i]>v[i+1] for i in range(1,5)))],
 "Maret 20 hari, paling banyak (benar). 8 + 12 + 20 + 16 + 10 + 6 = 72 (benar). 16 = 2 × 8 (benar). Dari Februari ke Maret hari hujan bertambah (salah).\n**Trik:** periksa setiap perubahan, satu bulan demi satu bulan.")
p.KT(D,3,DS,[("Bulan Maret mempunyai 31 hari, jadi ada 11 hari tanpa hujan.",31-v[2]==11),("Pada bulan Juni (30 hari), hujan turun 20% dari seluruh hari.",F(v[5],30)==F(1,5)),("Hari hujan bulan Mei lebih banyak daripada bulan Februari.",v[4]>v[1])],
 "31 − 20 = 11 hari (benar). 6 dari 30 = 1/5 = 20% (benar). Mei 10 hari, Februari 12 hari (salah).\n**Trik:** baca keterangan tambahan dalam setiap pernyataan.")
n=["Pak Ali","Pak Budi","Pak Tono","Pak Joko"]; s=[2,4.5,3,3.5]; w=[int(x*20) for x in s]; p.st="<p>Piktogram berikut menunjukkan hasil panen jagung empat petani.</p>"+pikto("Hasil panen jagung",n,s,20,"kg")
p.PG(D,2,"Jumlah panen Pak Budi dan Pak Joko adalah … kg.","160",["8","140","180"],
 "Pak Budi 4 × 20 + 10 = 90 kg. Pak Joko 3 × 20 + 10 = 70 kg. Jumlahnya 160 kg.\n8 adalah jumlah simbolnya, belum dikali 20.\n**Trik:** 4 1/2 + 3 1/2 = 8 simbol, lalu 8 × 20.",w[1]+w[3]==160)
p.MC(D,2,PB,[("Pak Ali memanen paling sedikit.",min(w)==w[0]),("Panen Pak Tono 20 kg lebih banyak daripada panen Pak Ali.",w[2]-w[0]==20),("Jumlah panen empat petani 260 kg.",sum(w)==260),("Panen Pak Budi dua kali panen Pak Ali.",w[1]==2*w[0])],
 "Ali 40, Budi 90, Tono 60, Joko 70. Ali paling sedikit (benar). 60 − 40 = 20 (benar). Jumlahnya 260 (benar). 2 × 40 = 80, bukan 90 (salah).\n**Trik:** 13 simbol × 20 = 260.")
u,f=[1,2,3,4,5],[6,10,8,4,2]; p.st="<p>Tabel berikut menunjukkan banyak anggota keluarga petani yang ikut memanen.</p>"+tabel("Anggota keluarga yang ikut memanen",["Banyak anggota","Banyak keluarga"],list(zip(u,f)),[40,200])
p.PG(D,2,"Banyak keluarga yang mengirim **paling sedikit 3** anggota adalah … keluarga.","14",["6","8","24"],
 "Paling sedikit 3 berarti 3, 4, atau 5 anggota: 8 + 4 + 2 = 14 keluarga.\n6 salah karena keluarga dengan 3 anggota tidak dihitung.\n**Trik:** \"paling sedikit 3\" berarti 3 atau lebih.",sum(f[2:])==14)
p.KT(D,3,TS,[("Banyak keluarga yang didata 30 keluarga.",sum(f)==30),("Sepertiga keluarga mengirim 2 anggota.",F(10,30)==F(1,3)),("Jumlah anggota dari semua keluarga yang mengirim 5 orang adalah 5 orang.",5*2==5)],
 "6 + 10 + 8 + 4 + 2 = 30 (benar). 10 dari 30 = 1/3 (benar). Ada 2 keluarga yang mengirim 5 orang, jadi 2 × 5 = 10 orang (salah).\n**Trik:** baris terakhir dibaca: 2 keluarga, masing-masing 5 anggota.")
# ===================== PAKET 9 =====================
m9=p=Paket("matematika-9","Matematika")
p.PG(B,1,"Pernyataan yang benar tentang 7/12 dan 3/5 adalah ….","7/12 kurang dari 3/5",["7/12 lebih dari 3/5","7/12 sama dengan 3/5","selisih keduanya 4/7"],
 "Samakan penyebut menjadi 60: 7/12 = 35/60 dan 3/5 = 36/60. Jadi 7/12 kurang dari 3/5. Selisihnya 1/60.\n**Trik:** kali silang: 7 × 5 = 35 dan 3 × 12 = 36.",F(7,12)<F(3,5))
p.PG(B,1,"Titik S pada garis bilangan menunjukkan bilangan yang senilai dengan ….","2/3",["4/7","1/2","3/4"],
 "Ada 6 ruas, jadi setiap ruas 1/6. Titik S di akhir ruas ke-4, yaitu 4/6 = 2/3.\n4/7 salah karena yang dihitung garisnya.\n**Trik:** setelah menemukan 4/6, sederhanakan dengan membagi 2.",F(4,6)==F(2,3),grsbil(6,4,"S"))
p.PG(B,1,"Hasil dari 2 1/2 + 1 2/5 − 3/10 adalah ….","3 3/5",["3 9/10","4 1/5","3 1/5"],
 "Samakan penyebut menjadi 10: 2 5/10 + 1 4/10 − 3/10 = 3 6/10 = 3 3/5.\n3 9/10 belum dikurangi 3/10.\n**Trik:** jumlahkan bilangan bulatnya dulu, lalu pecahannya.",F(5,2)+F(7,5)-F(3,10)==F(18,5))
p.PG(B,2,"Kapal wisata mengangkut 45 penumpang setiap perjalanan. Dalam sehari kapal berlayar 8 kali dan selalu penuh. Harga tiket Rp15.000. Uang penjualan tiket sehari adalah ….","Rp5.400.000",["Rp675.000","Rp360.000","Rp4.500.000"],
 "45 × 8 = 360 penumpang. 360 × 15.000 = Rp5.400.000.\nRp675.000 hanya untuk satu perjalanan.\n**Trik:** hitung 36 × 15 = 540, lalu tambahkan empat nol.",45*8*15000==5400000)
p.PG(B,2,"Perahu nelayan membawa 64 kg ikan. Sebanyak 3/8 bagian adalah ikan tongkol. Berat ikan **selain** tongkol adalah … kg.","40",["24","8","56"],
 "Tongkol 3/8 × 64 = 24 kg. Selain tongkol 64 − 24 = 40 kg.\n24 adalah berat tongkol.\n**Trik:** langsung hitung 5/8 × 64 = 40.",64-F(3,8)*64==40)
p.PG(B,2,"Bensin 8/9 liter dipakai sama banyak untuk 4 kali perjalanan. Bensin untuk satu kali perjalanan adalah … liter.","2/9",["32/9","8/13","4/9"],
 "8/9 : 4 = 2/9 liter.\n32/9 salah karena dikalikan 4.\n**Trik:** 8 dibagi 4 adalah 2, penyebutnya tetap 9.",F(8,9)/4==F(2,9))
p.PG(B,2,"Sebanyak 40% dari 150 penumpang kapal adalah anak-anak. Setengah dari anak-anak itu mendapat topi. Banyak anak yang mendapat topi adalah ….","30",["60","75","20"],
 "40% × 150 = 60 anak. Setengahnya 30 anak.\n60 adalah banyak semua anak.\n**Trik:** setengah dari 40% adalah 20%, jadi 20% × 150 = 30.",F(40,100)*150/2==30)
p.PG(B,2,"Mercusuar A menyala setiap 15 detik dan mercusuar B setiap 25 detik. Keduanya baru saja menyala bersama. Dalam 5 menit berikutnya, keduanya menyala bersama lagi sebanyak … kali.","4",["3","5","12"],
 "KPK dari 15 dan 25 adalah 75 detik. Lima menit = 300 detik. 300 : 75 = 4 kali.\n**Trik:** tulis waktunya: 75, 150, 225, 300 detik.",300//kpk(15,25)==4)
p.MC(B,2,"Bilangan 60 dan 90 diuraikan faktornya.\n"+PL,
 [("FPB dari 60 dan 90 adalah 30.",fpb(60,90)==30),("KPK dari 60 dan 90 adalah 180.",kpk(60,90)==180),("45 adalah faktor dari 60 dan 90.",60%45==0),("60 mempunyai 12 faktor.",sum(60%i==0 for i in range(1,61))==12)],
 "FPB 30 (benar). KPK 180 (benar). 45 membagi 90, tetapi tidak membagi 60 (salah). Faktor 60: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60, ada 12 (benar).\n**Trik:** tulis faktor berpasangan: 1 × 60, 2 × 30, 3 × 20, dan seterusnya.")
p.MC(B,1,"Pilih **semua** bilangan yang **lebih dari** 3/4!",[("0,8",F(8,10)>F(3,4)),("70%",F(7,10)>F(3,4)),("4/5",F(4,5)>F(3,4)),("5/8",F(5,8)>F(3,4)),("7/8",F(7,8)>F(3,4))],
 "3/4 = 0,75. Bilangan 0,8, 4/5 = 0,8, dan 7/8 = 0,875 lebih besar (benar). 70% = 0,7 dan 5/8 = 0,625 lebih kecil (salah).\n**Trik:** jadikan 0,75 sebagai patokan.")
p.KT(B,3,"Perahu berlayar melewati tiga pulau. Jarak dermaga ke Pulau A 2 3/4 km, Pulau A ke Pulau B 1 1/2 km, dan Pulau B ke Pulau C 3 1/4 km.\n"+BS,
 [("Jarak dermaga ke Pulau C melalui A dan B adalah 7 1/2 km.",F(11,4)+F(3,2)+F(13,4)==F(15,2)),("Jarak dermaga ke Pulau B melalui A lebih dari 4 km.",F(17,4)>4),("Jarak B ke C dua kali jarak A ke B.",F(13,4)==3)],
 "2 3/4 + 1 1/2 + 3 1/4 = 6 + 1 1/2 = 7 1/2 km (benar). 2 3/4 + 1 1/2 = 4 1/4 km (benar). Dua kali 1 1/2 = 3 km, bukan 3 1/4 (salah).\n**Trik:** gabungkan 3/4 dan 1/4 dulu.")
p.KT(B,3,"Tiga anak menghitung 12 + 18 : 3 × 2.\nLia: \"Hasilnya 24.\"\nMomo: \"Pembagian dikerjakan sebelum penjumlahan.\"\nNino: \"Hasilnya 20.\"\n"+BS,
 [("Pendapat Lia benar.",12+18//3*2==24),("Pendapat Momo benar.",True),("Pendapat Nino benar.",12+18//3*2==20)],
 "Bagi dan kali dikerjakan dulu dari kiri: 18 : 3 = 6, lalu 6 × 2 = 12. Terakhir 12 + 12 = 24. Lia dan Momo benar, Nino salah.\n**Trik:** bagi dan kali sama kuat, jadi kerjakan yang lebih kiri.")
p.PG(G,1,"Layar perahu berbentuk segitiga dengan sudut 90°, 45°, dan 45°. Jenis segitiga itu adalah ….","siku-siku sama kaki",["sama sisi","lancip sama kaki","tumpul"],
 "Ada sudut 90°, jadi siku-siku. Dua sudutnya sama besar, jadi juga sama kaki.\n**Trik:** sudut yang sama besar berarti sisi yang sama panjang.",90+45+45==180)
p.PG(G,2,"Peti kemas berbentuk kubus disusun di dermaga. Lapisan bawah 3 × 3 peti. Lapisan kedua 2 × 2 peti. Lapisan paling atas 1 peti. Banyak peti seluruhnya adalah ….","14",["9","12","27"],
 "3 × 3 = 9, 2 × 2 = 4, dan 1. Jumlahnya 9 + 4 + 1 = 14 peti.\n9 adalah persegi yang tampak dari atas.\n**Trik:** hitung setiap lapisan sendiri-sendiri.",9+4+1==14)
g=kotak(40,30,240,120)+kotak(70,60,60,60,"#FFFDF5")+T(160,168,"12 m")+T(34,94,"6 m","end")+T(100,94,"3 m")
p.PG(G,2,"Dinding rumah berukuran 12 m × 6 m mempunyai satu jendela berbentuk persegi dengan panjang sisi 3 m. Dinding di luar jendela akan dicat. Luas yang dicat adalah … m².","63",["72","69","60"],
 "Luas dinding 12 × 6 = 72 m². Luas jendela 3 × 3 = 9 m². Yang dicat 72 − 9 = 63 m².\n69 salah karena yang dikurangkan sisi jendela, bukan luasnya.\n**Trik:** kurangkan luas dengan luas.",72-9==63,fig("Dinding rumah (tidak berskala)","0 0 310 180","Persegi panjang 12 m kali 6 m dengan jendela persegi bersisi 3 m di dalamnya",g))
p.KT(G,2,"Kapal A menempuh 60 km dalam 2 jam. Kapal B menempuh 105 km dalam 3 jam.\n"+BS,
 [("Kecepatan rata-rata kapal A 30 km/jam.",60/2==30),("Kapal B lebih cepat daripada kapal A.",105/3>30),("Dalam 4 jam, kapal A menempuh 140 km.",30*4==140)],
 "Kapal A 60 : 2 = 30 km/jam (benar). Kapal B 105 : 3 = 35 km/jam, lebih cepat (benar). Dalam 4 jam kapal A menempuh 120 km (salah).\n**Trik:** bandingkan jarak yang ditempuh dalam satu jam.")
p.PG(G,2,"Kapal berangkat hari Senin pukul 21.30 dan tiba hari Selasa pukul 05.15. Lama pelayaran kapal itu adalah ….","7 jam 45 menit",["8 jam 45 menit","16 jam 15 menit","7 jam 15 menit"],
 "Dari 21.30 ke 24.00 ada 2 jam 30 menit. Dari 00.00 ke 05.15 ada 5 jam 15 menit. Jumlahnya 7 jam 45 menit.\n16 jam 15 menit salah karena 21.30 dikurangi 05.15.\n**Trik:** pisahkan waktu sebelum dan sesudah tengah malam.",(24*60-(21*60+30))+5*60+15==7*60+45)
p.PG(G,2,"Jajargenjang mempunyai sudut 70°. Besar sudut yang berdekatan dengan sudut itu adalah ….","110°",["70°","20°","290°"],
 "Dua sudut yang berdekatan pada jajargenjang berjumlah 180°. Jadi 180° − 70° = 110°.\n70° adalah sudut yang berhadapan.\n**Trik:** periksa: 70 + 110 + 70 + 110 = 360.",180-70==110 and 2*(70+110)==360)
p.PG(G,2,"Drum berisi 2 hl minyak. Minyak itu dituang ke jeriken berisi 25 liter. Banyak jeriken yang diperlukan adalah ….","8",["4","20","80"],
 "1 hl = 100 liter, jadi 2 hl = 200 liter. 200 : 25 = 8 jeriken.\n**Trik:** 4 jeriken berisi 100 liter, jadi 2 hl memerlukan 8 jeriken.",200//25==8)
p.PG(G,1,"Taksiran yang paling masuk akal untuk panjang sebuah **bus wisata** adalah ….","12 m",["12 cm","120 m","12 km"],
 "Bus wisata panjangnya sekitar 12 m, kira-kira sama dengan panjang dua ruang kecil. 120 m lebih panjang daripada lapangan bola.\n**Trik:** bandingkan dengan tinggi orang dewasa, kira-kira 1,7 m.")
p.MC(G,2,"Pelayaran berlangsung 1 1/4 hari.\nPilih **semua** ukuran waktu yang sama!",[("30 jam",F(5,4)*24==30),("1 hari 6 jam",24+6==30),("1.800 menit",30*60==1800),("125 jam",125==30),("1 hari 4 jam",28==30)],
 "1/4 hari = 24 : 4 = 6 jam. Jadi 1 1/4 hari = 1 hari 6 jam = 30 jam = 1.800 menit (benar). 125 jam dan 1 hari 4 jam tidak sama (salah).\n**Trik:** 1 hari = 24 jam, bukan 100 jam.")
p.MC(G,3,"Akuarium berbentuk balok beralas 50 cm × 40 cm. Akuarium itu berisi air setinggi 25 cm. Lalu ditambahkan 10 liter air.\n"+PL,
 [("Air mula-mula 50 liter.",50*40*25==50000),("Air sekarang 60 liter.",50+10==60),("Tinggi air sekarang 30 cm.",60000/(50*40)==30),("Tinggi air naik 10 cm.",10000/(50*40)==10)],
 "50 × 40 × 25 = 50.000 cm³ = 50 liter (benar). Ditambah 10 liter menjadi 60 liter (benar). Tinggi 60.000 : 2.000 = 30 cm (benar), jadi naiknya 5 cm (salah).\n**Trik:** kenaikan air = volume tambahan : luas alas.")
p.KT(G,3,"Sebuah segi enam mempunyai enam sisi yang sama panjang. Panjang setiap sisinya 7 cm.\n"+BS,
 [("Keliling segi enam 42 cm.",6*7==42),("Persegi dengan panjang sisi 11 cm mempunyai keliling yang lebih panjang.",44>42),("Jika setiap sisi ditambah 1 cm, kelilingnya bertambah 1 cm.",6*8-42==1)],
 "6 × 7 = 42 cm (benar). Keliling persegi 4 × 11 = 44 cm (benar). Enam sisi masing-masing bertambah 1 cm, jadi kelilingnya bertambah 6 cm (salah).\n**Trik:** keliling adalah jumlah semua sisi.")
n=["Tongkol","Kakap","Teri","Cumi","Udang"]; v=[90,40,70,30,50]; p.st="<p>Diagram berikut menunjukkan hasil laut yang dijual di pelelangan ikan.</p>"+batang("Hasil laut yang dijual (kg)",n,v,10,"kg")
p.PG(D,1,"Hasil laut yang beratnya lebih dari 60 kg adalah ….","tongkol dan teri",["tongkol saja","kakap dan udang","teri dan udang"],
 "Tongkol 90 kg dan teri 70 kg. Yang lain 50 kg atau kurang.\n**Trik:** tarik garis lurus dari angka 60, lalu lihat batang yang melewatinya.",[i for i,x in enumerate(v) if x>60]==[0,2])
p.MC(D,2,DB,[("Jumlah hasil laut 280 kg.",sum(v)==280),("Berat teri 20 kg lebih banyak daripada udang.",v[2]-v[4]==20),("Berat tongkol tiga kali berat cumi.",v[0]==3*v[3]),("Berat kakap dan cumi digabung sama dengan berat tongkol.",v[1]+v[3]==v[0])],
 "90 + 40 + 70 + 30 + 50 = 280 (benar). 70 − 50 = 20 (benar). 90 = 3 × 30 (benar). 40 + 30 = 70, sama dengan teri, bukan tongkol (salah).\n**Trik:** cari pasangan angka yang mudah dijumlahkan.")
p.KT(D,3,DS,[("Teri adalah seperempat dari seluruh hasil laut.",F(70,280)==F(1,4)),("Jika harga udang Rp80.000 per kg, uang penjualan udang Rp4.000.000.",50*80000==4000000),("Selisih hasil terbanyak dan paling sedikit 50 kg.",max(v)-min(v)==50)],
 "70 dari 280 = 1/4 (benar). 50 × 80.000 = 4.000.000 (benar). 90 − 30 = 60 kg (salah).\n**Trik:** hasil paling sedikit adalah cumi, bukan kakap.")
r=[["Pulau Kelapa","07.00","08.15"],["Pulau Karang","08.30","09.20"],["Pulau Pasir","10.00","11.40"]]
p.st="<p>Tabel berikut menunjukkan jadwal kapal dari Dermaga Bahari.</p>"+tabel("Jadwal kapal",["Tujuan","Berangkat","Tiba"],r,[14,140,240])
L_=[75,50,100]
p.PG(D,2,"Pelayaran yang memerlukan waktu paling lama adalah ke ….","Pulau Pasir",["Pulau Kelapa","Pulau Karang","semuanya sama lama"],
 "Pulau Kelapa 1 jam 15 menit, Pulau Karang 50 menit, dan Pulau Pasir 1 jam 40 menit.\n**Trik:** hitung selisih jam tiba dan jam berangkat di setiap baris.",max(L_)==L_[2])
p.MC(D,3,TB,[("Pelayaran ke Pulau Karang memerlukan 50 menit.",(9*60+20)-(8*60+30)==50),("Pelayaran ke Pulau Pasir dua kali lebih lama daripada ke Pulau Karang.",L_[2]==2*L_[1]),("Penumpang yang datang pukul 08.45 dapat naik kapal ke Pulau Pasir.",8*60+45<600),("Penumpang yang datang pukul 08.45 dapat naik kapal ke Pulau Karang.",8*60+45<=8*60+30)],
 "09.20 − 08.30 = 50 menit (benar). 100 menit = 2 × 50 menit (benar). Kapal ke Pulau Pasir berangkat pukul 10.00, jadi masih sempat (benar). Kapal ke Pulau Karang sudah berangkat pukul 08.30 (salah).\n**Trik:** bandingkan jam datang dengan jam berangkat, bukan jam tiba.")
n=["Senin","Selasa","Rabu","Kamis"]; s=[2,3.5,2.5,4]; w=[int(x*30) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak penumpang kapal.</p>"+pikto("Penumpang kapal",n,s,30,"orang")
p.PG(D,1,"Banyak penumpang pada hari Rabu adalah … orang.","75",["60","90","2,5"],
 "2 simbol utuh = 60 dan setengah simbol = 15. Jumlahnya 75 orang.\n60 salah karena setengah simbol tidak dihitung.\n**Trik:** setengah dari 30 adalah 15.",w[2]==75)
p.KT(D,3,PS,[("Jumlah penumpang empat hari 360 orang.",sum(w)==360),("Penumpang hari Kamis dua kali penumpang hari Senin.",w[3]==2*w[0]),("Penumpang hari Selasa 45 orang lebih banyak daripada hari Rabu.",w[1]-w[2]==45)],
 "Senin 60, Selasa 105, Rabu 75, Kamis 120. Jumlahnya 360 (benar). 120 = 2 × 60 (benar). 105 − 75 = 30 (salah).\n**Trik:** selisih satu simbol berarti 30 orang.")
# ===================== PAKET 10 =====================
m10=p=Paket("matematika-10","Matematika")
p.PG(B,1,"Urutan bilangan berikut dari yang **terkecil** adalah ….\n1 1/4; 1,2; 130%; 1 1/3","1,2; 1 1/4; 130%; 1 1/3",["1 1/3; 1 1/4; 1,2; 130%","1 1/4; 1,2; 130%; 1 1/3","1,2; 1 1/4; 1 1/3; 130%"],
 "Ubah ke desimal: 1 1/4 = 1,25; 130% = 1,3; 1 1/3 ≈ 1,33. Dari terkecil: 1,2 → 1,25 → 1,3 → 1,33.\n**Trik:** semua lebih dari 1, jadi bandingkan bagian di belakangnya saja.",F(12,10)<F(5,4)<F(13,10)<F(4,3))
p.PG(B,1,"Kotak berwarna menunjukkan halaman buku yang sudah dibaca Tari. Pecahan yang senilai dengan bagian yang sudah dibaca adalah ….","10/16",["5/3","3/8","6/16"],
 "Ada 8 kotak dan 5 kotak berwarna: 5/8. Kalikan pembilang dan penyebut dengan 2 menjadi 10/16.\n3/8 dan 6/16 menunjukkan bagian yang belum dibaca.\n**Trik:** pecahan senilai didapat dengan mengalikan atas dan bawah dengan bilangan yang sama.",F(5,8)==F(10,16),petak(2,4,5,"Bagian buku yang sudah dibaca","Delapan kotak sama besar, lima kotak berwarna"))
p.PG(B,1,"Hasil dari 9/10 − 3/4 adalah ….","3/20",["6/6","6/10","33/20"],
 "Samakan penyebut menjadi 20: 18/20 − 15/20 = 3/20.\n6/6 salah karena pembilang dan penyebut dikurangkan langsung. 33/20 adalah jumlahnya.\n**Trik:** 0,9 − 0,75 = 0,15 = 3/20.",F(9,10)-F(3,4)==F(3,20))
p.PG(B,2,"Perpustakaan mempunyai 6 rak. Setiap rak berisi 125 buku. Sebanyak 180 buku sedang dipinjam. Buku yang masih ada di rak adalah … buku.","570",["750","930","630"],
 "6 × 125 = 750 buku. 750 − 180 = 570 buku.\n750 adalah jumlah semua buku.\n**Trik:** 6 × 125 = 3 × 250 = 750.",6*125-180==570)
p.PG(B,2,"Tari membaca 2/5 dari 90 halaman pada hari pertama dan 24 halaman pada hari kedua. Halaman yang belum dibaca adalah … halaman.","30",["36","60","66"],
 "Hari pertama 2/5 × 90 = 36 halaman. Yang sudah dibaca 36 + 24 = 60. Sisanya 90 − 60 = 30 halaman.\n60 adalah halaman yang sudah dibaca.\n**Trik:** beri tanda pada kata \"belum\".",90-F(2,5)*90-24==30)
p.PG(B,2,"Kain sepanjang 4 1/2 m dipotong menjadi 6 taplak yang sama panjang. Panjang setiap taplak adalah … m.","3/4",["27","2/3","4/3"],
 "4 1/2 = 9/2. Lalu 9/2 : 6 = 9/12 = 3/4 m.\n4/3 salah karena pembagiannya terbalik.\n**Trik:** 4,5 : 6 = 0,75.",F(9,2)/6==F(3,4))
p.PG(B,2,"Harga jaket setelah diskon 20% adalah Rp144.000. Harga jaket **sebelum** diskon adalah ….","Rp180.000",["Rp115.200","Rp172.800","Rp164.000"],
 "Setelah diskon 20%, yang dibayar 80%. Jadi 10% = 144.000 : 8 = 18.000 dan 100% = Rp180.000.\nRp172.800 salah karena 20% dihitung dari harga setelah diskon.\n**Trik:** periksa: 20% × 180.000 = 36.000 dan 180.000 − 36.000 = 144.000.",180000*8//10==144000)
p.PG(B,3,"Sebuah bilangan jika dibagi 4 bersisa 1. Jika dibagi 6 juga bersisa 1. Bilangan terkecil yang memenuhi dan lebih dari 1 adalah ….","13",["11","24","25"],
 "KPK dari 4 dan 6 adalah 12. Tambahkan sisanya: 12 + 1 = 13. Periksa: 13 : 4 = 3 sisa 1 dan 13 : 6 = 2 sisa 1.\n25 juga memenuhi, tetapi bukan yang terkecil.\n**Trik:** sisa yang sama ditambahkan pada KPK.",min(n for n in range(2,50) if n%4==1 and n%6==1)==13)
p.MC(B,3,"Sebanyak 48 siswa putra dan 36 siswa putri dibagi menjadi beberapa regu. Setiap regu mempunyai banyak putra yang sama dan banyak putri yang sama, tanpa sisa.\n"+PL,
 [("Banyak regu paling banyak 12.",fpb(48,36)==12),("Jika ada 12 regu, setiap regu beranggota 7 siswa.",48//12+36//12==7),("Jika ada 6 regu, setiap regu mempunyai 8 putri.",36//6==8),("Siswa dapat dibagi menjadi 4 regu tanpa sisa.",48%4==0 and 36%4==0)],
 "FPB dari 48 dan 36 adalah 12 (benar). Setiap regu 4 putra dan 3 putri, jumlahnya 7 (benar). Jika 6 regu, putrinya 36 : 6 = 6 (salah). 48 dan 36 habis dibagi 4 (benar).\n**Trik:** banyak regu yang mungkin adalah faktor dari 12.")
p.MC(B,2,"Pilih **semua** hitungan yang hasilnya 1!",[("3/4 + 1/4",F(3,4)+F(1,4)==1),("1/2 × 2",F(1,2)*2==1),("0,5 + 50%",True),("1 1/3 − 2/3",F(4,3)-F(2,3)==1),("2/5 + 3/10",F(2,5)+F(3,10)==1)],
 "3/4 + 1/4 = 1, 1/2 × 2 = 1, dan 0,5 + 0,5 = 1 (benar). 1 1/3 − 2/3 = 4/3 − 2/3 = 2/3 (salah). 2/5 + 3/10 = 7/10 (salah).\n**Trik:** ubah semuanya ke pecahan biasa jika ragu.")
p.KT(B,3,"Uang saku Tari Rp50.000. Ia menabung 30%, membeli buku seharga Rp18.000, dan sisanya dipakai untuk jajan.\n"+BS,
 [("Uang yang ditabung Rp15.000.",50000*30//100==15000),("Uang untuk jajan Rp17.000.",50000-15000-18000==17000),("Uang untuk membeli buku kurang dari sepertiga uang saku.",18000*3<50000)],
 "30% × 50.000 = 15.000 (benar). 50.000 − 15.000 − 18.000 = 17.000 (benar). 3 × 18.000 = 54.000, lebih dari 50.000. Jadi uang buku lebih dari sepertiga (salah).\n**Trik:** untuk memeriksa sepertiga, kalikan dengan 3.")
p.KT(B,2,"Fani, Gita, dan Hana mengecat pagar yang sama panjang. Fani selesai 0,65 bagian, Gita 3/5 bagian, dan Hana 62%.\n"+BS,
 [("Fani mengecat paling banyak.",F(65,100)>F(62,100)>F(3,5)),("Gita mengecat lebih banyak daripada Hana.",F(3,5)>F(62,100)),("Bagian pagar yang belum dicat Gita adalah 40%.",1-F(3,5)==F(4,10))],
 "Fani 65%, Gita 60%, Hana 62%. Fani terbanyak (benar). 60% kurang dari 62% (salah). 100% − 60% = 40% (benar).\n**Trik:** ubah semuanya ke persen.")
p.PG(G,1,"Bangun datar yang mempunyai empat sudut siku-siku dan empat sisi sama panjang adalah ….","persegi",["belah ketupat","persegi panjang","jajargenjang"],
 "Empat sudut siku-siku dan empat sisi sama panjang adalah ciri persegi. Belah ketupat tidak selalu siku-siku.\n**Trik:** kedua cirinya harus terpenuhi.")
g="".join(kotak(60+36*i,20+36*(2-j),36,36) for i,t in enumerate([1,3,2]) for j in range(t))
p.PG(G,2,"Gambar menunjukkan tampak **depan** sebuah susunan kubus. Susunan itu terdiri atas dua lapis ke belakang yang sama persis. Banyak kubus pada susunan itu adalah ….","12",["6","9","18"],
 "Tampak depan 1 + 3 + 2 = 6 persegi. Karena ada dua lapis yang sama, banyak kubusnya 6 × 2 = 12.\n6 hanya kubus pada lapis depan.\n**Trik:** kalikan banyak persegi dengan banyak lapisnya.",(1+3+2)*2==12,fig("Tampak depan susunan kubus","0 0 230 140","Tiga kolom kubus dengan tinggi 1, 3, dan 2 kubus",g))
p.PG(G,2,"Sebuah persegi mempunyai luas 81 cm². Keliling persegi itu adalah … cm.","36",["9","18","40,5"],
 "Panjang sisi 9 cm karena 9 × 9 = 81. Kelilingnya 4 × 9 = 36 cm.\n9 baru panjang sisinya.\n**Trik:** cari sisinya dulu sebelum menghitung keliling.",9*9==81 and 4*9==36)
g=poli("40,140 280,140 220,40 100,40")+garis(100,40,100,140,1,' stroke-dasharray="5 4"')+T(160,32,"6 dm")+T(160,158,"12 dm")+T(108,96,"5 dm","start")
p.KT(G,3,"Papan nama kelas berbentuk trapesium seperti gambar.\n"+BS,
 [("Luas papan nama 45 dm².",(6+12)*5//2==45),("Luas papan nama sama dengan luas persegi panjang berukuran 9 dm × 5 dm.",9*5==45),("Luas papan nama lebih besar daripada setengah meter persegi.",45>50)],
 "(6 + 12) × 5 : 2 = 45 dm² (benar). 9 × 5 = 45 dm² (benar). 1 m² = 100 dm², jadi setengah meter persegi = 50 dm², lebih besar daripada 45 dm² (salah).\n**Trik:** 1 m = 10 dm, jadi 1 m² = 10 × 10 dm².",gbr=fig("Papan nama kelas (tidak berskala)","0 0 320 170","Trapesium dengan sisi sejajar 6 dm dan 12 dm serta tinggi 5 dm",g))
p.PG(G,2,"Bus sekolah berangkat pukul 06.25. Bus berhenti 4 kali, masing-masing 3 menit. Lama bus berjalan seluruhnya 28 menit. Bus tiba di sekolah pukul ….","07.05",["06.53","06.56","07.15"],
 "Waktu berhenti 4 × 3 = 12 menit. Seluruhnya 28 + 12 = 40 menit. 06.25 + 40 menit = 07.05.\n06.53 salah karena waktu berhenti tidak dihitung.\n**Trik:** 35 menit lagi sampai 07.00, sisanya 5 menit.",6*60+25+28+12==7*60+5)
g=poli("70,150 270,150 170,20")+T(88,143,"?","start",15,"b")+T(252,143,"?","end",15,"b")+T(170,54,"40°")+garis(114,80,126,90)+garis(226,80,214,90)
p.PG(G,2,"Segitiga pada gambar adalah segitiga sama kaki. Besar setiap sudut yang bertanda tanya adalah ….","70°",["40°","50°","140°"],
 "Jumlah dua sudut lainnya 180° − 40° = 140°. Karena sama besar, masing-masing 140° : 2 = 70°.\n140° adalah jumlah keduanya.\n**Trik:** segitiga sama kaki mempunyai dua sudut yang sama besar.",(180-40)/2==70,fig("Segitiga sama kaki (tidak berskala)","0 0 340 170","Segitiga sama kaki dengan sudut puncak 40 derajat dan dua sudut alas ditanyakan",g))
p.PG(G,2,"Ayah mengendarai mobil selama 2 jam dengan kecepatan rata-rata 55 km/jam, lalu 1 jam dengan kecepatan rata-rata 40 km/jam. Jarak seluruhnya adalah … km.","150",["95","110","285"],
 "2 × 55 = 110 km dan 1 × 40 = 40 km. Jumlahnya 150 km.\n95 salah karena waktunya tidak dikalikan.\n**Trik:** hitung jarak setiap bagian perjalanan.",2*55+40==150)
p.PG(G,2,"Keran mengisi ember 6 liter dalam 2 menit. Waktu yang diperlukan untuk mengisi bak 90 liter adalah … menit.","30",["15","45","180"],
 "Dalam 1 menit keran mengisi 3 liter. 90 : 3 = 30 menit.\n15 salah karena 90 dibagi 6 tanpa mengalikan 2 menit.\n**Trik:** 90 liter = 15 ember, setiap ember 2 menit.",F(90)/F(6,2)==30)
p.MC(G,2,"Panjang tali pramuka 0,8 dam.\nPilih **semua** ukuran yang sama!",[("8 m",F(8,10)*10==8),("80 dm",8*10==80),("800 cm",8*100==800),("80 m",80==8),("0,08 km",80==8)],
 "1 dam = 10 m, jadi 0,8 dam = 8 m = 80 dm = 800 cm (benar). 80 m dan 0,08 km = 80 m, sepuluh kali lebih panjang (salah).\n**Trik:** ubah semua ke meter dulu.")
p.MC(G,3,"Tiga kubus dengan panjang rusuk 10 cm dijajarkan menjadi satu balok.\n"+PL,
 [("Panjang balok 30 cm.",3*10==30),("Volume balok 3 liter.",3*1000==3000),("Volume balok 1.000 cm³.",3000==1000),("Tampak samping kanan balok berbentuk persegi.",True)],
 "3 × 10 = 30 cm (benar). Volume 3 × 1.000 = 3.000 cm³ = 3 liter (benar), bukan 1.000 cm³ (salah). Dari samping kanan terlihat satu persegi 10 cm × 10 cm (benar).\n**Trik:** gambarkan tiga dadu yang ditempel berjajar.")
p.KT(G,3,"Kardus besar berukuran 60 cm × 40 cm × 30 cm diisi kotak kecil berukuran 20 cm × 10 cm × 10 cm.\n"+BS,
 [("Volume kardus besar 72.000 cm³.",60*40*30==72000),("Kardus besar dapat memuat 36 kotak kecil.",72000//2000==36 and 3*4*3==36),("Volume satu kotak kecil lebih dari 3 liter.",2000>3000)],
 "60 × 40 × 30 = 72.000 cm³ (benar). Kotak kecil tersusun 3 × 4 × 3 = 36 kotak (benar). Volume kotak kecil 2.000 cm³ = 2 liter (salah).\n**Trik:** bagi setiap sisi: 60 : 20, 40 : 10, 30 : 10.")
n=["Kelas 1","Kelas 2","Kelas 3","Kelas 4","Kelas 5","Kelas 6"]; v=[24,28,20,32,28,36]; p.st="<p>Diagram berikut menunjukkan banyak siswa di SD Cahaya.</p>"+batang("Banyak siswa",n,v,4,"siswa")
p.PG(D,1,"Dua kelas yang banyak siswanya sama adalah ….","kelas 2 dan kelas 5",["kelas 1 dan kelas 3","kelas 4 dan kelas 6","kelas 2 dan kelas 4"],
 "Kelas 2 dan kelas 5 sama-sama mempunyai 28 siswa.\n**Trik:** cari dua batang yang sama tinggi.",v[1]==v[4])
p.MC(D,2,DB,[("Jumlah siswa seluruhnya 168 orang.",sum(v)==168),("Siswa kelas 6 paling banyak.",max(v)==v[5]),("Siswa kelas 4 dua kali siswa kelas 3.",v[3]==2*v[2]),("Selisih siswa kelas 6 dan kelas 3 adalah 16 orang.",v[5]-v[2]==16)],
 "24 + 28 + 20 + 32 + 28 + 36 = 168 (benar). Kelas 6 terbanyak, 36 (benar). 2 × 20 = 40, bukan 32 (salah). 36 − 20 = 16 (benar).\n**Trik:** kelompokkan: 24 + 36 = 60, 28 + 32 = 60, 20 + 28 = 48.")
p.KT(D,3,DS,[("Jika kelas 6 dibagi menjadi 4 regu sama banyak, setiap regu 9 orang.",36/4==9),("Jika 25% siswa kelas 4 tidak hadir, siswa yang hadir 24 orang.",32*3//4==24),("Siswa kelas 1 sampai 3 lebih banyak daripada siswa kelas 4 sampai 6.",sum(v[:3])>sum(v[3:]))],
 "36 : 4 = 9 (benar). 25% × 32 = 8 siswa tidak hadir, jadi hadir 24 (benar). Kelas 1–3: 72, kelas 4–6: 96 (salah).\n**Trik:** 25% sama dengan dibagi 4.")
u,f=["15 menit","30 menit","45 menit","60 menit"],[8,12,7,5]; p.st="<p>Tabel berikut menunjukkan lama siswa membaca di rumah setiap hari.</p>"+tabel("Lama membaca setiap hari",["Lama membaca","Banyak siswa"],list(zip(u,f)),[40,200])
p.PG(D,2,"Banyak siswa yang membaca **kurang dari** 45 menit adalah … siswa.","20",["12","27","8"],
 "Kurang dari 45 menit berarti 15 dan 30 menit: 8 + 12 = 20 siswa.\n27 salah karena siswa yang membaca 45 menit ikut dihitung.\n**Trik:** \"kurang dari 45\" tidak termasuk 45.",f[0]+f[1]==20)
p.MC(D,3,TB,[("Banyak siswa yang didata 32 orang.",sum(f)==32),("Seperempat siswa membaca selama 15 menit.",F(8,32)==F(1,4)),("Siswa yang membaca satu jam lebih banyak daripada yang membaca 45 menit.",f[3]>f[2]),("Paling banyak siswa membaca selama setengah jam.",max(f)==f[1])],
 "8 + 12 + 7 + 5 = 32 (benar). 8 dari 32 = 1/4 (benar). Satu jam 5 siswa, 45 menit 7 siswa (salah). Setengah jam = 30 menit, 12 siswa, paling banyak (benar).\n**Trik:** ubah \"satu jam\" menjadi 60 menit agar mudah dicari.")
n=["Regu Elang","Regu Merak","Regu Rusa","Regu Kijang"]; s=[4,2.5,3,3.5]; w=[int(x*4) for x in s]; p.st="<p>Piktogram berikut menunjukkan banyak bintang yang diperoleh setiap regu.</p>"+pikto("Bintang yang diperoleh",n,s,4,"bintang")
p.PG(D,2,"Regu Merak ingin menyamai Regu Elang. Bintang yang masih diperlukan Regu Merak adalah … bintang.","6",["1,5","4","10"],
 "Regu Elang 4 × 4 = 16 bintang. Regu Merak 2 × 4 + 2 = 10 bintang. Kurangnya 6 bintang.\n1,5 adalah selisih simbolnya.\n**Trik:** selisih 1 1/2 simbol × 4 = 6.",w[0]-w[1]==6)
p.KT(D,3,PS,[("Jumlah bintang semua regu 52.",sum(w)==52),("Regu Kijang memperoleh 14 bintang.",w[3]==14),("Regu Rusa memperoleh lebih banyak bintang daripada Regu Kijang.",w[2]>w[3])],
 "Elang 16, Merak 10, Rusa 12, Kijang 14. Jumlahnya 52 (benar). Kijang 3 × 4 + 2 = 14 (benar). 12 kurang dari 14 (salah).\n**Trik:** 13 simbol × 4 = 52.")

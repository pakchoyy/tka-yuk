from bi import *
SG="Tentukan Sesuai atau Tidak Sesuai setiap pernyataan dengan isi teks!"
SB="Tentukan Sesuai atau Tidak Sesuai setiap pernyataan dengan teks dan bagan!"
ST="Tentukan Sesuai atau Tidak Sesuai setiap pernyataan dengan teks dan tabel!"
BP="Tentukan Benar atau Salah setiap penjelasan tentang puisi!"
# ============ PAKET 6 ============
b6=p=Paket("bahasa-indonesia-6","Bahasa Indonesia")
teks(p,"Penyu Pulang untuk Bertelur",[
"Penyu hijau hidup di laut luas. Tubuhnya dilindungi cangkang yang keras. Kakinya berbentuk seperti dayung. Kaki itu membantunya berenang jauh. Penyu bernapas dengan paru-paru. Karena itu, ia sering muncul ke permukaan.",
"Penyu betina bertelur di pantai berpasir. Biasanya, ia kembali ke pantai kelahirannya. Ia naik ke darat pada malam hari. Kaki belakangnya menggali lubang yang dalam. Sekitar seratus telur diletakkan di sana. Lubang itu lalu ditutup dengan pasir.",
"Telur menetas setelah kira-kira dua bulan. Bayi penyu disebut tukik. Tukik keluar dari pasir bersama-sama. Mereka berlari menuju laut. Cahaya di atas laut menjadi petunjuk arah. Lampu terang di pantai dapat membuat mereka tersesat.",
"Perjalanan tukik penuh bahaya. Kepiting dan burung menunggu di pantai. Ikan besar menunggu di dalam laut. Hanya sedikit tukik yang tumbuh dewasa. Manusia juga mengambil telur penyu. Sampah plastik pun sering termakan penyu.",
"Kini banyak orang menjaga penyu. Telur dipindahkan ke tempat yang aman. Tempat itu disebut penangkaran. Setelah menetas, tukik dilepas ke laut. Pengunjung boleh ikut melepas tukik. Mereka tidak boleh menyalakan lampu kilat."])
p.PG("B.1 Ide pokok",None,"Ide pokok paragraf (4) adalah ….","banyaknya bahaya yang dihadapi penyu",["kepiting dan burung hidup di pantai","ikan besar tinggal di dalam laut","manusia mengambil telur penyu"],
 "Kalimat pertama paragraf (4) menyebut perjalanan tukik penuh bahaya. Kalimat berikutnya memberi contoh bahayanya.\n**Trik:** pilihan yang hanya memuat satu contoh bukan ide pokok.")
p.PG("A.4 Informasi tersurat",None,"Penyu sering muncul ke permukaan laut karena ….","bernapas dengan paru-paru",["mencari tempat bertelur","ingin melihat cahaya","menghindari ikan besar"],
 "Paragraf (1) menyebut penyu bernapas dengan paru-paru. Kalimat berikutnya diawali \"karena itu\".\n**Trik:** kata \"karena itu\" menghubungkan sebab dan akibat.")
p.PG("A.1 Istilah bidang",None,"Istilah untuk bayi penyu adalah ….","tukik",["cangkang","dayung","penangkaran"],
 "Paragraf (3) menyebut bayi penyu disebut tukik. Penangkaran adalah tempat telur dijaga.\n**Trik:** cari kata \"disebut\" di dalam teks.")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** ciri tubuh penyu yang disebutkan dalam teks!",[("cangkangnya keras",True),("kakinya seperti dayung",True),("bernapas dengan insang",False),("tubuhnya ditutupi bulu",False)],
 "Paragraf (1) menyebut cangkang yang keras dan kaki seperti dayung. Penyu bernapas dengan paru-paru, bukan insang. Bulu tidak disebutkan.\n**Trik:** ciri tubuh biasanya ada di paragraf awal.")
p.KT("C.2 Kesesuaian informasi",None,SG,[("Penyu betina bertelur di darat pada malam hari.",True),("Sebagian besar tukik berhasil tumbuh dewasa.",False),("Lampu terang di pantai membantu tukik menemukan laut.",False)],
 "Paragraf (2) menyebut penyu naik ke darat pada malam hari (sesuai). Hanya sedikit tukik yang tumbuh dewasa (tidak sesuai). Lampu terang justru membuat tukik tersesat (tidak sesuai).\n**Trik:** cari kata kunci pernyataan, lalu bandingkan artinya.",SS)
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** hal yang membahayakan penyu menurut teks!",[("burung di pantai",True),("sampah plastik",True),("pengambilan telur oleh manusia",True),("pemindahan telur ke penangkaran",False)],
 "Paragraf (4) menyebut burung, sampah plastik, dan manusia yang mengambil telur. Penangkaran justru melindungi penyu.\n**Trik:** bedakan bahaya dan perlindungan.")
p.PG("A.3 Ikhtisar",None,"Ikhtisar yang paling tepat untuk teks tersebut adalah ….","Penyu hidup di laut dan bertelur di pantai. Tukiknya menghadapi banyak bahaya sehingga perlu dijaga.",["Penyu hijau mempunyai cangkang keras. Kakinya seperti dayung sehingga dapat berenang jauh.","Penyu betina menggali lubang. Ia meletakkan sekitar seratus telur, lalu menutupnya dengan pasir.","Pengunjung boleh ikut melepas tukik. Mereka tidak boleh menyalakan lampu kilat."],
 "Ikhtisar memuat inti semua paragraf: hidup di laut, bertelur, bahaya, dan perlindungan. Pilihan lain hanya memuat satu paragraf.\n**Trik:** coret pilihan yang isinya hanya dari satu paragraf.")
teks(p,"Suara Kecil Rani",[
"Bu Dewi menunjuk Rani menjadi pembawa acara. Rani menelan ludah. Suaranya selalu mengecil di depan orang. \"Aku tidak bisa, Bu,\" katanya pelan. Bu Dewi tersenyum. \"Kita coba dulu sedikit demi sedikit,\" ujarnya.",
"Sore itu, Rani berlatih di kamar. Ia berbicara di depan cermin. Kalimat pertamanya terbata-bata. Kakaknya mengintip dari pintu. \"Bacalah untuk kucing kita,\" saran Kakak. Rani tertawa, tetapi ia mencobanya. Si Belang duduk mendengarkan dengan tenang.",
"Hari berikutnya, pendengarnya bertambah. Ada Ayah, Ibu, dan Nenek. Rani masih gugup. Namun, suaranya mulai terdengar jelas. Nenek memberinya tepuk tangan. Setiap sore, Rani berlatih sepuluh menit. Ia mencatat bagian yang sulit diucapkan.",
"Hari pentas pun tiba. Kursi aula penuh sesak. Lutut Rani gemetar di balik panggung. Ia menarik napas panjang. Ia membayangkan Si Belang di barisan depan. Rani melangkah maju. \"Selamat pagi, Bapak dan Ibu!\" serunya lantang.",
"Acara berjalan lancar. Penonton bertepuk tangan untuk Rani. Bu Dewi mengacungkan ibu jari. \"Suaramu sampai ke kursi belakang,\" puji Bu Dewi. Rani tersipu. Malamnya, ia memeluk Si Belang erat-erat. \"Terima kasih, pendengar pertamaku,\" bisiknya. Kini Rani ingin ikut lomba pidato."])
p.PG("A.4 Informasi tersurat",None,"Pendengar pertama latihan Rani adalah ….","Si Belang",["Bu Dewi","Nenek","Ayah dan Ibu"],
 "Pada paragraf (2), Rani membaca untuk kucingnya, Si Belang. Keluarganya baru mendengarkan pada hari berikutnya.\n**Trik:** perhatikan urutan hari dalam cerita.")
p.PG("B.1 Watak tokoh",None,"Perbuatan Rani berlatih setiap sore menunjukkan bahwa ia ….","tekun",["sombong","pemalas","pemarah"],
 "Rani berlatih sepuluh menit setiap sore dan mencatat bagian yang sulit. Itu tanda ia tekun.\n**Trik:** kata \"setiap\" menunjukkan kebiasaan tokoh.")
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** cara Rani mempersiapkan diri!",[("berbicara di depan cermin",True),("mencatat bagian yang sulit diucapkan",True),("berlatih di depan keluarga",True),("meminta teman menggantikannya",False),("menghafal di aula sekolah",False)],
 "Cermin ada pada paragraf (2). Catatan dan keluarga ada pada paragraf (3). Dua pilihan terakhir tidak ada dalam cerita.\n**Trik:** baca hanya bagian sebelum hari pentas.")
p.PG("B.3 Makna ungkapan",None,"Kalimat \"Bu Dewi **mengacungkan ibu jari**\" berarti Bu Dewi ….","memberi pujian",["meminta Rani berhenti","menunjuk kursi belakang","merasa sakit pada jarinya"],
 "Mengacungkan ibu jari adalah tanda bagus. Setelah itu, Bu Dewi memuji suara Rani.\n**Trik:** baca ucapan tokoh sesudah gerakan itu.")
p.PG("B.2 Perubahan karakter",None,"Perubahan Rani dari awal sampai akhir cerita adalah ….","dari pemalu menjadi percaya diri",["dari ramah menjadi pendiam","dari rajin menjadi malas","dari berani menjadi penakut"],
 "Di awal Rani berkata tidak bisa. Di akhir ia berseru lantang dan ingin ikut lomba pidato.\n**Trik:** bandingkan ucapan tokoh di awal dan di akhir.")
p.KT("C.2 Kesesuaian informasi",None,BS,[("Kakak menyarankan Rani membaca untuk kucing.",True),("Rani tidak merasa gugup sama sekali pada hari pentas.",False),("Penonton di kursi belakang dapat mendengar suara Rani.",True)],
 "Kakak memberi saran itu pada paragraf (2) (benar). Lutut Rani gemetar di balik panggung (salah). Bu Dewi berkata suara Rani sampai ke kursi belakang (benar).\n**Trik:** gemetar adalah tanda gugup.")
p.PG("B.1 Amanat",None,"Amanat cerita tersebut adalah ….","rasa takut dapat dikalahkan dengan latihan",["hanya anak berbakat yang boleh tampil","sebaiknya kita menolak tugas yang sulit","kucing lebih pandai mendengarkan daripada manusia"],
 "Rani takut, lalu berlatih sedikit demi sedikit sampai berhasil. Itulah pesan ceritanya.\n**Trik:** tanyakan, \"Apa yang membuat tokoh berhasil?\"")
p.PG("C.1 Relevansi dengan kehidupan",None,"Tindakan yang paling sesuai dengan cara Rani mengatasi rasa takut adalah ….","berlatih berenang di kolam dangkal sebelum ke kolam dalam",["langsung melompat ke kolam yang dalam","tidak pernah mau belajar berenang","meminta teman berenang untuknya"],
 "Rani mulai dari hal yang mudah, lalu bertambah sulit. Berlatih dari kolam dangkal memakai cara yang sama.\n**Trik:** cari inti caranya: sedikit demi sedikit.")
teks(p,"Membuat Celengan dari Botol Bekas",[
"Botol plastik bekas masih berguna. Kita dapat mengubahnya menjadi celengan. Celengan ini berbentuk babi yang lucu. Bahannya mudah ditemukan di rumah. Kamu juga ikut mengurangi sampah.",
"Siapkan satu botol plastik berukuran sedang. Siapkan pula empat tutup botol. Kamu memerlukan cat, kuas, lem, dan gunting. Sediakan sedikit kertas tebal. Alasi meja dengan koran bekas. Meja akan tetap bersih dari cat.",
"Pertama, cuci botol lalu keringkan. Cat tidak menempel pada botol basah. Kedua, buat lubang di badan botol. Panjangnya kira-kira empat sentimeter. Mintalah bantuan orang dewasa saat melubangi. Uang akan dimasukkan lewat lubang itu.",
"Ketiga, tempelkan empat tutup botol sebagai kaki. Tunggu sampai lemnya kering. Keempat, cat seluruh badan celengan. Pilih warna yang kamu sukai. Kelima, gunting kertas tebal menjadi dua telinga. Tempelkan telinga di dekat leher botol.",
"Terakhir, gambar mata dan hidungnya. Hidungnya berada di tutup botol besar. Celenganmu sudah jadi! Simpan di tempat yang aman. Isilah dengan uang sakumu setiap hari. Uang sedikit lama-lama menjadi banyak. Untuk mengambilnya, buka saja tutup botolnya. Celengan tidak perlu dipecahkan. Kamu dapat memakainya berkali-kali. Ajaklah adikmu membuat celengan juga."],
 extra=bagan("Bagan · Urutan membuat celengan",["Cuci dan keringkan botol","Buat lubang di badan botol",". . . . .","Cat seluruh badan","Tempelkan dua telinga","Gambar mata dan hidung"]))
p.PG("A.3 Bagan",None,"Kegiatan yang tepat untuk mengisi kotak nomor 3 pada bagan adalah ….","tempelkan empat tutup botol sebagai kaki",["alasi meja dengan koran bekas","isi celengan dengan uang saku","gunting kertas tebal menjadi telinga"],
 "Langkah ketiga pada paragraf (4) adalah menempelkan tutup botol sebagai kaki.\n**Trik:** cari kata \"ketiga\" di dalam teks.")
p.PG("A.4 Informasi tersurat",None,"Botol harus dikeringkan sebelum dicat karena ….","cat tidak menempel pada botol basah",["botol basah mudah pecah","air membuat meja kotor","lubang sulit dibuat pada botol basah"],
 "Paragraf (3) menyebut cat tidak menempel pada botol basah.\n**Trik:** alasan suatu langkah sering ditulis sesudah langkah itu.")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** kelebihan celengan botol menurut teks!",[("dapat dipakai berkali-kali",True),("bahannya mudah ditemukan",True),("tidak perlu dipecahkan",True),("dapat dipakai untuk minum",False)],
 "Paragraf (1) menyebut bahannya mudah ditemukan. Paragraf (5) menyebut celengan tidak perlu dipecahkan dan dapat dipakai berkali-kali.\n**Trik:** kelebihan adalah hal baik tentang benda itu.")
p.KT("C.2 Kesesuaian teks dan bagan",None,SB,[("Kaki dipasang sebelum badan celengan dicat.",True),("Telinga dibuat dari tutup botol.",False),("Mata dan hidung digambar paling akhir.",True)],
 "Kaki ada pada langkah 3 dan cat pada langkah 4 (sesuai). Telinga dibuat dari kertas tebal (tidak sesuai). Menggambar mata dan hidung adalah langkah terakhir (sesuai).\n**Trik:** periksa urutan di bagan dan bahan di teks.",SS)
p.PG("A.1 Kosakata umum",None,"Kata **alasi** pada paragraf (2) berarti ….","beri lapisan di bawahnya",["bersihkan dengan air","warnai dengan cat","pindahkan ke tempat lain"],
 "Meja diberi koran di atasnya supaya cat tidak mengenai meja. Koran menjadi lapisan di bawah pekerjaan kita.\n**Trik:** lihat akibatnya: meja tetap bersih dari cat.")
p.MC("C.1 Relevansi",None,"Pilih **semua** kebiasaan yang sejalan dengan isi teks!",[("menyisihkan sebagian uang saku",True),("memakai kaleng bekas sebagai tempat pensil",True),("membuang botol bekas ke sungai",False),("menghabiskan uang saku setiap hari",False)],
 "Teks mengajak kita menabung dan memakai kembali barang bekas. Dua pilihan terakhir berlawanan dengan ajakan itu.\n**Trik:** teks ini mempunyai dua ajakan; cocokkan dengan salah satunya.")
teks(p,"Puisi: Ibu Penjual Jamu",["Sebelum matahari membuka mata,\nIbu menumbuk kunyit dan jahe.\nHarumnya mengetuk kamarku,\nmembangunkan pagi yang dingin.","Bakul di punggungnya berat,\nnamun langkahnya ringan.\nSenyum Ibu lebih manis\ndaripada gula di dalam gelas.","Siang ia pulang membawa cerita,\nkeringatnya berubah menjadi bukuku.\nIbu, kelak giliranku,\nmemikul bakul yang kaubawa."],True)
p.PG("B.1 Ide pokok",None,"Hal utama yang disampaikan puisi tersebut adalah ….","perjuangan ibu dan rasa terima kasih anaknya",["cara membuat jamu yang manis","keindahan matahari terbit","kesedihan anak karena ditinggal ibunya"],
 "Dua bait pertama menggambarkan kerja keras Ibu. Bait terakhir berisi janji anak untuk membalasnya.\n**Trik:** gabungkan isi setiap bait.")
p.PG("B.3 Makna ungkapan",None,"Maksud baris \"**keringatnya berubah menjadi bukuku**\" adalah ….","hasil kerja Ibu dipakai untuk membeli buku",["buku itu basah terkena keringat","Ibu menulis buku tentang jamu","Ibu bekerja di toko buku"],
 "Keringat menggambarkan kerja keras. Uang hasil kerja itu dipakai untuk membeli buku anaknya.\n**Trik:** tanyakan, \"Mengapa Ibu berkeringat?\"")
p.KT("B.3 Makna ungkapan",None,BP,[("\"Sebelum matahari membuka mata\" berarti sebelum matahari terbit.",True),("\"Harumnya mengetuk kamarku\" berarti seseorang mengetuk pintu.",False),("\"Langkahnya ringan\" berarti Ibu berjalan dengan semangat.",True)],
 "Matahari belum terbit saat Ibu bekerja (benar). Yang sampai ke kamar adalah bau harum jamu, bukan orang (salah). Walau bakulnya berat, Ibu tetap bersemangat (benar).\n**Trik:** benda dalam puisi sering dibuat seperti manusia.")
p.PG("C.3 Respons emosional",None,"Perasaan yang paling mungkin muncul setelah membaca bait terakhir adalah ….","terharu",["takut","kesal","geli"],
 "Anak itu ingin menggantikan beban ibunya. Janji itu membuat pembaca terharu.\n**Trik:** bayangkan jika kamu ibu dari anak itu.")
teks(p,"Pengumuman Kerja Bakti",[
"Warga RT 04 yang kami hormati. Musim hujan akan segera tiba. Selokan di lingkungan kita penuh sampah. Air hujan dapat meluap ke jalan. Karena itu, kita akan mengadakan kerja bakti. Kegiatan ini dilaksanakan hari Minggu, 8 November.",
"Kerja bakti dimulai pukul 07.00. Warga berkumpul di depan pos ronda. Setiap keluarga mengirim paling sedikit satu orang. Bawalah alat dari rumah masing-masing. Pakailah sepatu dan sarung tangan. Air selokan dapat membuat kulit gatal.",
"Warga dibagi menjadi empat kelompok. Setiap kelompok mempunyai tempat tugas. Tempat tugas dapat dilihat pada tabel. Sampah dikumpulkan ke dalam karung. Daun kering dipisahkan dari plastik. Daun akan diolah menjadi kompos. Plastik akan dibawa ke bank sampah.",
"Anak-anak boleh ikut membantu. Mereka bertugas menyiram tanaman. Anak-anak tidak boleh turun ke selokan. Ibu-ibu menyiapkan makanan ringan. Minuman tersedia di pos ronda. Kegiatan selesai pukul 10.00.",
"Jika hujan deras, kegiatan ditunda satu minggu. Warga yang berhalangan harap melapor kepada Pak Hadi. Mari menjaga lingkungan bersama-sama! Lingkungan bersih membuat keluarga sehat. Selokan lancar membuat kampung bebas banjir. Kehadiran Anda sangat berarti. Terima kasih atas perhatiannya."],
 extra=tabel("Tabel · Pembagian tugas",["Kelompok","Tempat","Alat"],[["Melati","Selokan timur","Cangkul"],["Mawar","Selokan barat","Cangkul"],["Kenanga","Taman bermain","Sapu lidi"],["Dahlia","Jalan utama","Sapu lidi"]],[14,114,240]))
p.PG("A.3 Tabel",None,"Kelompok yang bertugas di taman bermain adalah kelompok ….","Kenanga",["Melati","Mawar","Dahlia"],
 "Pada baris ketiga tabel, taman bermain menjadi tugas kelompok Kenanga.\n**Trik:** cari tempatnya dulu, lalu baca nama kelompok di baris yang sama.")
p.PG("A.4 Informasi tersurat",None,"Alasan utama diadakannya kerja bakti adalah ….","selokan penuh sampah menjelang musim hujan",["pos ronda perlu dicat ulang","taman bermain akan dibangun","bank sampah kekurangan plastik"],
 "Paragraf (1) menyebut musim hujan akan tiba dan selokan penuh sampah.\n**Trik:** alasan kegiatan biasanya ada di paragraf pertama.")
p.MC("C.2 Kesesuaian teks dan tabel",None,"Pilih **semua** pernyataan yang sesuai dengan teks dan tabel!",[("Dua kelompok membersihkan selokan.",True),("Kelompok Dahlia membawa sapu lidi.",True),("Anak-anak membantu kelompok Melati di selokan timur.",False),("Kerja bakti berlangsung selama tiga jam.",True)],
 "Melati dan Mawar membersihkan selokan. Dahlia memakai sapu lidi. Pukul 07.00 sampai 10.00 adalah tiga jam. Anak-anak tidak boleh turun ke selokan.\n**Trik:** gabungkan tabel dan paragraf untuk memeriksa.")
p.KT("C.2 Kesesuaian teks dan tabel",None,ST,[("Kelompok Mawar bertugas di selokan barat.",True),("Setiap keluarga harus mengirim empat orang.",False),("Jika hujan deras, kerja bakti menjadi tanggal 15 November.",True)],
 "Tabel menyebut Mawar di selokan barat (sesuai). Setiap keluarga mengirim paling sedikit satu orang (tidak sesuai). Ditunda satu minggu dari 8 November berarti 15 November (sesuai).\n**Trik:** satu minggu sama dengan tujuh hari.",SS)
p.KT("C.2 Kesesuaian informasi",None,"Tentukan Benar atau Salah setiap kesimpulan berdasarkan pengumuman!",[("Daun dan plastik tidak boleh dimasukkan ke tempat yang sama.",True),("Warga yang tidak dapat hadir harus melapor.",True),("Semua alat disediakan di pos ronda.",False)],
 "Daun kering dipisahkan dari plastik (benar). Warga yang berhalangan melapor kepada Pak Hadi (benar). Alat dibawa dari rumah; yang ada di pos ronda adalah minuman (salah).\n**Trik:** periksa benda apa yang tersedia di setiap tempat.")
# ============ PAKET 7 ============
b7=p=Paket("bahasa-indonesia-7","Bahasa Indonesia")
teks(p,"Layang-Layang untuk Tio",[
"Bagas membuat layang-layang besar. Ia merautnya dari bambu tua. Kertasnya berwarna merah dan kuning. Lomba layang-layang tinggal dua hari lagi. Bagas yakin akan menang. Adiknya, Tio, terus memandangi layang-layang itu.",
"\"Kak, boleh aku pegang?\" tanya Tio. \"Jangan! Nanti rusak,\" jawab Bagas ketus. Tio menunduk lalu pergi. Bagas kembali mengikat benang. Ia tidak melihat mata adiknya berkaca-kaca.",
"Keesokan harinya, layang-layang itu robek. Bagas menuduh Tio merusaknya. \"Pasti kamu!\" bentaknya. Tio menggeleng sambil menangis. Tiba-tiba terdengar suara dari atas lemari. Seekor tikus lari membawa potongan kertas. Rupanya, tikus menggigit kertas layang-layang itu.",
"Wajah Bagas memerah. Ia sudah salah menuduh. Bagas mendekati adiknya perlahan. \"Maafkan Kakak, ya,\" ucapnya. \"Kakak marah tanpa bertanya dulu.\" Tio mengusap air matanya. \"Aku punya kertas biru,\" katanya. \"Kita tambal bersama, Kak.\"",
"Mereka bekerja sampai sore. Tio memotong kertas berbentuk bintang. Bagas menempelkannya pada bagian yang robek. Layang-layang itu kini penuh bintang biru. Pada hari lomba, layang-layang mereka terbang tinggi. Mereka tidak menjadi juara pertama. Namun, juri memberi hadiah layang-layang terindah. Bagas mengangkat Tio ke bahunya. \"Ini piala kita berdua,\" serunya."])
p.PG("A.4 Informasi tersurat",None,"Layang-layang Bagas robek karena ….","digigit tikus",["dipegang Tio","tersangkut pohon","jatuh dari lemari"],
 "Paragraf (3) menyebut tikus menggigit kertas layang-layang itu. Tuduhan Bagas kepada Tio ternyata salah.\n**Trik:** kata \"rupanya\" menunjukkan kejadian yang sebenarnya.")
p.PG("B.1 Watak tokoh",None,"Tio menawarkan kertas biru setelah dituduh. Hal itu menunjukkan bahwa Tio ….","pemaaf",["pendendam","penakut","pembohong"],
 "Tio dituduh tanpa bukti, tetapi ia tetap membantu kakaknya. Itu tanda ia pemaaf.\n**Trik:** lihat apa yang dilakukan tokoh setelah disakiti.")
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** hal yang dilakukan Bagas dalam cerita!",[("meraut bambu untuk layang-layang",True),("menempelkan kertas pada bagian yang robek",True),("memotong kertas berbentuk bintang",False),("meminta maaf kepada adiknya",True)],
 "Bagas meraut bambu, meminta maaf, dan menempelkan kertas. Yang memotong kertas berbentuk bintang adalah Tio.\n**Trik:** tulis nama tokoh di samping setiap perbuatan.")
p.PG("B.3 Makna ungkapan",None,"Ungkapan **berkaca-kaca** pada paragraf (2) menunjukkan bahwa Tio ….","hampir menangis",["memakai kacamata","sangat mengantuk","memandang jendela"],
 "Tio dilarang dengan kasar, lalu menunduk. Matanya berkaca-kaca karena berair, hampir menangis.\n**Trik:** hubungkan dengan kejadian sebelumnya.")
p.PG("B.2 Perubahan karakter",None,"Sikap Bagas kepada Tio berubah dari ….","kasar menjadi menghargai",["ramah menjadi kasar","jujur menjadi curang","sabar menjadi pemarah"],
 "Awalnya Bagas menjawab ketus dan membentak. Akhirnya ia mengangkat Tio dan berkata piala itu milik berdua.\n**Trik:** bandingkan cara tokoh berbicara di awal dan di akhir.")
p.KT("C.2 Kesesuaian informasi",None,BS,[("Bagas langsung mengetahui bahwa tikus yang merusak layang-layang.",False),("Bintang biru ditempel pada bagian yang robek.",True),("Bagas dan Tio menjadi juara pertama lomba.",False)],
 "Bagas menuduh Tio lebih dulu (salah). Bintang biru dipakai untuk menambal (benar). Mereka memperoleh hadiah layang-layang terindah, bukan juara pertama (salah).\n**Trik:** hati-hati pada kata \"langsung\" dan \"pertama\".")
p.PG("B.1 Amanat",None,"Pesan yang paling sesuai dengan cerita adalah ….","carilah kebenaran sebelum menuduh orang lain",["jangan pernah meminjamkan barang kepada adik","menang lomba adalah hal yang paling penting","buanglah barang yang sudah robek"],
 "Bagas menyesal karena marah tanpa bertanya dulu. Dari kesalahan itu muncul pesan ceritanya.\n**Trik:** cari kalimat ketika tokoh mengakui kesalahannya.")
p.PG("C.1 Relevansi dengan kehidupan",None,"Pensilmu hilang di kelas. Sikap yang sesuai dengan pesan cerita adalah ….","mencari dan bertanya dulu dengan sopan",["menuduh teman sebangku","mengambil pensil teman lain","berteriak agar semua diam"],
 "Bagas salah karena menuduh tanpa bertanya. Jadi, sikap yang tepat adalah mencari dan bertanya dulu.\n**Trik:** hindari kesalahan yang dilakukan tokoh.")
teks(p,"Tanah Subur di Kaki Gunung",[
"Indonesia mempunyai banyak gunung berapi. Gunung berapi dapat meletus. Letusannya mengeluarkan abu, batu, dan lava. Lava adalah cairan batu yang sangat panas. Letusan besar membahayakan penduduk. Karena itu, penduduk harus siap mengungsi.",
"Namun, gunung berapi juga membawa manfaat. Abu letusan jatuh ke lahan di sekitarnya. Abu itu mengandung zat hara. Zat hara adalah makanan bagi tumbuhan. Setelah bertahun-tahun, abu menyatu dengan tanah. Tanah pun menjadi subur.",
"Banyak petani tinggal di kaki gunung. Mereka menanam kubis, wortel, dan kentang. Udara sejuk cocok untuk tanaman itu. Air dari mata air mengalir sepanjang tahun. Hasil panen dijual ke kota.",
"Gunung berapi juga menarik wisatawan. Mereka datang melihat kawah dan matahari terbit. Sebagian berendam di kolam air panas. Penduduk membuka warung dan penginapan. Pendapatan mereka pun bertambah. Pasir gunung dipakai untuk membangun rumah.",
"Petugas mengawasi gunung setiap hari. Mereka memakai alat pencatat getaran. Getaran yang sering terjadi adalah tanda bahaya. Petugas lalu memberi peringatan. Warga diminta menjauh dari kawah. Dengan begitu, banyak nyawa dapat diselamatkan. Warga juga berlatih mengungsi setiap tahun. Mereka mengenali jalan yang aman. Anak-anak belajar memakai masker. Hidup di kaki gunung memerlukan kewaspadaan."])
p.PG("B.1 Ide pokok",None,"Ide pokok paragraf (2) adalah ….","abu letusan membuat tanah menjadi subur",["letusan membahayakan penduduk","petani menanam kubis dan wortel","wisatawan melihat kawah gunung"],
 "Paragraf (2) menjelaskan abu mengandung zat hara, lalu menyatu dengan tanah sehingga tanah subur.\n**Trik:** baca kalimat terakhir juga, karena kesimpulan sering ada di sana.")
p.PG("A.4 Informasi tersurat",None,"Menurut teks, tanda bahaya gunung berapi adalah ….","getaran yang sering terjadi",["udara yang sejuk","air panas di kolam","banyaknya wisatawan"],
 "Paragraf (5) menyebut getaran yang sering terjadi adalah tanda bahaya.\n**Trik:** cari frasa \"tanda bahaya\" langsung di teks.")
p.PG("A.1 Istilah bidang",None,"Arti **zat hara** dalam teks adalah ….","makanan bagi tumbuhan",["cairan batu yang sangat panas","alat pencatat getaran","abu yang membahayakan"],
 "Paragraf (2) menyebut zat hara adalah makanan bagi tumbuhan. Cairan batu yang panas adalah lava.\n**Trik:** arti istilah ada setelah kata \"adalah\".")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** bahan yang dikeluarkan letusan gunung menurut teks!",[("abu",True),("batu",True),("lava",True),("kubis",False),("mata air",False)],
 "Paragraf (1) menyebut abu, batu, dan lava. Kubis adalah tanaman petani, sedangkan mata air mengaliri lahan.\n**Trik:** pertanyaan ini cukup dijawab dari satu kalimat.")
p.KT("C.2 Kesesuaian informasi",None,SG,[("Tanah langsung subur sehari setelah letusan.",False),("Kubis dan wortel cocok ditanam di udara sejuk.",True),("Penduduk di kaki gunung hanya bekerja sebagai petani.",False)],
 "Tanah subur setelah bertahun-tahun (tidak sesuai). Udara sejuk cocok untuk tanaman itu (sesuai). Sebagian penduduk membuka warung dan penginapan (tidak sesuai).\n**Trik:** kata \"langsung\" dan \"hanya\" perlu diperiksa dengan teliti.",SS)
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** manfaat gunung berapi yang disebutkan dalam teks!",[("tanah menjadi subur",True),("menarik wisatawan",True),("pasirnya dipakai untuk bangunan",True),("mencegah turunnya hujan",False)],
 "Tanah subur ada pada paragraf (2). Wisatawan dan pasir ada pada paragraf (4). Hujan tidak dibahas.\n**Trik:** manfaatnya tersebar di beberapa paragraf.")
p.PG("A.3 Ikhtisar",None,"Ikhtisar yang paling tepat untuk teks tersebut adalah ….","Gunung berapi berbahaya, tetapi juga bermanfaat. Karena itu, penduduk harus tetap waspada.",["Lava adalah cairan batu yang sangat panas. Lava keluar ketika gunung meletus.","Petani menanam kubis, wortel, dan kentang. Hasil panennya dijual ke kota.","Wisatawan datang melihat kawah. Penduduk lalu membuka warung dan penginapan."],
 "Teks membahas bahaya, manfaat, dan kewaspadaan. Hanya pilihan itu yang memuat ketiganya.\n**Trik:** cari pilihan yang mewakili paragraf awal, tengah, dan akhir.")
teks(p,"Percakapan di Perpustakaan",[
"Sepulang sekolah, Nadia mendatangi meja petugas. Pak Umar sedang menata kartu pinjaman. \"Pak, mengapa perpustakaan sekarang sepi?\" tanya Nadia. Pak Umar menghela napas. \"Banyak siswa lebih suka bermain gawai,\" jawabnya.",
"\"Saya punya usul,\" kata Nadia. \"Bagaimana kalau ada pojok cerita? Setiap Jumat, satu siswa bercerita. Yang lain duduk mendengarkan.\" Mata Pak Umar berbinar. \"Usulmu bagus sekali,\" katanya.",
"Riko ikut mendekat. \"Bukunya juga perlu ditambah, Pak,\" ucapnya. \"Buku komik sains selalu habis dipinjam. Saya sudah menunggu dua minggu.\" Pak Umar mengangguk. Ia mencatat ucapan Riko. \"Bapak akan menyampaikannya kepada Kepala Sekolah,\" katanya.",
"\"Jam bukanya juga terlalu singkat,\" tambah Nadia. \"Kami baru selesai belajar pukul 12.30.\" \"Betul juga,\" jawab Pak Umar. \"Bapak akan mengubah jadwalnya. Jadwal baru berlaku mulai Senin depan.\" Nadia dan Riko bersorak gembira.",
"Dua minggu kemudian, pojok cerita dibuka. Tiga puluh siswa hadir pada hari pertama. Nadia bercerita tentang Timun Mas. Riko menirukan suara raksasa. Semua pendengar tertawa. Pak Umar menempelkan jadwal baru di pintu. Ia juga memajang sepuluh komik sains. \"Perpustakaan ini hidup lagi,\" katanya. \"Terima kasih atas usul kalian.\" Buku-buku pun kembali berpindah tangan. Nadia merasa sangat senang."],
 extra=tabel("Tabel · Jadwal baru perpustakaan",["Hari","Buka","Kegiatan"],[["Senin–Rabu","07.00–14.00","Pinjam buku"],["Kamis","07.00–13.00","Menata buku"],["Jumat","07.00–11.00","Pojok cerita"]],[14,120,220]))
p.PG("A.3 Tabel",None,"Berdasarkan tabel, siswa dapat mengikuti pojok cerita pada hari ….","Jumat",["Senin","Rabu","Kamis"],
 "Tabel menunjukkan pojok cerita pada hari Jumat. Usul Nadia pada paragraf (2) juga menyebut Jumat.\n**Trik:** baca kolom kegiatan, lalu lihat harinya.")
p.PG("A.4 Informasi tersurat",None,"Usul yang disampaikan Riko adalah ….","menambah koleksi buku",["mengadakan pojok cerita","memperpanjang jam buka","melarang siswa membawa gawai"],
 "Riko berkata bukunya perlu ditambah. Pojok cerita dan jam buka adalah usul Nadia.\n**Trik:** perhatikan siapa yang berbicara.")
p.MC("C.2 Kesesuaian teks dan tabel",None,"Pilih **semua** pernyataan yang sesuai dengan teks dan tabel!",[("Pada hari Senin, siswa dapat ke perpustakaan setelah pukul 12.30.",True),("Perpustakaan paling cepat tutup pada hari Jumat.",True),("Usul Nadia dan Riko diterima Pak Umar.",True),("Pada hari Kamis, perpustakaan buka selama 7 jam.",False)],
 "Senin buka sampai 14.00, jadi masih sempat. Jumat tutup pukul 11.00, paling cepat. Pak Umar menambah komik, mengubah jadwal, dan membuka pojok cerita. Kamis buka 07.00–13.00, yaitu 6 jam.\n**Trik:** hitung lama buka dari jam mulai dan jam selesai.")
p.KT("C.2 Kesesuaian teks dan tabel",None,ST,[("Jadwal pada tabel dibuat setelah Nadia memberi masukan.",True),("Pada hari Rabu, perpustakaan tutup pukul 13.00.",False),("Pak Umar menambah sepuluh komik sains.",True)],
 "Pak Umar mengubah jadwal setelah mendengar Nadia (sesuai). Senin sampai Rabu tutup pukul 14.00 (tidak sesuai). Pak Umar memajang sepuluh komik sains (sesuai).\n**Trik:** \"Senin–Rabu\" berarti termasuk hari Rabu.",SS)
p.KT("C.2 Kesesuaian informasi",None,"Tentukan Benar atau Salah setiap kesimpulan berdasarkan percakapan!",[("Pak Umar mau mendengarkan pendapat siswa.",True),("Perpustakaan menjadi lebih ramai pada akhir cerita.",True),("Riko menunggu buku komik sains selama dua hari.",False)],
 "Pak Umar mencatat dan menjalankan usul siswa (benar). Tiga puluh siswa hadir dan buku kembali dipinjam (benar). Riko menunggu dua minggu (salah).\n**Trik:** periksa satuan waktunya: hari atau minggu.")
teks(p,"Menanam Kangkung di Botol",[
"Kangkung mudah ditanam di rumah. Kamu tidak memerlukan kebun yang luas. Botol plastik besar dapat menjadi potnya. Kangkung cepat tumbuh dan kaya gizi. Kamu dapat memanennya sendiri.",
"Siapkan satu botol besar dan gunting. Siapkan juga tanah gembur dan pupuk kandang. Pupuk kandang berasal dari kotoran hewan. Belilah benih kangkung di toko tani. Sediakan paku untuk membuat lubang.",
"Pertama, rendam benih selama satu malam. Benih yang baik akan tenggelam. Buanglah benih yang mengapung. Kedua, potong botol pada sisi panjangnya. Mintalah bantuan orang dewasa. Ketiga, buat beberapa lubang kecil di dasarnya. Air berlebih akan keluar dari lubang itu.",
"Keempat, isi botol dengan tanah dan pupuk. Campurlah sampai rata. Kelima, tanam benih sedalam satu sentimeter. Beri jarak antarbenih agar tidak berdesakan. Terakhir, siram dengan air secukupnya. Letakkan botol di tempat yang terkena matahari.",
"Tunas muncul setelah tiga atau empat hari. Siramlah setiap pagi dan sore. Cabut rumput yang tumbuh di sekitarnya. Kangkung dapat dipanen setelah empat minggu. Potong batangnya, jangan mencabut akarnya. Batang baru akan tumbuh lagi. Kamu dapat memanen beberapa kali. Cuci kangkung sebelum dimasak. Tumis kangkung buatanmu pasti terasa istimewa. Selamat berkebun di rumah!"],
 extra=bagan("Bagan · Urutan menanam kangkung",["Rendam benih semalam","Potong botol","Buat lubang di dasar botol","Isi tanah dan pupuk",". . . . .","Siram dengan air"]))
p.PG("A.3 Bagan",None,"Kegiatan yang tepat untuk mengisi kotak nomor 5 pada bagan adalah ….","tanam benih sedalam satu sentimeter",["buang benih yang mengapung","cabut rumput di sekitarnya","cuci kangkung sebelum dimasak"],
 "Langkah kelima pada paragraf (4) adalah menanam benih sedalam satu sentimeter.\n**Trik:** cocokkan kotak 4 dan 6 dengan teks, lalu cari di antaranya.")
p.PG("A.4 Informasi tersurat",None,"Lubang kecil di dasar botol berguna untuk ….","mengeluarkan air berlebih",["memasukkan benih","tempat tumbuhnya tunas","mengikat botol"],
 "Paragraf (3) menyebut air berlebih akan keluar dari lubang itu.\n**Trik:** baca kalimat tepat setelah \"buat beberapa lubang\".")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** ciri benih atau tanaman kangkung menurut teks!",[("benih yang baik tenggelam di air",True),("tanamannya cepat tumbuh",True),("hanya dapat dipanen satu kali",False),("tunasnya muncul setelah empat minggu",False)],
 "Benih yang baik tenggelam dan kangkung cepat tumbuh. Kangkung dapat dipanen beberapa kali. Tunas muncul setelah tiga atau empat hari.\n**Trik:** bedakan waktu tunas muncul dan waktu panen.")
p.KT("C.2 Kesesuaian teks dan bagan",None,SB,[("Botol dipotong sebelum dilubangi.",True),("Benih direndam setelah botol diisi tanah.",False),("Penyiraman pertama dilakukan setelah benih ditanam.",True)],
 "Memotong langkah 2 dan melubangi langkah 3 (sesuai). Merendam benih adalah langkah pertama (tidak sesuai). Menyiram langkah 6, sesudah menanam (sesuai).\n**Trik:** ubah pernyataan menjadi nomor langkah.",SS)
p.PG("A.1 Kosakata umum",None,"Kata yang memiliki arti **berlawanan** dengan kata **mengapung** adalah ….","tenggelam",["hanyut","berenang","terendam"],
 "Mengapung berarti berada di permukaan air. Lawannya tenggelam, seperti pada paragraf (3).\n**Trik:** teks sudah memberi kedua kata itu secara berdekatan.")
p.MC("C.1 Relevansi",None,"Pilih **semua** kegiatan yang memakai gagasan utama teks!",[("menanam cabai di kaleng bekas",True),("menanam bayam di ember yang bocor",True),("membeli semua sayur di pasar",False),("membiarkan halaman kosong penuh sampah",False)],
 "Gagasan teks adalah menanam sayur di rumah dengan wadah bekas. Kaleng bekas dan ember bocor memakai gagasan itu.\n**Trik:** gantilah kangkung dan botol dengan benda lain.")
teks(p,"Puisi: Hujan di Sawah Kakek",["Awan kelabu menunduk rendah,\nmenyapa sawah yang kehausan.\nRintik pertama jatuh di daun,\npadi-padi menari kegirangan.","Kakek berdiri di pematang,\ntangannya menadah langit.\nKerut di dahinya menghilang,\nseperti retak tanah yang tertutup air.","Katak bernyanyi sepanjang malam,\nkami tidur dengan perut tenang.\nBesok, benih harapan\nakan ditanam lagi."],True)
p.PG("B.1 Ide pokok",None,"Puisi tersebut terutama menceritakan ….","kegembiraan karena hujan turun di sawah",["kesedihan karena sawah kebanjiran","ketakutan mendengar suara katak","kelelahan Kakek mencangkul sawah"],
 "Padi menari kegirangan, kerut di dahi Kakek menghilang, dan keluarga tidur tenang. Semuanya menunjukkan kegembiraan.\n**Trik:** kumpulkan kata yang menunjukkan perasaan.")
p.PG("B.3 Makna ungkapan",None,"Maksud \"sawah yang **kehausan**\" adalah ….","sawah yang kering",["sawah yang luas","petani yang ingin minum","sawah yang siap dipanen"],
 "Sawah tidak dapat merasa haus. Kata itu menggambarkan sawah yang kekurangan air.\n**Trik:** orang haus memerlukan air; begitu juga sawah kering.")
p.KT("B.3 Makna ungkapan",None,BP,[("\"Kerut di dahinya menghilang\" berarti Kakek tidak lagi cemas.",True),("\"Padi-padi menari\" berarti padi dipanen sambil menari.",False),("\"Benih harapan\" menggambarkan harapan akan panen berikutnya.",True)],
 "Dahi berkerut tanda cemas; kerut itu hilang saat hujan turun (benar). Padi bergoyang terkena hujan (salah). Benih yang ditanam membawa harapan panen (benar).\n**Trik:** cari keadaan nyata di balik setiap ungkapan.")
p.PG("C.3 Respons emosional",None,"Suasana yang dirasakan pembaca pada bait terakhir adalah ….","tenang dan penuh harapan",["mencekam dan menakutkan","ramai dan kacau","sedih dan putus asa"],
 "Keluarga tidur dengan tenang dan akan menanam lagi besok. Suasananya damai dan penuh harapan.\n**Trik:** cari kata kunci suasana: tenang, harapan.")
# ============ PAKET 8 ============
b8=p=Paket("bahasa-indonesia-8","Bahasa Indonesia")
teks(p,"Angklung, Musik dari Bambu",[
"Angklung adalah alat musik dari Jawa Barat. Alat musik ini terbuat dari bambu. Bagiannya berupa tabung dan bingkai. Tabung bambu digantung pada bingkainya. Angklung berbunyi ketika digoyangkan.",
"Satu angklung menghasilkan satu nada. Karena itu, sebuah lagu memerlukan banyak pemain. Setiap pemain memegang satu atau dua angklung. Mereka harus menggoyangkannya pada waktu yang tepat. Pemain belajar bekerja sama dan saling mendengarkan.",
"Pembuatan angklung memerlukan kesabaran. Perajin memilih bambu yang cukup tua. Perajin adalah orang yang membuat kerajinan. Bambu dikeringkan selama berbulan-bulan. Bambu kering tidak mudah dimakan serangga. Setelah itu, tabung diraut sampai nadanya tepat.",
"Dahulu, angklung dimainkan saat upacara panen. Masyarakat bersyukur atas hasil padi. Kini angklung tampil di sekolah dan panggung besar. Lagu daerah dan lagu modern dapat dimainkan. Penonton sering diajak bermain bersama.",
"Angklung sudah dikenal di banyak negara. Pada tahun 2010, UNESCO mengakuinya sebagai warisan budaya dunia. Pengakuan itu membuat kita bangga. Namun, kebanggaan saja tidak cukup. Kita perlu mempelajari dan memainkannya. Sekolah dapat membentuk kelompok angklung. Anak-anak dapat berlatih seminggu sekali. Dengan begitu, bunyi angklung tidak akan hilang."])
p.PG("B.1 Ide pokok",None,"Ide pokok paragraf (3) adalah ….","pembuatan angklung memerlukan kesabaran",["bambu dikeringkan berbulan-bulan","perajin membuat kerajinan","serangga memakan bambu"],
 "Kalimat pertama paragraf (3) adalah inti. Kalimat lain menjelaskan langkah yang lama.\n**Trik:** periksa apakah kalimat lain menjelaskan kalimat pertama.")
p.PG("A.4 Informasi tersurat",None,"Sebuah lagu angklung memerlukan banyak pemain karena ….","satu angklung menghasilkan satu nada",["angklung sangat berat","angklung dimainkan saat panen","tabung bambu mudah pecah"],
 "Paragraf (2) menyebut satu angklung menghasilkan satu nada. Lagu mempunyai banyak nada.\n**Trik:** sebabnya ada tepat sebelum kata \"karena itu\".")
p.PG("A.1 Istilah bidang",None,"Orang yang membuat kerajinan disebut ….","perajin",["pemain","penonton","pemusik"],
 "Paragraf (3) menyebut perajin adalah orang yang membuat kerajinan.\n**Trik:** awalan pe- sering menunjukkan orang yang melakukan pekerjaan.")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** ciri angklung menurut teks!",[("terbuat dari bambu",True),("dibunyikan dengan digoyangkan",True),("mempunyai tabung dan bingkai",True),("dibunyikan dengan ditiup",False)],
 "Ketiga ciri pertama ada pada paragraf (1). Angklung tidak ditiup.\n**Trik:** cocokkan kata kerja: digoyangkan, bukan ditiup.")
p.KT("C.2 Kesesuaian informasi",None,SG,[("Angklung hanya dapat memainkan lagu daerah.",False),("Bambu kering lebih tahan terhadap serangga.",True),("Dahulu angklung dimainkan pada upacara panen.",True)],
 "Lagu modern juga dapat dimainkan (tidak sesuai). Bambu kering tidak mudah dimakan serangga (sesuai). Paragraf (4) menyebut upacara panen (sesuai).\n**Trik:** kata \"hanya\" sering membuat pernyataan menjadi salah.",SS)
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** cara menjaga angklung agar tidak hilang menurut teks!",[("mempelajari cara memainkannya",True),("membentuk kelompok angklung di sekolah",True),("menyimpannya di gudang",False),("berlatih seminggu sekali",True)],
 "Paragraf (5) menyebut mempelajari, membentuk kelompok, dan berlatih. Menyimpan di gudang tidak disebutkan.\n**Trik:** cari kalimat ajakan di paragraf terakhir.")
p.PG("A.3 Ikhtisar",None,"Ikhtisar yang paling tepat untuk teks tersebut adalah ….","Angklung adalah alat musik bambu yang dimainkan bersama. Alat musik ini sudah diakui dunia dan perlu dilestarikan.",["Bambu yang tua dikeringkan berbulan-bulan. Setelah itu, bambu diraut sampai nadanya tepat.","Angklung dimainkan saat upacara panen. Masyarakat bersyukur atas hasil padi.","Tabung bambu digantung pada bingkai. Angklung berbunyi ketika digoyangkan."],
 "Pilihan itu memuat pengertian, cara bermain, pengakuan, dan pelestarian. Pilihan lain hanya memuat satu bagian.\n**Trik:** ikhtisar harus mewakili seluruh teks.")
teks(p,"Puisi: Guruku",["Kapur putih di jemarimu\nmenyalakan lampu di kepalaku.\nHuruf demi huruf kaujahit\nmenjadi selimut ilmu.","Kau tidak pernah lelah bertanya,\n\"Siapa yang belum mengerti?\"\nTanganku yang malu-malu\nkausambut dengan senyum.","Suatu hari aku akan terbang,\njauh melewati gerbang sekolah.\nNamun, di setiap langkahku,\nada suaramu yang menuntun."],True)
p.PG("B.1 Ide pokok",None,"Hal utama yang disampaikan puisi tersebut adalah ….","jasa guru yang selalu dikenang murid",["cara menulis huruf dengan kapur","keinginan murid naik pesawat","rasa malu murid baru di sekolah"],
 "Puisi menggambarkan guru yang mengajar dengan sabar. Bait terakhir menunjukkan murid akan selalu mengingatnya.\n**Trik:** lihat siapa yang disapa dengan \"kau\" di setiap bait.")
p.PG("B.3 Makna ungkapan",None,"Maksud baris \"**menyalakan lampu di kepalaku**\" adalah ….","membuat murid menjadi mengerti",["memasang lampu di kelas","membuat kepala murid panas","menyuruh murid belajar malam"],
 "Lampu yang menyala menggambarkan pikiran yang menjadi terang, yaitu mengerti.\n**Trik:** ingat gambar bola lampu di atas kepala saat seseorang mendapat ide.")
p.KT("B.3 Makna ungkapan",None,BP,[("\"Selimut ilmu\" berarti selimut bergambar huruf.",False),("\"Suatu hari aku akan terbang\" berarti murid akan pergi mengejar cita-citanya.",True),("\"Ada suaramu yang menuntun\" berarti nasihat guru tetap diingat.",True)],
 "Selimut ilmu menggambarkan pengetahuan yang melindungi murid (salah). Terbang melewati gerbang sekolah berarti pergi mengejar cita-cita (benar). Suara guru adalah nasihatnya (benar).\n**Trik:** jangan mengartikan kata demi kata.")
p.PG("C.3 Respons emosional",None,"Perasaan murid kepada guru dalam puisi tersebut adalah ….","hormat dan berterima kasih",["marah dan kecewa","takut dan ingin lari","iri dan curiga"],
 "Murid menggambarkan kebaikan guru dan akan selalu mengingat suaranya. Itu tanda hormat dan terima kasih.\n**Trik:** perhatikan apakah kata-katanya baik atau buruk.")
teks(p,"Kucing di Balik Gudang",[
"Suara lirih terdengar dari balik gudang. Fajar mendekat dengan hati-hati. Seekor kucing kurus meringkuk di sana. Kakinya terluka dan berdarah. Kucing itu mendesis ketika didekati. Fajar mundur beberapa langkah.",
"\"Jangan dipegang, nanti dicakar,\" kata Wulan. \"Biarkan saja. Kita terlambat bermain bola.\" Fajar menggeleng. \"Ia kesakitan,\" jawabnya. Fajar berlari pulang mengambil air dan ikan. Ia meletakkannya agak jauh dari kucing itu.",
"Kucing itu tidak langsung makan. Fajar duduk diam menunggu. Sepuluh menit kemudian, kucing itu merangkak keluar. Ia makan dengan lahap. Wulan memperhatikan dari jauh. Hatinya mulai tergerak. Ia melepas syalnya untuk alas tidur kucing.",
"Mereka memanggil Bu Sinta, dokter hewan. Bu Sinta membersihkan luka kucing itu. \"Beri makan dua kali sehari,\" pesannya. \"Jangan paksa ia bermain dulu.\" Fajar dan Wulan membagi tugas. Fajar datang pagi, Wulan datang sore. Mereka mencatatnya di buku.",
"Tiga minggu berlalu. Luka kucing itu sembuh. Kini bulunya bersih dan mengilap. Kucing itu tidak lagi mendesis. Ia menggosokkan kepala ke kaki Wulan. \"Dulu aku ingin meninggalkannya,\" kata Wulan. \"Untung kamu tidak mau.\" Fajar tersenyum. Mereka menamai kucing itu Harapan."])
p.PG("A.4 Informasi tersurat",None,"Benda yang dipakai Wulan sebagai alas tidur kucing adalah ….","syal",["tas","jaket","karung"],
 "Paragraf (3) menyebut Wulan melepas syalnya untuk alas tidur kucing.\n**Trik:** cari nama tokoh dan kata \"alas\".")
p.PG("B.1 Watak tokoh",None,"Watak Fajar yang terlihat pada paragraf (2) dan (3) adalah ….","penyayang dan sabar",["ceroboh dan pelupa","penakut dan manja","tidak peduli dan malas"],
 "Fajar mengambil air dan ikan, lalu duduk diam menunggu kucing itu makan. Ia penyayang dan sabar.\n**Trik:** cari bukti untuk kedua sifat dalam pilihan.")
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** pesan atau tindakan Bu Sinta!",[("membersihkan luka kucing",True),("menyuruh memberi makan dua kali sehari",True),("melarang memaksa kucing bermain",True),("membawa kucing pulang ke rumahnya",False)],
 "Ketiga hal pertama ada pada paragraf (4). Bu Sinta tidak membawa kucing itu pulang.\n**Trik:** baca hanya paragraf yang memuat nama Bu Sinta.")
p.PG("B.3 Makna ungkapan",None,"Ungkapan \"**hatinya mulai tergerak**\" berarti Wulan mulai ….","merasa iba dan ingin menolong",["merasa sakit di dadanya","ingin segera bermain bola","takut kepada kucing"],
 "Setelah itu Wulan memberikan syalnya. Jadi ia mulai merasa iba.\n**Trik:** lihat perbuatan tokoh tepat sesudah ungkapan.")
p.PG("B.2 Perubahan objek",None,"Perubahan yang terjadi pada kucing dari awal sampai akhir cerita adalah ….","dari takut manusia menjadi jinak",["dari gemuk menjadi kurus","dari jinak menjadi galak","dari sehat menjadi terluka"],
 "Awalnya kucing itu mendesis. Akhirnya ia menggosokkan kepala ke kaki Wulan.\n**Trik:** bandingkan perilaku kucing pada paragraf (1) dan (5).")
p.KT("C.2 Kesesuaian informasi",None,BS,[("Wulan ingin menolong kucing sejak pertama melihatnya.",False),("Fajar mendapat tugas memberi makan pada pagi hari.",True),("Kucing langsung makan ketika diberi ikan.",False)],
 "Wulan awalnya ingin membiarkannya (salah). Fajar datang pagi dan Wulan datang sore (benar). Kucing baru makan sepuluh menit kemudian (salah).\n**Trik:** cari kata \"langsung\" dan \"sejak\" lalu periksa waktunya.")
p.PG("B.1 Amanat",None,"Pesan cerita tersebut adalah ….","sayangilah makhluk hidup yang membutuhkan pertolongan",["jangan pernah mendekati hewan apa pun","bermain lebih penting daripada menolong","serahkan semua tugas kepada orang lain"],
 "Pertolongan Fajar dan Wulan membuat kucing itu sembuh. Pesannya: sayangilah makhluk hidup.\n**Trik:** lihat akibat dari perbuatan tokoh.")
p.PG("C.1 Relevansi dengan kehidupan",None,"Perbuatan yang paling mirip dengan perbuatan Fajar adalah ….","mengembalikan anak burung yang jatuh ke sarangnya",["mengejar ayam tetangga","memotret kucing yang sakit lalu pergi","mengurung kupu-kupu dalam botol"],
 "Fajar menolong hewan yang lemah. Mengembalikan anak burung ke sarang juga menolong hewan yang lemah.\n**Trik:** cari pilihan yang benar-benar menolong.")
teks(p,"Membuat Wedang Jahe",[
"Udara malam terasa dingin. Wedang jahe dapat menghangatkan badan. Wedang adalah minuman hangat dari Jawa. Bahannya mudah ditemukan di dapur. Mari membuat empat gelas wedang jahe!",
"Siapkan dua ruas jahe segar. Siapkan pula gula merah dan serai. Kamu memerlukan lima gelas air. Sediakan panci, saringan, dan sendok. Mintalah orang dewasa menyalakan kompor.",
"Pertama, cuci jahe sampai bersih. Kulitnya tidak perlu dikupas. Kedua, bakar jahe sebentar di atas api. Jahe bakar berbau lebih harum. Ketiga, memarkan jahe dan serai. Memarkan berarti memukul sampai pecah. Sari jahe akan mudah keluar.",
"Keempat, rebus air sampai mendidih. Masukkan jahe dan serai ke dalam panci. Kecilkan api, lalu tunggu lima belas menit. Air rebusan akan berubah kekuningan. Kelima, masukkan gula merah. Aduk perlahan sampai gula larut.",
"Terakhir, saring wedang ke dalam gelas. Ampas jahe tertinggal di saringan. Tunggu sebentar agar tidak terlalu panas. Wedang jahe siap diminum. Rasanya manis dan sedikit pedas. Perutmu akan terasa hangat. Sajikan bersama singkong rebus. Keluargamu pasti menyukainya. Simpan sisa wedang di dalam termos. Kamu masih bisa meminumnya nanti. Jangan lupa mencuci peralatan. Dapur bersih membuat Ibu senang."],
 extra=bagan("Bagan · Urutan membuat wedang jahe",["Cuci jahe",". . . . .","Memarkan jahe dan serai","Rebus jahe dan serai","Masukkan gula merah","Saring ke dalam gelas"]))
p.PG("A.3 Bagan",None,"Kegiatan yang tepat untuk mengisi kotak nomor 2 pada bagan adalah ….","bakar jahe sebentar",["kupas kulit jahe","aduk sampai gula larut","sajikan bersama singkong rebus"],
 "Langkah kedua pada paragraf (3) adalah membakar jahe sebentar. Kulit jahe justru tidak perlu dikupas.\n**Trik:** baca langkah di antara mencuci dan memarkan.")
p.PG("A.4 Informasi tersurat",None,"Tujuan jahe dimemarkan adalah agar ….","sarinya mudah keluar",["warnanya tetap putih","kulitnya mudah dikupas","rasanya tidak pedas"],
 "Paragraf (3) menyebut sari jahe akan mudah keluar.\n**Trik:** tujuan ditulis sesudah penjelasan kata memarkan.")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** ciri wedang jahe menurut teks!",[("rasanya manis dan sedikit pedas",True),("menghangatkan badan",True),("disajikan dengan es batu",False),("berwarna kekuningan saat direbus",True)],
 "Paragraf (1), (4), dan (5) memuat ketiga ciri itu. Wedang adalah minuman hangat, jadi tidak memakai es batu.\n**Trik:** periksa rasa, warna, dan kegunaannya.")
p.KT("C.2 Kesesuaian teks dan bagan",None,SB,[("Gula merah dimasukkan setelah jahe direbus.",True),("Jahe dimemarkan sebelum dibakar.",False),("Penyaringan adalah langkah terakhir pada bagan.",True)],
 "Merebus langkah 4 dan gula langkah 5 (sesuai). Jahe dibakar dulu, baru dimemarkan (tidak sesuai). Menyaring ada pada kotak 6 (sesuai).\n**Trik:** pakai nomor kotak untuk membandingkan urutan.",SS)
p.PG("A.1 Kosakata umum",None,"Kata **ampas** pada paragraf (5) berarti ….","sisa bahan yang sudah diambil sarinya",["air rebusan yang hangat","alat untuk menyaring","gula yang belum larut"],
 "Ampas jahe tertinggal di saringan setelah airnya dituang. Jadi ampas adalah sisa bahan.\n**Trik:** bayangkan apa yang tersisa di saringan.")
p.MC("C.1 Relevansi",None,"Pilih **semua** sikap di dapur yang sesuai dengan isi teks!",[("meminta orang dewasa menyalakan kompor",True),("mencuci peralatan setelah dipakai",True),("meminum air yang baru mendidih",False),("bermain di dekat api",False)],
 "Teks meminta bantuan orang dewasa dan mengingatkan mencuci peralatan. Minuman harus ditunggu agar tidak terlalu panas.\n**Trik:** utamakan pilihan yang aman dan bersih.")
teks(p,"Pengumuman Karyawisata",[
"Siswa kelas 6 yang berbahagia. Sekolah kita akan mengadakan karyawisata. Tujuannya adalah Museum Kota dan Kebun Raya. Kegiatan ini dilaksanakan hari Kamis, 21 Mei. Semua siswa kelas 6 boleh ikut.",
"Siswa berkumpul di halaman sekolah pukul 06.30. Bus berangkat tepat pukul 07.00. Bus tidak menunggu siswa yang terlambat. Setiap bus didampingi dua guru. Siswa duduk sesuai nomor kursinya. Nomor kursi dibagikan sehari sebelumnya.",
"Pakailah seragam olahraga dan sepatu. Bawalah bekal, air minum, dan alat tulis. Jangan membawa barang berharga. Siswa yang mudah mabuk perjalanan membawa obat. Obat itu harus dititipkan kepada guru.",
"Di museum, siswa mengisi lembar pengamatan. Dilarang menyentuh benda pajangan. Di Kebun Raya, siswa mengamati sepuluh tanaman. Siswa dilarang memetik bunga dan daun. Buanglah sampah pada tempatnya. Setelah itu, kita makan siang bersama.",
"Surat izin orang tua dikumpulkan paling lambat Senin, 18 Mei. Serahkan surat itu kepada wali kelas. Siswa tanpa surat izin tidak dapat ikut. Biaya kegiatan ditanggung sekolah. Laporan pengamatan dikumpulkan hari Jumat. Laporan terbaik akan dipajang di mading. Tanyakan hal yang belum jelas kepada Pak Yusuf. Jagalah nama baik sekolah kita. Sampai jumpa hari Kamis!"],
 extra=tabel("Tabel · Jadwal karyawisata",["Pukul","Tempat","Kegiatan"],[["08.00–10.00","Museum Kota","Mengisi lembar"],["10.30–12.00","Kebun Raya","Mengamati"],["12.00–13.00","Kebun Raya","Makan siang"],["13.00–14.00","Bus","Pulang"]],[14,114,220]))
p.PG("A.3 Tabel",None,"Menurut tabel, lama siswa berada di Museum Kota adalah ….","2 jam",["1 jam","1 jam 30 menit","3 jam"],
 "Kegiatan di museum pukul 08.00 sampai 10.00, yaitu 2 jam.\n**Trik:** kurangkan jam mulai dari jam selesai.")
p.PG("A.4 Informasi tersurat",None,"Surat izin orang tua diserahkan kepada ….","wali kelas",["Pak Yusuf","petugas museum","sopir bus"],
 "Paragraf (5) menyebut surat itu diserahkan kepada wali kelas. Pak Yusuf adalah tempat bertanya.\n**Trik:** bedakan \"serahkan\" dan \"tanyakan\".")
p.MC("C.2 Kesesuaian teks dan tabel",None,"Pilih **semua** pernyataan yang sesuai dengan teks dan tabel!",[("Siswa mengamati tanaman mulai pukul 10.30.",True),("Makan siang dilakukan di Kebun Raya.",True),("Kegiatan di museum dimulai satu jam setelah bus berangkat.",True),("Laporan dikumpulkan sebelum karyawisata.",False)],
 "Tabel menyebut mengamati pukul 10.30 dan makan siang di Kebun Raya. Bus berangkat 07.00 dan kegiatan museum mulai 08.00. Laporan dikumpulkan hari Jumat, sesudah karyawisata hari Kamis.\n**Trik:** urutkan harinya: Senin, Kamis, Jumat.")
p.KT("C.2 Kesesuaian teks dan tabel",None,ST,[("Siswa mengisi lembar pengamatan sebelum makan siang.",True),("Siswa membayar biaya bus sendiri.",False),("Kegiatan di Kebun Raya berlangsung sampai pukul 13.00.",True)],
 "Lembar diisi pukul 08.00–10.00, makan siang pukul 12.00 (sesuai). Biaya ditanggung sekolah (tidak sesuai). Makan siang masih di Kebun Raya sampai 13.00 (sesuai).\n**Trik:** gabungkan dua baris tabel yang tempatnya sama.",SS)
p.KT("C.2 Kesesuaian informasi",None,"Tentukan Benar atau Salah setiap kesimpulan berdasarkan pengumuman!",[("Siswa yang datang pukul 07.10 akan ditinggal bus.",True),("Siswa tanpa surat izin tetap boleh ikut.",False),("Obat mabuk perjalanan disimpan oleh guru.",True)],
 "Bus berangkat tepat pukul 07.00 dan tidak menunggu (benar). Tanpa surat izin siswa tidak dapat ikut (salah). Obat dititipkan kepada guru (benar).\n**Trik:** bayangkan aturan itu terjadi pada seorang siswa.")
# ============ PAKET 9 ============
b9=p=Paket("bahasa-indonesia-9","Bahasa Indonesia")
teks(p,"Semut yang Bekerja Sama",[
"Semut adalah serangga yang hidup berkelompok. Kelompok semut disebut koloni. Satu koloni dapat berisi ribuan semut. Mereka tinggal di dalam sarang. Sarang semut mempunyai banyak lorong dan kamar.",
"Setiap semut mempunyai tugas. Ratu semut bertugas bertelur. Semut pekerja mencari makanan. Mereka juga merawat telur dan membersihkan sarang. Sebagian semut menjaga pintu sarang. Musuh yang datang akan digigit bersama-sama.",
"Semut tidak berbicara seperti manusia. Mereka berkomunikasi dengan bau. Semut yang menemukan makanan meninggalkan jejak bau. Semut lain mengikuti jejak itu. Karena itu, semut sering berjalan berbaris. Jejak bau hilang jika terhapus air. Barisan semut pun menjadi kacau.",
"Semut mempunyai tubuh yang kuat. Ia dapat mengangkat beban yang lebih berat dari tubuhnya. Makanan besar dibawa beramai-ramai. Dengan cara itu, pekerjaan menjadi ringan. Makanan lalu disimpan di dalam sarang.",
"Semut berguna bagi alam. Lorong sarangnya membuat tanah menjadi gembur. Udara dan air mudah masuk ke tanah. Semut juga memakan sisa makhluk yang mati. Beberapa jenis semut membantu menyebarkan biji. Kita sering mengusir semut dari dapur. Simpanlah makanan di wadah tertutup. Semut tidak akan datang lagi. Kita tidak perlu membunuhnya."])
p.PG("B.1 Ide pokok",None,"Ide pokok paragraf (3) adalah ….","semut berkomunikasi dengan bau",["semut berjalan berbaris","air menghapus jejak semut","semut menemukan makanan"],
 "Paragraf (3) menjelaskan cara semut memakai bau. Berjalan berbaris adalah akibatnya.\n**Trik:** tanyakan, \"Semua kalimat ini menjelaskan apa?\"")
p.PG("A.4 Informasi tersurat",None,"Tanah menjadi gembur karena ….","lorong sarang semut",["jejak bau semut","telur ratu semut","biji yang disebarkan semut"],
 "Paragraf (5) menyebut lorong sarang membuat tanah menjadi gembur.\n**Trik:** cari kata \"gembur\" di teks.")
p.PG("A.1 Istilah bidang",None,"Istilah **koloni** dalam teks berarti ….","kelompok semut",["pintu sarang","semut penjaga","jejak bau"],
 "Paragraf (1) menyebut kelompok semut disebut koloni.\n**Trik:** arti istilah ada di sebelah kata \"disebut\".")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** tugas semut pekerja menurut teks!",[("mencari makanan",True),("merawat telur",True),("membersihkan sarang",True),("bertelur",False)],
 "Tiga tugas pertama ada pada paragraf (2). Yang bertelur adalah ratu semut.\n**Trik:** bedakan tugas ratu dan tugas pekerja.")
p.KT("C.2 Kesesuaian informasi",None,SG,[("Semut hidup sendiri-sendiri.",False),("Barisan semut menjadi kacau jika jejak baunya terhapus.",True),("Semut hanya dapat mengangkat beban yang lebih ringan dari tubuhnya.",False)],
 "Semut hidup berkelompok (tidak sesuai). Jejak yang terhapus air membuat barisan kacau (sesuai). Semut dapat mengangkat beban yang lebih berat dari tubuhnya (tidak sesuai).\n**Trik:** cari kata yang berlawanan arti dengan isi teks.",SS)
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** manfaat semut bagi alam menurut teks!",[("membuat tanah gembur",True),("menyebarkan biji",True),("memakan sisa makhluk yang mati",True),("menghasilkan madu",False)],
 "Ketiga manfaat pertama ada pada paragraf (5). Madu tidak disebutkan.\n**Trik:** jawab dari teks, bukan dari pengetahuan tentang serangga lain.")
p.PG("A.3 Ikhtisar",None,"Ikhtisar yang paling tepat untuk teks tersebut adalah ….","Semut hidup berkelompok dan saling membagi tugas. Hewan kecil ini juga berguna bagi alam.",["Semut mengikuti jejak bau. Jejak itu dapat hilang jika terhapus air.","Ratu semut bertugas bertelur. Semut pekerja merawat telur itu.","Semut sering masuk ke dapur. Karena itu, makanan disimpan di wadah tertutup."],
 "Pilihan itu memuat cara hidup, pembagian tugas, dan manfaat semut. Pilihan lain hanya memuat satu bagian.\n**Trik:** cocokkan ikhtisar dengan judul teks.")
teks(p,"Jam Dinding Kakek",[
"Jam dinding Kakek berhenti berdetak. Jarumnya diam di angka tiga. \"Buang saja, Kek,\" kata Dimas. \"Jam di ponsel lebih tepat.\" Kakek hanya tersenyum. Ia menurunkan jam itu perlahan.",
"\"Jam ini hadiah dari Nenek,\" kata Kakek. \"Nenek menabung dua tahun untuk membelinya.\" Dimas terdiam. Nenek sudah meninggal tahun lalu. Ia baru tahu cerita itu. Wajah Dimas terasa panas.",
"Esoknya, Dimas membawa jam itu ke Pak Wira. Pak Wira adalah tukang jam di pasar. \"Rodanya aus,\" kata Pak Wira. \"Biayanya lima puluh ribu rupiah.\" Uang Dimas hanya dua puluh ribu. Dimas berpikir sejenak. \"Bolehkah saya membantu di sini?\" tanyanya.",
"Selama enam hari, Dimas menyapu toko Pak Wira. Ia juga mengelap kaca lemari. Tangannya pegal, tetapi ia tidak mengeluh. Pada hari terakhir, Pak Wira mengajarinya memasang roda. Tik, tok, tik, tok. Jam itu berdetak lagi!",
"Dimas membungkus jam itu dengan rapi. Ia menyerahkannya kepada Kakek. Tangan Kakek gemetar membuka bungkusnya. Matanya basah ketika mendengar bunyi jam. \"Sekarang aku mengerti, Kek,\" kata Dimas. \"Barang ini tidak dapat diganti.\" Kakek memeluk Dimas lama sekali. Mereka menggantung jam itu bersama-sama. Setiap pagi, kini Dimas yang memutar kuncinya."])
p.PG("A.4 Informasi tersurat",None,"Jam dinding Kakek rusak karena ….","rodanya aus",["jatuh dari dinding","kacanya pecah","jarumnya hilang"],
 "Pada paragraf (3), Pak Wira berkata rodanya aus.\n**Trik:** cari ucapan tokoh yang ahli memperbaiki jam.")
p.PG("B.1 Watak tokoh",None,"Dimas menyapu toko selama enam hari tanpa mengeluh. Hal itu menunjukkan bahwa ia ….","bertanggung jawab",["suka pamer","mudah menyerah","ingin dipuji"],
 "Dimas bekerja sampai selesai untuk memperbaiki jam. Itu tanda ia bertanggung jawab.\n**Trik:** perhatikan alasan dan cara tokoh bekerja.")
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** pekerjaan yang dilakukan Dimas di toko Pak Wira!",[("menyapu toko",True),("mengelap kaca lemari",True),("belajar memasang roda jam",True),("melayani pembeli",False)],
 "Ketiga pekerjaan pertama ada pada paragraf (4). Melayani pembeli tidak disebutkan.\n**Trik:** baca paragraf (4) kata demi kata.")
p.PG("B.3 Makna ungkapan",None,"\"**Wajah Dimas terasa panas**\" pada paragraf (2) menunjukkan bahwa Dimas ….","merasa malu dan bersalah",["sedang demam","kepanasan di dapur","marah kepada Kakek"],
 "Dimas baru saja menyuruh membuang jam pemberian Nenek. Setelah tahu ceritanya, ia merasa malu.\n**Trik:** tanyakan apa yang baru diketahui tokoh.")
p.PG("B.2 Perubahan karakter",None,"Pandangan Dimas terhadap jam itu berubah dari ….","menganggapnya tidak berguna menjadi menghargainya",["menyukainya menjadi membencinya","takut kepadanya menjadi berani","ingin menjualnya menjadi ingin membuangnya"],
 "Awalnya Dimas berkata, \"Buang saja.\" Akhirnya ia berkata barang itu tidak dapat diganti.\n**Trik:** bandingkan dua ucapan tokoh tentang benda yang sama.")
p.KT("C.2 Kesesuaian informasi",None,BS,[("Uang Dimas cukup untuk membayar biaya perbaikan.",False),("Nenek menabung dua tahun untuk membeli jam itu.",True),("Dimas ikut merawat jam itu setelah diperbaiki.",True)],
 "Biayanya Rp50.000, uang Dimas Rp20.000 (salah). Kakek menceritakan tabungan Nenek (benar). Setiap pagi Dimas memutar kuncinya (benar).\n**Trik:** bandingkan angka di dalam cerita.")
p.PG("B.1 Amanat",None,"Amanat cerita tersebut adalah ….","hargailah barang yang menyimpan kenangan",["selalu gunakan barang yang paling baru","jangan pernah meminta bantuan orang lain","barang rusak harus segera dibuang"],
 "Jam itu berharga karena kenangan tentang Nenek. Dimas belajar menghargainya.\n**Trik:** lihat ucapan Dimas pada paragraf terakhir.")
p.PG("C.1 Relevansi dengan kehidupan",None,"Tindakan yang paling sesuai dengan pesan cerita adalah ….","merawat album foto lama milik keluarga",["membeli tas baru setiap bulan","menjual hadiah dari sahabat","membuang buku catatan Ayah tanpa bertanya"],
 "Album foto lama menyimpan kenangan keluarga, seperti jam Kakek. Merawatnya sesuai dengan pesan cerita.\n**Trik:** cari benda lain yang juga menyimpan kenangan.")
teks(p,"Membuat Jam Matahari",[
"Dahulu orang belum mempunyai jam tangan. Mereka melihat bayangan untuk mengetahui waktu. Alatnya disebut jam matahari. Kita dapat membuatnya dengan mudah. Alat ini hanya bekerja saat matahari bersinar.",
"Siapkan piring kertas dan sebatang pensil. Siapkan juga spidol dan tanah liat. Kamu memerlukan jam biasa sebagai pembanding. Pilihlah hari yang cerah. Mulailah kegiatan pada pagi hari.",
"Pertama, buat lubang di tengah piring. Lubangnya sebesar batang pensil. Kedua, masukkan pensil ke dalam lubang itu. Ketiga, tahan pensil dengan tanah liat. Pensil harus berdiri tegak. Pensil yang miring membuat bayangan keliru.",
"Keempat, letakkan piring di halaman yang terbuka. Tempat itu tidak boleh terhalang pohon. Kelima, beri tanda pada bayangan pensil pukul 08.00. Tulislah angka 8 di ujung bayangannya. Ulangi setiap satu jam sampai pukul 16.00.",
"Selama kegiatan, piring tidak boleh digeser. Tandai letaknya dengan batu kecil. Keesokan harinya, amati kembali bayangannya. Bayangan akan menunjuk angka yang tepat. Bayangan bergerak karena bumi berputar. Pada pagi dan sore, bayangan tampak panjang. Pada siang hari, bayangan menjadi pendek. Catatlah hasil pengamatanmu di buku. Bandingkan dengan catatan temanmu. Jam matahari tidak dapat dipakai pada malam hari. Alat sederhana ini mengajari kita tentang waktu."],
 extra=bagan("Bagan · Urutan membuat jam matahari",["Buat lubang di tengah piring","Masukkan pensil","Tahan pensil dengan tanah liat",". . . . .","Tandai bayangan pukul 08.00","Ulangi setiap satu jam"]))
p.PG("A.3 Bagan",None,"Kegiatan yang tepat untuk mengisi kotak nomor 4 pada bagan adalah ….","letakkan piring di halaman terbuka",["amati bayangan keesokan harinya","siapkan piring dan pensil","catat hasil pengamatan di buku"],
 "Langkah keempat pada paragraf (4) adalah meletakkan piring di halaman terbuka.\n**Trik:** cari langkah di antara \"ketiga\" dan \"kelima\".")
p.PG("A.4 Informasi tersurat",None,"Bayangan pensil bergerak karena ….","bumi berputar",["piring digeser","pensil miring","angin bertiup"],
 "Paragraf (5) menyebut bayangan bergerak karena bumi berputar. Piring justru tidak boleh digeser.\n**Trik:** cari kata \"karena\" di dekat kata \"bayangan\".")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** ciri jam matahari menurut teks!",[("memerlukan sinar matahari",True),("memakai bayangan untuk menunjukkan waktu",True),("dapat dipakai pada malam hari",False),("memerlukan baterai",False)],
 "Jam matahari memakai bayangan dan bekerja saat matahari bersinar. Alat ini tidak dapat dipakai pada malam hari. Baterai tidak disebutkan.\n**Trik:** nama alatnya sudah memberi petunjuk.")
p.KT("C.2 Kesesuaian teks dan bagan",None,SB,[("Pensil dimasukkan sebelum ditahan dengan tanah liat.",True),("Penandaan bayangan dimulai pukul 16.00.",False),("Piring dilubangi pada langkah pertama.",True)],
 "Memasukkan pensil langkah 2, menahannya langkah 3 (sesuai). Penandaan dimulai pukul 08.00 (tidak sesuai). Membuat lubang adalah langkah pertama (sesuai).\n**Trik:** bedakan waktu mulai dan waktu selesai.",SS)
p.PG("A.1 Kosakata umum",None,"Kata **keliru** pada paragraf (3) memiliki arti yang sama dengan kata ….","salah",["tepat","pendek","jelas"],
 "Pensil yang miring membuat bayangan tidak menunjuk waktu yang benar. Jadi keliru berarti salah.\n**Trik:** ganti kata itu dengan setiap pilihan, lalu baca kalimatnya.")
p.MC("C.1 Relevansi",None,"Pilih **semua** kejadian yang dapat dijelaskan dengan isi teks!",[("bayangan tiang bendera tampak pendek pada siang hari",True),("bayangan pohon berpindah dari pagi ke sore",True),("lampu kamar menyala pada malam hari",False),("air mendidih ketika dipanaskan",False)],
 "Teks menjelaskan bayangan yang bergerak dan berubah panjangnya. Lampu dan air mendidih tidak berhubungan dengan bayangan matahari.\n**Trik:** cari kejadian yang memuat bayangan.")
teks(p,"Puisi: Lampu Jalan",["Ia berdiri sendiri di tikungan,\ntidak pernah meminta teman.\nSaat semua pintu terkunci,\nmatanya tetap terjaga.","Hujan memukul kepalanya,\nangin menggoyang tubuhnya.\nIa hanya diam\ndan terus membagi cahaya.","Aku pulang mengaji malam itu,\njalan gelap menjadi jinak.\nTerima kasih, penjaga sunyi,\naku ingin setia sepertimu."],True)
p.PG("B.1 Ide pokok",None,"Hal utama yang digambarkan puisi tersebut adalah ….","kesetiaan lampu jalan menerangi orang lain",["ketakutan anak pada jalan gelap","kerusakan lampu karena hujan","kesepian orang yang tinggal di tikungan"],
 "Lampu tetap menyala walau sendiri, kehujanan, dan ditiup angin. Penyair ingin setia sepertinya.\n**Trik:** baris terakhir sering memuat inti puisi.")
p.PG("B.3 Makna ungkapan",None,"Maksud baris \"**matanya tetap terjaga**\" adalah ….","lampu itu tetap menyala",["orang di tikungan tidak tidur","lampu itu mempunyai mata","pintu rumah tetap terbuka"],
 "Mata lampu adalah cahayanya. Terjaga berarti cahayanya tidak padam.\n**Trik:** bayangkan bagian lampu yang mirip mata.")
p.KT("B.3 Makna ungkapan",None,BP,[("\"Hujan memukul kepalanya\" berarti air hujan mengenai lampu.",True),("\"Jalan gelap menjadi jinak\" berarti jalan tidak lagi menakutkan.",True),("\"Penjaga sunyi\" adalah satpam yang berkeliling.",False)],
 "Hujan jatuh mengenai lampu (benar). Cahaya membuat jalan tidak menakutkan (benar). Penjaga sunyi adalah sebutan untuk lampu jalan (salah).\n**Trik:** ingat siapa yang diajak bicara dalam puisi.")
p.PG("C.3 Respons emosional",None,"Perasaan tokoh aku kepada lampu jalan adalah ….","kagum dan berterima kasih",["takut dan curiga","kesal dan bosan","sedih dan kecewa"],
 "Tokoh aku mengucapkan terima kasih dan ingin meniru kesetiaannya. Itu tanda kagum.\n**Trik:** cari ucapan langsung tokoh aku.")
teks(p,"Percakapan di Puskesmas",[
"Pagi itu, Ibu mengantar Lala ke puskesmas. Pipi Lala bengkak sebelah. Dokter Hana menyambut mereka dengan ramah. \"Apa yang sakit, Lala?\" tanya Dokter Hana. \"Gigi belakang saya, Dok,\" jawab Lala lirih.",
"Dokter Hana memeriksa gigi Lala. \"Gigimu berlubang,\" katanya. \"Seberapa sering kamu menyikat gigi?\" Lala melirik Ibu. \"Hanya waktu mandi pagi,\" jawabnya. \"Malamnya saya sering lupa.\"",
"\"Sisa makanan menempel sepanjang malam,\" kata Dokter Hana. \"Kuman mengubahnya menjadi asam. Asam itu merusak gigi.\" Lala mengangguk pelan. \"Saya juga suka permen, Dok,\" katanya. \"Boleh, tetapi jangan setiap hari,\" pesan Dokter Hana.",
"Dokter Hana membersihkan lubang gigi itu. Lala menggenggam tangan Ibu erat-erat. Lubang itu lalu ditambal. \"Sudah selesai!\" kata Dokter Hana. Lala terkejut. Ternyata rasanya tidak semenakutkan bayangannya.",
"\"Sikatlah gigi dua kali sehari,\" pesan Dokter Hana. \"Lakukan setelah sarapan dan sebelum tidur.\" Ia memberi Lala kartu jadwal. \"Periksalah gigi setiap enam bulan,\" tambahnya. Ibu mencatat jadwal dokter di dinding. Malam itu, Lala menyikat gigi tanpa disuruh. Ia menempelkan kartunya di cermin. Seminggu kemudian, kartunya penuh tanda centang. \"Ibu bangga kepadamu,\" kata Ibu. Lala tersenyum memperlihatkan giginya."],
 extra=tabel("Tabel · Jadwal poli puskesmas",["Hari","Poli gigi","Poli anak"],[["Senin","08.00–11.00","08.00–12.00"],["Rabu","08.00–11.00","Tutup"],["Jumat","08.00–10.00","08.00–10.00"],["Sabtu","Tutup","08.00–11.00"]],[14,110,230]))
p.PG("A.3 Tabel",None,"Menurut tabel, poli gigi **tidak** melayani pasien pada hari ….","Sabtu",["Senin","Rabu","Jumat"],
 "Pada baris Sabtu, kolom poli gigi berisi \"Tutup\". Pada hari Rabu yang tutup adalah poli anak.\n**Trik:** pastikan kolom yang dibaca adalah poli gigi.")
p.PG("A.4 Informasi tersurat",None,"Menurut Dokter Hana, waktu yang tepat untuk menyikat gigi adalah ….","setelah sarapan dan sebelum tidur",["hanya waktu mandi pagi","setiap selesai makan permen","sebelum pergi ke puskesmas"],
 "Pesan itu ada pada paragraf (5). Menyikat hanya waktu mandi pagi adalah kebiasaan lama Lala.\n**Trik:** bedakan ucapan dokter dan ucapan Lala.")
p.MC("C.2 Kesesuaian teks dan tabel",None,"Pilih **semua** pernyataan yang sesuai dengan teks dan tabel!",[("Gigi Lala tidak mungkin diperiksa di poli gigi pada hari Sabtu.",True),("Pada hari Senin, poli gigi tutup lebih awal daripada poli anak.",True),("Pada hari Jumat, kedua poli buka selama dua jam.",True),("Pada hari Rabu, kedua poli melayani pasien.",False)],
 "Poli gigi tutup pada hari Sabtu. Senin poli gigi sampai 11.00 dan poli anak sampai 12.00. Jumat keduanya 08.00–10.00. Rabu poli anak tutup.\n**Trik:** tunjuk baris dan kolomnya dengan jari.")
p.KT("C.2 Kesesuaian teks dan tabel",None,ST,[("Lala harus memeriksakan gigi lagi enam bulan kemudian.",True),("Poli gigi buka empat hari dalam satu minggu.",False),("Dokter Hana melarang Lala makan permen selamanya.",False)],
 "Dokter meminta pemeriksaan setiap enam bulan (sesuai). Poli gigi buka Senin, Rabu, dan Jumat, yaitu tiga hari (tidak sesuai). Permen boleh, tetapi jangan setiap hari (tidak sesuai).\n**Trik:** jangan menghitung hari yang bertanda \"Tutup\".",SS)
p.KT("C.2 Kesesuaian informasi",None,"Tentukan Benar atau Salah setiap kesimpulan berdasarkan percakapan!",[("Gigi Lala berlubang karena ia jarang menyikat gigi pada malam hari.",True),("Kebiasaan Lala berubah menjadi lebih baik.",True),("Lala merasa penambalan gigi lebih menakutkan daripada bayangannya.",False)],
 "Dokter menjelaskan sisa makanan yang menempel sepanjang malam (benar). Lala kini menyikat gigi tanpa disuruh (benar). Rasanya ternyata tidak semenakutkan bayangannya (salah).\n**Trik:** perhatikan kata \"ternyata\" dan \"tidak\".")
# ============ PAKET 10 ============
b10=p=Paket("bahasa-indonesia-10","Bahasa Indonesia")
teks(p,"Candi Borobudur",[
"Candi Borobudur berada di Magelang, Jawa Tengah. Candi ini dibangun lebih dari seribu tahun lalu. Bangunannya sangat besar dan megah. Borobudur adalah candi Buddha terbesar di dunia. Setiap tahun banyak orang mengunjunginya.",
"Candi ini tersusun dari batu gunung. Batu-batu itu dipotong lalu disusun. Para pekerja tidak memakai semen. Batu dibuat saling mengunci seperti mainan susun. Karena itu, bangunannya tetap kokoh.",
"Dinding candi penuh dengan relief. Relief adalah gambar yang dipahat pada batu. Relief itu menceritakan kehidupan masa lalu. Ada gambar kapal, petani, dan pemain musik. Pengunjung dapat membacanya seperti buku cerita. Pembuatannya memerlukan ketelitian yang tinggi.",
"Di bagian atas terdapat stupa. Bentuk stupa menyerupai lonceng. Stupa terbesar berada di puncak candi. Dari sana, pemandangan gunung terlihat indah. Banyak orang datang pada pagi hari.",
"Borobudur pernah tertimbun tanah dan semak. Candi itu ditemukan kembali pada tahun 1814. Setelah itu, candi dibersihkan dan diperbaiki. Pada tahun 1991, UNESCO menetapkannya sebagai warisan dunia. Pengunjung harus ikut merawatnya. Jangan mencoret atau memanjat stupa. Bawalah kembali sampahmu. Injakan kaki yang terlalu banyak membuat batu aus. Karena itu, jumlah pengunjung yang naik dibatasi. Dengan aturan itu, candi ini tetap terjaga."])
p.PG("B.1 Ide pokok",None,"Ide pokok paragraf (2) adalah ….","batu candi disusun saling mengunci",["pekerja membawa semen","batu berasal dari puncak gunung","mainan susun terbuat dari batu"],
 "Paragraf (2) menjelaskan cara menyusun batu tanpa semen. Batu saling mengunci sehingga kokoh.\n**Trik:** cari hal yang dijelaskan oleh hampir semua kalimat.")
p.PG("A.4 Informasi tersurat",None,"Jumlah pengunjung yang naik ke candi dibatasi karena ….","injakan kaki membuat batu aus",["stupa terlalu tinggi","candi tertimbun tanah","relief sulit dibaca"],
 "Paragraf (5) menyebut injakan kaki yang terlalu banyak membuat batu aus.\n**Trik:** baca kalimat sebelum \"karena itu\".")
p.PG("A.1 Istilah bidang",None,"Gambar yang dipahat pada batu disebut ….","relief",["stupa","semen","lonceng"],
 "Paragraf (3) menyebut relief adalah gambar yang dipahat pada batu. Stupa adalah bangunan yang bentuknya menyerupai lonceng.\n**Trik:** hafalkan istilah bersama artinya.")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** gambar pada relief yang disebutkan dalam teks!",[("kapal",True),("petani",True),("pemain musik",True),("gunung meletus",False)],
 "Paragraf (3) menyebut kapal, petani, dan pemain musik. Gunung hanya disebut sebagai pemandangan.\n**Trik:** cari kalimat yang diawali \"Ada gambar\".")
p.KT("C.2 Kesesuaian informasi",None,SG,[("Batu candi direkatkan dengan semen.",False),("Stupa terbesar berada di puncak candi.",True),("Candi Borobudur ditemukan kembali pada tahun 1991.",False)],
 "Para pekerja tidak memakai semen (tidak sesuai). Stupa terbesar ada di puncak (sesuai). Candi ditemukan kembali tahun 1814; tahun 1991 adalah penetapan UNESCO (tidak sesuai).\n**Trik:** cocokkan setiap tahun dengan peristiwanya.",SS)
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** cara merawat candi menurut teks!",[("tidak mencoret candi",True),("membawa kembali sampah",True),("tidak memanjat stupa",True),("mengambil batu sebagai kenangan",False)],
 "Ketiga cara pertama ada pada paragraf (5). Mengambil batu justru merusak candi.\n**Trik:** cari kata \"jangan\" dan \"bawalah\".")
p.PG("A.3 Ikhtisar",None,"Ikhtisar yang paling tepat untuk teks tersebut adalah ….","Borobudur adalah candi besar yang disusun dari batu dan penuh relief. Warisan dunia ini harus dirawat bersama.",["Stupa berbentuk seperti lonceng. Stupa terbesar berada di puncak candi.","Borobudur pernah tertimbun tanah. Candi itu ditemukan kembali pada tahun 1814.","Relief adalah gambar yang dipahat. Relief itu menceritakan kehidupan masa lalu."],
 "Pilihan itu memuat bangunan, relief, dan perawatannya. Pilihan lain hanya memuat satu paragraf.\n**Trik:** hitung berapa paragraf yang terwakili oleh setiap pilihan.")
teks(p,"Raket Tua dan Sahabat Baru",[
"Yoga pemain bulu tangkis terbaik di kelasnya. Raketnya baru dan mahal. Suatu hari, Pak Guru membagi pasangan ganda. Yoga dipasangkan dengan Sidik. Yoga mengerutkan kening. Raket Sidik tua dan gagangnya dililit kain.",
"Pada latihan pertama, mereka kalah. Yoga mengejar semua bola sendirian. \"Kamu diam saja di belakang,\" perintahnya. Sidik menurut tanpa membantah. Tiga kali raket mereka hampir bertabrakan. Lawan mereka menang dengan mudah.",
"\"Boleh aku memberi usul?\" tanya Sidik. \"Kamu kuat di depan. Aku bisa menjaga bagian belakang.\" Yoga ragu, tetapi ia lelah kalah. Mereka mencoba cara itu. Sidik mengembalikan bola-bola sulit dengan tenang. Yoga tercengang melihatnya.",
"Hari pertandingan tiba. Senar raket Yoga putus di tengah permainan. Yoga panik. Ia tidak membawa raket cadangan. Sidik menyodorkan raket tuanya. \"Pakailah, aku meminjam milik Pak Guru,\" katanya. Yoga menerimanya dengan malu.",
"Mereka bermain saling mengisi. Yoga menyerang, Sidik bertahan. \"Bagus, Dik!\" teriak Yoga berkali-kali. Mereka menang dengan selisih dua angka. Yoga mengembalikan raket tua itu. \"Raketmu hebat, tetapi pemiliknya lebih hebat,\" kata Yoga. Sidik tertawa. Sejak itu, mereka selalu berlatih bersama. Yoga tidak lagi menilai orang dari barangnya."])
p.PG("A.4 Informasi tersurat",None,"Usul Sidik agar permainan mereka lebih baik adalah ….","Yoga di depan dan Sidik di belakang",["Yoga mengejar semua bola","mereka membeli raket baru","Sidik diam saja di belakang"],
 "Pada paragraf (3), Sidik mengusulkan pembagian tempat. Diam di belakang adalah perintah Yoga.\n**Trik:** bedakan usul Sidik dan perintah Yoga.")
p.PG("B.1 Watak tokoh",None,"Sidik meminjamkan raketnya kepada Yoga. Hal itu menunjukkan bahwa Sidik ….","baik hati",["ingin dipuji","takut bertanding","iri kepada Yoga"],
 "Sidik menolong Yoga walau pernah diperintah dengan kasar. Itu tanda ia baik hati.\n**Trik:** hubungkan perbuatan dengan sifat yang paling cocok.")
p.MC("A.4 Informasi tersurat",None,"Pilih **semua** penyebab kekalahan mereka pada latihan pertama!",[("Yoga mengejar semua bola sendirian",True),("raket mereka hampir bertabrakan",True),("senar raket Yoga putus",False),("Sidik tidak datang berlatih",False)],
 "Paragraf (2) menyebut Yoga bermain sendirian dan raket mereka hampir bertabrakan. Senar putus terjadi pada hari pertandingan.\n**Trik:** perhatikan kapan setiap kejadian berlangsung.")
p.PG("B.3 Makna ungkapan",None,"Ungkapan \"mereka bermain **saling mengisi**\" berarti mereka ….","saling melengkapi kekurangan",["menuangkan air bersama-sama","bergantian duduk di kursi","mencatat angka lawan"],
 "Yoga menyerang dan Sidik bertahan. Kelebihan yang satu menutup kekurangan yang lain.\n**Trik:** baca kalimat sesudahnya untuk melihat contohnya.")
p.PG("B.2 Perubahan karakter",None,"Perubahan sikap Yoga dalam cerita adalah ….","dari meremehkan menjadi menghargai Sidik",["dari ramah menjadi sombong","dari rajin menjadi malas","dari percaya diri menjadi penakut"],
 "Di awal Yoga mengerutkan kening dan memerintah. Di akhir ia memuji Sidik.\n**Trik:** perhatikan cara Yoga memanggil dan memuji Sidik di akhir.")
p.KT("C.2 Kesesuaian informasi",None,BS,[("Yoga memakai raket tua Sidik dalam pertandingan.",True),("Yoga dan Sidik menang dengan selisih dua angka.",True),("Yoga sendiri yang memilih Sidik sebagai pasangannya.",False)],
 "Senar raket Yoga putus sehingga ia memakai raket Sidik (benar). Selisihnya dua angka (benar). Pasangan dibagi oleh Pak Guru (salah).\n**Trik:** periksa siapa yang melakukan perbuatan itu.")
p.PG("B.1 Amanat",None,"Amanat cerita tersebut adalah ….","jangan menilai orang dari barang miliknya",["raket mahal selalu membawa kemenangan","bermainlah sendiri agar cepat menang","jangan pernah meminjam barang teman"],
 "Kalimat terakhir menyebut Yoga tidak lagi menilai orang dari barangnya.\n**Trik:** kalimat penutup sering memuat pesan cerita.")
p.PG("C.1 Relevansi dengan kehidupan",None,"Sikap yang sesuai dengan pesan cerita adalah ….","mau satu kelompok dengan siapa pun",["hanya berteman dengan yang sepatunya baru","menertawakan tas teman yang lama","menolak pendapat teman yang pendiam"],
 "Pesan cerita adalah menghargai orang tanpa melihat barangnya. Mau bekerja dengan siapa pun sesuai dengan pesan itu.\n**Trik:** tiga pilihan lain menilai orang dari luarnya.")
teks(p,"Membuat Lampion Kertas",[
"Lampion adalah hiasan lampu dari kertas. Kita dapat membuatnya dari kertas warna. Hiasan ini cocok untuk kelas atau kamar. Caranya mudah dan menyenangkan. Kamu hanya memerlukan waktu dua puluh menit.",
"Siapkan selembar kertas warna yang tebal. Siapkan pula gunting, lem, dan penggaris. Kamu juga memerlukan pensil dan tali. Lampu kecil bertenaga baterai boleh ditambahkan. Jangan memakai lilin karena kertas mudah terbakar.",
"Pertama, gunting satu sisi kertas selebar dua sentimeter. Simpan potongan itu untuk pegangan. Kedua, lipat kertas menjadi dua bagian memanjang. Ketiga, buat garis dengan pensil. Jarak antargaris dua sentimeter. Garis dimulai dari sisi yang dilipat. Berhentilah dua sentimeter sebelum tepi kertas.",
"Keempat, gunting kertas mengikuti garis. Jangan menggunting sampai putus. Kelima, buka lipatan kertas perlahan. Terakhir, gulung kertas menjadi tabung. Rekatkan kedua sisinya dengan lem. Tekan bagian atas dan bawahnya sedikit. Lampion akan mengembang di bagian tengah.",
"Tempelkan pegangan pada bagian atas lampion. Tunggu lemnya sampai kering. Masukkan lampu baterai ke dalamnya. Gantung lampion dengan tali. Buatlah beberapa warna agar lebih meriah. Kamu dapat menghias kelas bersama teman. Potongan kertas sisa jangan dibuang. Potongan itu dapat dijadikan pembatas buku. Rapikan kembali alat yang sudah dipakai. Simpan gunting di tempat yang aman."],
 extra=bagan("Bagan · Urutan membuat lampion",["Gunting satu sisi untuk pegangan","Lipat kertas menjadi dua","Buat garis dengan pensil","Gunting mengikuti garis",". . . . .","Gulung menjadi tabung"]))
p.PG("A.3 Bagan",None,"Kegiatan yang tepat untuk mengisi kotak nomor 5 pada bagan adalah ….","buka lipatan kertas",["gantung lampion dengan tali","tempelkan pegangan","siapkan kertas warna"],
 "Langkah kelima pada paragraf (4) adalah membuka lipatan kertas perlahan.\n**Trik:** kertas harus dibuka sebelum dapat digulung.")
p.PG("A.4 Informasi tersurat",None,"Lampion tidak boleh memakai lilin karena ….","kertas mudah terbakar",["cahaya lilin terlalu redup","lilin sulit dibeli","lilin membuat lem basah"],
 "Paragraf (2) menyebut kertas mudah terbakar.\n**Trik:** alasan ada tepat sesudah kata \"karena\".")
p.MC("A.2 Identifikasi objek",None,"Pilih **semua** benda yang diperlukan untuk membuat lampion menurut teks!",[("gunting",True),("penggaris",True),("lem",True),("paku",False),("kuas",False)],
 "Paragraf (2) menyebut gunting, lem, dan penggaris. Paku dan kuas tidak disebutkan.\n**Trik:** semua alat ditulis di paragraf (2).")
p.KT("C.2 Kesesuaian teks dan bagan",None,SB,[("Garis dibuat setelah kertas dilipat.",True),("Kertas digunting sampai putus.",False),("Potongan pertama kertas dipakai untuk pegangan.",True)],
 "Melipat langkah 2, membuat garis langkah 3 (sesuai). Teks melarang menggunting sampai putus (tidak sesuai). Kotak 1 menyebut potongan untuk pegangan (sesuai).\n**Trik:** cari larangan yang diawali kata \"jangan\".",SS)
p.PG("A.1 Kosakata umum",None,"Kata **mengembang** pada paragraf (4) berarti ….","menjadi lebih lebar",["menjadi lebih gelap","menjadi lebih tipis","menjadi lebih pendek"],
 "Saat atas dan bawahnya ditekan, bagian tengah lampion melebar ke luar.\n**Trik:** bayangkan bentuk lampion setelah ditekan.")
p.MC("C.1 Relevansi",None,"Pilih **semua** kebiasaan yang sesuai dengan isi teks!",[("memakai kertas sisa untuk pembatas buku",True),("merapikan alat setelah dipakai",True),("meninggalkan gunting di lantai",False),("menyalakan api di dekat kertas",False)],
 "Teks mengajak memakai kertas sisa dan merapikan alat. Dua pilihan terakhir berbahaya.\n**Trik:** baca lagi paragraf penutup.")
teks(p,"Puisi: Sahabat Penaku",["Kita belum pernah berjumpa,\nnamun suratmu mengetuk pintuku.\nDi dalam amplop biru itu\nlautmu ikut terlipat rapi.","Kaukirim suara ombak,\nkubalas dengan kabut gunung.\nJarak yang panjang\nkita lipat menjadi selembar kertas.","Jika esok kapal membawaku,\ntunggulah di ujung dermaga.\nAku akan mengenalimu\ndari tulisanmu yang riang."],True)
p.PG("B.1 Ide pokok",None,"Puisi tersebut terutama menceritakan ….","persahabatan jarak jauh melalui surat",["perjalanan kapal di tengah badai","kesedihan karena surat hilang","keindahan kabut di pegunungan"],
 "Dua sahabat belum pernah berjumpa, tetapi saling mengirim surat. Laut dan gunung menunjukkan tempat tinggal mereka.\n**Trik:** hubungkan judul dengan kata surat dan amplop.")
p.PG("B.3 Makna ungkapan",None,"Maksud baris \"**lautmu ikut terlipat rapi**\" adalah ….","surat itu berisi cerita tentang laut",["amplop itu berisi air laut","kertas surat itu basah","laut di sana menjadi sempit"],
 "Laut tidak dapat dilipat. Yang terlipat adalah kertas surat yang menceritakan laut.\n**Trik:** tanyakan benda apa yang benar-benar dapat dilipat.")
p.KT("B.3 Makna ungkapan",None,BP,[("Sahabat pena itu tinggal di dekat laut.",True),("\"Jarak kita lipat menjadi selembar kertas\" berarti surat membuat mereka terasa dekat.",True),("Tokoh aku sudah sering bertemu sahabatnya.",False)],
 "Kata laut, ombak, dan dermaga menunjukkan tempat tinggal sahabatnya (benar). Surat mendekatkan mereka (benar). Mereka belum pernah berjumpa (salah).\n**Trik:** baris pertama sudah menjawab pernyataan terakhir.")
p.PG("C.3 Respons emosional",None,"Perasaan tokoh aku pada bait terakhir adalah ….","berharap dapat segera bertemu",["takut naik kapal","marah karena menunggu","bosan menulis surat"],
 "Tokoh aku meminta sahabatnya menunggu di dermaga. Ia berharap dapat bertemu.\n**Trik:** kata \"jika esok\" menunjukkan harapan.")
teks(p,"Pengumuman Perkemahan Sabtu Minggu",[
"Salam Pramuka! Gugus depan kita akan mengadakan perkemahan. Kegiatan ini dilaksanakan tanggal 10 dan 11 Oktober. Tempatnya di Bumi Perkemahan Cemara. Pesertanya adalah siswa kelas 5 dan 6. Perkemahan ini melatih kemandirian dan kerja sama.",
"Peserta berkumpul hari Sabtu pukul 07.00. Upacara pembukaan dimulai pukul 08.00. Setiap regu terdiri atas delapan orang. Setiap regu membawa satu tenda. Ketua regu mengambil tenda di gudang sekolah.",
"Peserta memakai seragam Pramuka lengkap. Bawalah baju ganti, jaket, dan alat makan. Bawalah pula senter dan obat pribadi. Peserta dilarang membawa ponsel. Orang tua dapat menghubungi Kak Bayu.",
"Setiap regu memasak makan malam sendiri. Bahan makanan disediakan panitia. Regu yang tendanya paling rapi mendapat hadiah. Malam harinya ada api unggun. Setiap regu menampilkan satu pentas seni. Waktu tampil paling lama lima menit.",
"Pada hari Minggu, peserta menjelajahi hutan pinus. Peserta harus tetap bersama regunya. Selesai kegiatan, semua sampah dibawa pulang. Kegiatan berakhir hari Minggu pukul 13.00. Pendaftaran ditutup hari Sabtu, 3 Oktober. Daftarkan nama regumu kepada Kak Bayu. Sertakan surat izin orang tua. Jagalah kesehatan sebelum berangkat. Ayo berkemah dan belajar bersama alam!"],
 extra=tabel("Tabel · Jadwal kegiatan",["Hari","Pukul","Kegiatan"],[["Sabtu","08.00","Upacara pembukaan"],["Sabtu","16.00","Memasak"],["Sabtu","19.30","Api unggun"],["Minggu","07.30","Jelajah hutan"],["Minggu","13.00","Pulang"]],[14,100,190]))
p.PG("A.3 Tabel",None,"Kegiatan yang dimulai pada hari Sabtu pukul 19.30 adalah ….","api unggun",["memasak","jelajah hutan","upacara pembukaan"],
 "Pada baris ketiga tabel, Sabtu pukul 19.30 adalah api unggun.\n**Trik:** cocokkan hari dan jam sekaligus.")
p.PG("A.4 Informasi tersurat",None,"Tenda setiap regu diambil di ….","gudang sekolah",["hutan pinus","rumah Kak Bayu","bumi perkemahan"],
 "Paragraf (2) menyebut ketua regu mengambil tenda di gudang sekolah.\n**Trik:** cari kata \"tenda\" dan kata \"di\".")
p.MC("C.2 Kesesuaian teks dan tabel",None,"Pilih **semua** pernyataan yang sesuai dengan teks dan tabel!",[("Peserta memasak sebelum acara api unggun.",True),("Jelajah hutan dilaksanakan pada tanggal 11 Oktober.",True),("Peserta berkumpul satu jam sebelum upacara pembukaan.",True),("Peserta membawa bahan makanan dari rumah.",False)],
 "Memasak pukul 16.00 dan api unggun 19.30. Hari Minggu adalah tanggal 11 Oktober. Berkumpul 07.00 dan upacara 08.00. Bahan makanan disediakan panitia.\n**Trik:** hari Sabtu tanggal 10, jadi hari Minggu tanggal 11.")
p.KT("C.2 Kesesuaian teks dan tabel",None,ST,[("Pendaftaran ditutup satu minggu sebelum perkemahan dimulai.",True),("Jelajah hutan berlangsung pada malam hari.",False),("Pentas seni setiap regu paling lama lima menit.",True)],
 "3 Oktober ke 10 Oktober adalah tujuh hari (sesuai). Jelajah hutan pukul 07.30, pagi hari (tidak sesuai). Waktu tampil paling lama lima menit (sesuai).\n**Trik:** hitung selisih tanggalnya.",SS)
p.KT("C.2 Kesesuaian informasi",None,"Tentukan Benar atau Salah setiap kesimpulan berdasarkan pengumuman!",[("Tiga regu berjumlah 24 orang.",True),("Siswa kelas 4 dapat mengikuti perkemahan ini.",False),("Peserta boleh menelepon orang tua dengan ponselnya sendiri.",False)],
 "Setiap regu delapan orang, jadi tiga regu 24 orang (benar). Pesertanya kelas 5 dan 6 (salah). Peserta dilarang membawa ponsel (salah).\n**Trik:** gunakan aturan dalam pengumuman untuk memeriksa.")

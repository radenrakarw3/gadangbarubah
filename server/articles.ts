import { sql } from "drizzle-orm";
import { whatsOnArticles } from "@shared/schema";
import { requireDb } from "./db";

/**
 * Artikel tambahan untuk Kabar Terkini. Dimasukkan sekali saja (lihat seedArticleBatch), jadi artikel
 * yang diubah atau dihapus admin tidak akan kembali.
 *
 * Fakta kuliner dicek ke RRI, Good News from Indonesia, CNN Indonesia, Tirto, Kumparan, dan jurnal
 * kampus di Sumatera Barat. Panduan simpan makanan mengikuti USDA. Fakta restoran diambil dari website ini.
 */
const ARTICLE_BATCH = "artikel-2026-12";

type ArticleSeed = {
  slug: string;
  title: string;
  excerpt: string;
  category: [id: string, en: string];
  image: string;
  content: string;
};

const KULINER: ArticleSeed["category"] = ["Kuliner", "Culinary"];
const BUDAYA: ArticleSeed["category"] = ["Budaya Minang", "Minang Culture"];
const KATERING: ArticleSeed["category"] = ["Katering", "Catering"];
const OUTLET: ArticleSeed["category"] = ["Outlet", "Outlet"];

const ARTICLES: ArticleSeed[] = [
  {
    slug: "perbedaan-rendang-kalio-dan-gulai",
    title: "Perbedaan Rendang, Kalio, dan Gulai: Satu Kuali, Tiga Hidangan",
    excerpt:
      "Rendang yang masih basah dan berminyak sebenarnya bernama kalio. Ini cara membedakan gulai, kalio, dan rendang dari warna, kuah, dan lama memasaknya.",
    category: KULINER,
    image: "marandang",
    content: `Pernah memesan rendang, lalu yang datang daging berkuah kecokelatan? Itu bukan rendang yang gagal. Orang Minang punya nama sendiri untuknya: kalio.

Gulai, kalio, dan rendang berangkat dari bahan yang hampir sama, yaitu daging, santan, cabai, dan rempah. Yang membedakan adalah berapa lama kuali itu dibiarkan di atas api.

## Gulai: santan masih berkuah
Tahap pertama. Santan masih cair dan melimpah, warnanya kuning sampai kemerahan. Rasanya gurih dan segar, enak disiramkan ke nasi panas.

## Kalio: kuah mengental, minyak mulai keluar
Kalau gulai terus dimasak, airnya menyusut dan minyak santan mulai terpisah. Warnanya berubah menjadi cokelat keemasan. Dagingnya empuk dan bumbunya masih basah. Banyak orang di luar Sumatera Barat mengira inilah rendang.

## Rendang: kering, gelap, dan pekat
Api kecil, kuali terus diaduk, sampai santan habis dan bumbunya menempel di daging. Warnanya cokelat tua mendekati hitam. Kata rendang sendiri berasal dari marandang, cara memasak santan perlahan sampai kering.

## Cara cepat membedakannya
- **Ada kuah banyak:** gulai.
- **Kuah kental dan berminyak:** kalio.
- **Kering, gelap, bumbunya berbutir halus:** rendang.

## Mana yang paling enak?
Tergantung selera. Kalio cocok untuk yang suka nasi basah oleh bumbu. Rendang cocok untuk yang mencari rasa paling dalam, karena rempahnya sudah menyatu dengan daging.

Di Gadang Barubah, Rendang Daging termasuk menu terlaris. Lihat pilihan lainnya di [halaman menu](/menu), atau [reservasi meja](/reservasi) kalau ingin mencobanya selagi hangat.`,
  },
  {
    slug: "ayam-pop-khas-padang",
    title: "Ayam Pop Khas Padang: Kenapa Pucat tapi Gurih?",
    excerpt:
      "Warnanya pucat, kulitnya tidak ada, tapi rasanya bikin ketagihan. Kenali ayam pop, rahasia air kelapanya, dan cara menikmatinya yang benar.",
    category: KULINER,
    image: "ayam-pop",
    content: `Di antara lauk Padang yang merah dan cokelat, ayam pop terlihat paling pendiam. Warnanya pucat, tanpa kulit, tanpa taburan bumbu. Baru setelah digigit orang paham kenapa piringnya cepat kosong.

## Rahasianya ada di air kelapa
Sebelum menyentuh minyak, ayam direbus dulu dalam air kelapa bersama bawang putih, jahe, serai, dan daun salam. Air kelapa memberi rasa manis yang halus dan membantu daging menjadi empuk. Bumbunya masuk ke dalam daging, bukan menempel di luar.

## Digoreng sebentar saja
Setelah direbus, kulitnya dilepas dan ayam dicelupkan ke minyak panas hanya sebentar. Karena itu warnanya tetap pucat dan dagingnya tetap lembut. Kalau ayam pop Anda garing kecokelatan, itu sudah menjadi ayam goreng biasa.

## Dari Bukittinggi
Ayam pop sering dikaitkan dengan Bukittinggi. Beberapa tulisan kuliner menyebut Restoran Family Benteng Indah sebagai tempat kelahirannya. Asal kata "pop" sendiri belum pasti. Ada yang menduga dari kata populer.

## Cara makan yang pas
- Cocol dengan sambal merah khas ayam pop, yang rasanya pedas dan sedikit asam.
- Tambahkan daun singkong rebus supaya seimbang.
- Siram nasinya dengan kuah gulai.

## Cocok untuk siapa?
Ayam pop sendiri tidak pedas, karena pedasnya ada di sambal yang disajikan terpisah. Jadi lauk ini aman dipesan untuk anak kecil atau orang tua yang mengurangi cabai.

Ayam Pop ada di daftar menu andalan Gadang Barubah. Cek [menu lengkapnya](/menu) atau pesan lewat [layanan delivery](/services/delivery) untuk makan di rumah.`,
  },
  {
    slug: "perbedaan-dendeng-balado-dan-dendeng-batokok",
    title: "Dendeng Balado dan Dendeng Batokok, Apa Bedanya?",
    excerpt:
      "Sama-sama daging sapi tipis khas Sumatera Barat, tapi cara masak dan sambalnya berbeda. Kenali dendeng balado, batokok, dan lambok sebelum memesan.",
    category: KULINER,
    image: "dendeng",
    content: `Di etalase rumah makan Padang, dendeng sering muncul dengan beberapa nama. Balado, batokok, lambok. Semuanya daging sapi, semuanya pedas, tapi pengalaman makannya tidak sama.

## Dendeng balado: kering dan renyah
Daging diiris tipis, dikeringkan atau digoreng sampai garing, lalu disiram sambal cabai merah yang diulek kasar. Balado berarti diberi lado, yaitu cabai. Teksturnya renyah dengan pedas yang langsung terasa.

## Dendeng batokok: dipukul sampai pipih
Batokok berasal dari kata tokok yang berarti pukul. Daging direbus dengan bumbu, lalu dipukul-pukul sampai pipih dan seratnya terbuka. Sambalnya biasanya cabai hijau atau lado mudo. Dendeng ini sering dikaitkan dengan Bukittinggi.

## Dendeng lambok: yang paling lembap
Lambok berarti lembap. Dagingnya tidak dikeringkan sampai garing, jadi masih empuk dan berair, dengan sambal cabai merah yang basah.

## Mana yang harus dipilih?
- **Suka kriuk:** dendeng balado.
- **Suka aroma cabai hijau:** dendeng batokok.
- **Suka daging empuk:** dendeng lambok.

Di setiap rumah makan racikannya bisa berbeda, jadi jangan ragu bertanya ke pelayan sebelum memilih.

## Teman makan dendeng
Dendeng kering paling enak dengan nasi hangat, daun singkong, dan sedikit kuah gulai supaya tidak seret. Tutup dengan minuman manis dingin seperti [es tebak](/whats-on/es-tebak-minuman-khas-minang).

Gadang Barubah menyajikan Dendeng Balado dan Dendeng Bakar. Lihat keduanya di [halaman menu](/menu).`,
  },
  {
    slug: "apa-itu-tunjang-kikil-khas-padang",
    title: "Apa Itu Tunjang? Mengenal Kikil Khas Rumah Makan Padang",
    excerpt:
      "Tunjang adalah bagian kaki sapi yang kenyal dan gurih. Pelajari bedanya dengan kikil biasa, cara memasaknya, dan kenapa enak disajikan di hotplate.",
    category: KULINER,
    image: "tunjang-hotplate",
    content: `Ada pengunjung yang masuk rumah makan Padang dan langsung bertanya, "Tunjangnya masih ada?" Kalau Anda belum pernah mencobanya, mungkin heran kenapa lauk ini punya penggemar yang begitu setia.

## Tunjang adalah bagian kaki sapi
Tunjang diambil dari kaki sapi, yaitu kikil bersama urat dan tulang mudanya. Bagian ini kaya kolagen. Setelah dimasak lama, teksturnya kenyal, lembut, dan sedikit lengket di bibir.

## Bedanya dengan kikil biasa
Kikil di banyak daerah merujuk ke kulit kaki sapi. Tunjang di rumah makan Padang biasanya lebih lengkap karena tulang muda dan uratnya ikut disajikan. Itu sebabnya setiap gigitan punya tekstur yang berbeda.

## Kenapa harus dimasak lama?
Tunjang yang dimasak terburu-buru akan alot. Dagingnya perlu direbus dulu sampai empuk, baru dimasak dengan bumbu. Cara yang paling dikenal adalah gulai tunjang, dengan santan dan rempah yang kental.

## Versi hotplate
Di Gadang Barubah, tunjang disajikan di atas hotplate. Piring besinya menjaga lauk tetap panas sampai suapan terakhir. Ini penting karena masakan yang kaya kolagen akan mengental begitu dingin.

## Tips menikmati tunjang
- Makan selagi panas.
- Pasangkan dengan nasi putih dan sambal hijau.
- Pesan untuk dibagi, karena rasanya kaya dan mengenyangkan.
- Kalau sedang membatasi lemak atau purin, sesuaikan porsinya dengan anjuran dokter.

Tunjang Hotplate adalah salah satu [menu andalan kami](/menu). Datang bersama keluarga? [Reservasi meja](/reservasi) dulu supaya tidak menunggu.`,
  },
  {
    slug: "es-tebak-minuman-khas-minang",
    title: "Es Tebak: Es Campur Khas Minang untuk Meredakan Pedas",
    excerpt:
      "Tebak bukan ajakan menebak. Itu nama butiran kenyal dari tepung beras di es campur khas Sumatera Barat. Kenali isi dan cara menikmatinya.",
    category: KULINER,
    image: "es-tebak",
    content: `Setelah sepiring nasi dengan sambal, lidah butuh yang dingin dan manis. Orang Minang punya jawabannya: es tebak.

## Kenapa namanya tebak?
Tebak adalah nama isinya, yaitu adonan tepung beras dan sagu yang direbus lalu dicetak memanjang. Warnanya putih, mirip cendol, tapi lebih padat dan kenyal. Tidak ada hubungannya dengan main tebak-tebakan.

## Apa saja isinya?
Racikan setiap tempat berbeda. Yang sering ditemukan antara lain:

- tebak
- cincau hitam
- kolang-kaling
- tape ketan atau tape singkong
- potongan nangka atau alpukat
- es serut, sirup merah, dan susu kental manis

Ada juga yang menambahkan santan, sehingga rasanya manis sekaligus gurih.

## Kenapa cocok setelah makan pedas?
Rasa pedas cabai datang dari kapsaisin, zat yang larut dalam lemak. Air putih kurang membantu karena hanya memindahkan rasa pedas itu. Minuman yang mengandung susu atau santan biasanya lebih cepat meredakannya.

## Cara menikmatinya
Jangan langsung diaduk rata. Ambil dulu tebaknya bersama es dan sirup, lalu nikmati isian satu per satu. Setelah es mulai mencair, baru aduk semuanya.

## Bisa jadi penutup atau menu utama sore hari
Porsinya cukup mengenyangkan. Banyak orang memesannya sebagai penutup makan siang, atau untuk menemani ngobrol sore.

Es Tebak ada di [menu minuman Gadang Barubah](/menu). Paling pas setelah [Dendeng Balado](/whats-on/perbedaan-dendeng-balado-dan-dendeng-batokok) atau Tunjang Hotplate.`,
  },
  {
    slug: "manatiang-piriang-seni-membawa-piring",
    title: "Manatiang Piriang: Seni Membawa Belasan Piring di Satu Lengan",
    excerpt:
      "Pelayan rumah makan Padang bisa membawa belasan piring sekaligus. Itu keahlian turun-temurun bernama manatiang piriang. Ini cerita di baliknya.",
    category: BUDAYA,
    image: "manatiang-piriang",
    content: `Belum sempat membuka menu, meja sudah penuh lauk. Seorang pelayan datang dengan piring bersusun dari telapak tangan sampai ke lengan, lalu menurunkannya satu per satu tanpa ada yang tumpah.

Pemandangan itu punya nama: manatiang piriang.

## Arti manatiang piriang
Dalam bahasa Minang, manatiang berarti membawa dengan hati-hati di atas tangan, dan piriang berarti piring. Keahlian ini berakar dari cara orang Minang menjamu tamu dalam perhelatan. Makanan dihidangkan lengkap, dan tamu tidak perlu meminta.

## Ada tekniknya
Piring biasanya disusun di lengan kiri, sementara tangan kanan menata lauk di meja. Pelayan yang terlatih memperhatikan beberapa hal:

- piring yang lebih berat diletakkan paling dekat dengan badan
- lauk berkuah ditaruh di tempat yang paling stabil
- urutan menurunkan piring sudah dipikirkan sejak dari dapur

Pelayan yang sudah mahir bisa membawa lebih dari dua puluh piring dalam sekali jalan.

## Hidang dan pesan, dua cara makan
Kebiasaan ini melahirkan cara makan hidang. Semua lauk disajikan di meja, dan Anda hanya membayar yang dimakan. Cara lainnya adalah pesan, ketika Anda memilih lauk dari etalase lalu makan dengan satu piring.

## Lebih dari sekadar atraksi
Menghidangkan makanan dengan cepat, rapi, dan lengkap adalah bentuk penghormatan kepada tamu. Itu yang ingin kami jaga di Gadang Barubah, dengan suasana yang lebih modern.

Ingin merasakannya bersama rombongan? Lihat [lokasi outlet kami](/services/outlet) lalu [pesan meja](/reservasi).`,
  },
  {
    slug: "nasi-padang-hidang-atau-bungkus",
    title: "Nasi Padang Dibungkus Kenapa Lebih Banyak? Ini Ceritanya",
    excerpt:
      "Porsi nasi Padang yang dibungkus terkenal lebih banyak daripada makan di tempat. Ada beberapa cerita di baliknya, dari zaman kolonial sampai alasan praktis.",
    category: BUDAYA,
    image: "nasi-bungkus",
    content: `Hampir semua penggemar nasi Padang pernah memperhatikannya. Makan di tempat, nasinya pas. Dibungkus, nasinya bisa cukup untuk berdua.

Tidak ada satu jawaban resmi. Tapi ada beberapa cerita yang terus dituturkan.

## Cerita pertama: untuk dimakan bersama
Orang yang membungkus makanan dianggap akan membawanya pulang ke keluarga. Karena itu nasinya dilebihkan, supaya cukup untuk lebih dari satu orang.

## Cerita kedua: dari zaman kolonial
Konon, dulu yang makan di tempat adalah kalangan berada, sedangkan para pekerja memilih membungkus. Pemilik rumah makan melebihkan nasi untuk mereka sebagai bentuk kepedulian. Cerita ini populer, tapi sulit dibuktikan dengan catatan tertulis.

## Alasan yang lebih praktis
Yang makan di tempat bisa meminta tambah. Yang membungkus tidak. Memberi nasi lebih sejak awal adalah cara menjaga pelanggan tetap puas.

## Kenapa rasanya sering lebih enak?
Di dalam bungkusan yang tertutup, nasi panas, kuah gulai, dan sambal punya waktu untuk menyatu. Daun pisang, kalau dipakai, ikut memberi aroma.

## Supaya nasi bungkus tetap enak
- Minta sambal dan kuah dipisah kalau baru akan dimakan satu jam lagi.
- Pilih lauk yang kering seperti rendang atau dendeng untuk perjalanan jauh.
- Jangan biarkan di suhu ruang lebih dari dua jam.

Di Gadang Barubah, pilihan praktis untuk dibawa pulang adalah Menu Saji Gadang. Lihat [menunya](/menu) atau pesan lewat [delivery](/services/delivery).`,
  },
  {
    slug: "makan-bajamba-tradisi-makan-bersama-minangkabau",
    title: "Makan Bajamba: Tradisi Makan Bersama dari Ranah Minang",
    excerpt:
      "Duduk melingkar, satu talam, tanpa membedakan status. Kenali makan bajamba, adabnya, dan cara membawa semangatnya ke acara keluarga Anda.",
    category: BUDAYA,
    image: "makan-bajamba",
    content: `Di banyak nagari di Sumatera Barat, perhelatan belum lengkap tanpa makan bajamba. Beberapa orang duduk melingkar, lalu makan bersama dari satu wadah besar.

## Apa itu bajamba?
Jamba adalah wadah atau talam besar tempat nasi dan lauk disajikan. Satu jamba biasanya untuk empat sampai enam orang. Tradisi ini hadir dalam pernikahan, pengangkatan penghulu, hari besar Islam, dan pertemuan adat lain.

Banyak sumber menyebut tradisi ini berasal dari Koto Gadang, Kabupaten Agam.

## Makna di balik satu talam
Tidak ada piring yang lebih bagus dari yang lain. Semua makan dari tempat yang sama, siapa pun dia. Di situ letak pesannya: kebersamaan dan rasa setara.

## Adab saat makan bajamba
- Makan dengan tangan kanan.
- Ambil yang ada di depan kita, bukan yang di seberang.
- Suap secukupnya supaya nasi tidak berserakan.
- Dahulukan yang lebih tua.
- Tunggu yang lain selesai sebelum beranjak.

Aturan rincinya bisa berbeda di setiap nagari.

## Membawa semangat bajamba ke acara Anda
Tidak harus di rumah gadang. Semangatnya bisa hadir di arisan, syukuran, atau makan siang kantor. Kuncinya ada di meja yang memungkinkan semua orang berbagi lauk.

- Pilih meja panjang atau lingkaran.
- Sajikan lauk di tengah, bukan per piring.
- Beri waktu untuk mengobrol sebelum dan sesudah makan.

Gadang Barubah melayani makan bersama di outlet dan [katering untuk acara Anda](/catering). Untuk ruang yang lebih tertutup, tersedia [VIP room](/services/outlet).`,
  },
  {
    slug: "bumbu-dan-rempah-masakan-minang",
    title: "Bumbu dan Rempah Masakan Minang yang Membuat Rasanya Khas",
    excerpt:
      "Lengkuas, serai, daun kunyit, asam kandis. Kenali rempah utama masakan Minang, tugasnya masing-masing, dan cara memakainya di dapur rumah.",
    category: KULINER,
    image: "rempah-minang",
    content: `Masakan Minang dikenal pedas. Padahal kalau diperhatikan, cabai hanya satu dari banyak bumbu yang bekerja di dalam kuali.

## Bumbu dasar yang dihaluskan
Cabai merah, bawang merah, bawang putih, jahe, dan lengkuas adalah fondasi hampir semua masakan Minang. Cara tradisionalnya memakai batu giling yang datar. Hasilnya tidak sehalus blender, dan butiran bumbu itulah yang memberi tekstur pada rendang.

## Daun yang memberi aroma
- **Daun kunyit:** wangi yang paling khas pada rendang dan gulai.
- **Daun jeruk:** memberi rasa segar.
- **Serai:** dimemarkan supaya aromanya keluar.
- **Daun salam:** menambah wangi yang lembut.

## Rempah kering
Ketumbar, kayu manis, cengkih, pala, bunga lawang, dan kapulaga dipakai sedikit saja. Tugasnya memberi kedalaman rasa, bukan mendominasi.

## Asam kandis, si penyeimbang
Asam kandis adalah buah kering berwarna gelap yang sering dipakai di Sumatera Barat. Rasa asamnya menyeimbangkan santan yang gurih.

## Santan: pengikat semuanya
Santan melarutkan aroma rempah dan membawanya ke daging. Semakin lama dimasak, santan berubah dari kuah menjadi minyak dan ampas gurih. Proses ini yang membedakan [gulai, kalio, dan rendang](/whats-on/perbedaan-rendang-kalio-dan-gulai).

## Tips memasak di rumah
- Tumis bumbu halus sampai harum dan minyaknya keluar.
- Aduk santan perlahan saat mulai mendidih supaya tidak pecah.
- Beri garam di akhir, karena kuah yang menyusut akan terasa lebih asin.

Sedang tidak sempat memasak? Biar dapur kami yang bekerja. Lihat [menu Gadang Barubah](/menu).`,
  },
  {
    slug: "cara-menyimpan-dan-memanaskan-rendang",
    title: "Cara Menyimpan dan Memanaskan Rendang agar Tetap Enak",
    excerpt:
      "Berapa lama rendang tahan di kulkas dan freezer? Panduan menyimpan, mencairkan, dan memanaskan rendang supaya aman dan rasanya tidak berubah.",
    category: KULINER,
    image: "rantang-rendang",
    content: `Rendang terkenal awet. Tapi awet bukan berarti bisa dibiarkan begitu saja di meja, apalagi kalau masih basah. Ini panduan sederhana untuk di rumah.

## Sebelum disimpan
Biarkan uap panasnya hilang, lalu masukkan ke kulkas dalam waktu dua jam setelah matang. Bagi ke wadah kecil yang tertutup rapat supaya cepat dingin dan Anda cukup mengeluarkan yang akan dimakan.

## Berapa lama tahan?
Patokan umum USDA untuk makanan matang yang disimpan:

- **Kulkas:** 3 sampai 4 hari.
- **Freezer:** kualitas terbaik dalam 3 sampai 4 bulan.

Rendang yang benar-benar kering memang secara tradisional tahan lebih lama. Tapi tingkat kekeringan setiap rendang berbeda, jadi patokan di atas lebih aman. Untuk produk kemasan, ikuti tanggal dan petunjuk di labelnya.

## Cara mencairkan
Pindahkan dari freezer ke kulkas semalam sebelumnya. Hindari mencairkan di suhu ruang.

## Cara memanaskan supaya tidak kering
- Pakai wajan dengan api kecil.
- Tambahkan sedikit air atau santan kalau bumbunya terlalu kering.
- Tutup wajan sebentar supaya panasnya merata.
- Panaskan sampai bagian dalamnya benar-benar panas, sekitar 74 derajat Celsius.

Panaskan secukupnya saja. Memanaskan berulang kali membuat daging keras dan rasanya menurun.

## Tanda rendang sudah tidak layak
Buang kalau berlendir, berjamur, atau baunya asam. Jangan dicicipi untuk memastikan.

## Rendang untuk oleh-oleh
Gadang Barubah menyediakan rendang kiloan dan produk frozen food. Lihat pilihannya di [halaman layanan](/uni), atau tanyakan lewat WhatsApp outlet terdekat di [halaman lokasi](/services/outlet).`,
  },
  {
    slug: "menghitung-porsi-katering-pernikahan-nasi-padang",
    title: "Katering Pernikahan Nasi Padang: Cara Menghitung Porsi dan Menunya",
    excerpt:
      "Berapa porsi untuk 300 undangan? Lauk apa yang aman untuk semua tamu? Panduan praktis merencanakan katering pernikahan dengan masakan Padang.",
    category: KATERING,
    image: "tumpeng",
    content: `Masakan Padang jarang gagal di pesta pernikahan. Rasanya dikenal semua umur, dan lauknya banyak pilihan. Yang sering membuat pusing justru jumlahnya.

## Mulai dari jumlah tamu, bukan undangan
Satu undangan biasanya datang berdua. Tapi tidak semua undangan hadir. Rumus awal yang mudah dipakai:

- Kalikan jumlah undangan dengan 2.
- Perkirakan yang hadir sekitar 70 sampai 80 persen.
- Tambahkan cadangan 10 persen, termasuk untuk keluarga dan panitia.

Contoh: 300 undangan berarti 600 orang. Kalau 75 persen hadir, ada 450 tamu. Dengan cadangan 10 persen, siapkan sekitar 495 porsi. Ini hanya perkiraan, jadi sesuaikan dengan kebiasaan di keluarga Anda.

## Susunan menu yang aman
- **Satu lauk utama yang ikonik:** rendang.
- **Satu lauk tidak pedas:** ayam pop.
- **Satu lauk berkuah:** gulai.
- **Sayur:** daun singkong atau gulai nangka.
- **Pelengkap:** sambal dan kerupuk, disajikan terpisah.

Dengan susunan ini, anak kecil dan tamu yang tidak kuat pedas tetap punya pilihan.

## Buffet atau stall?
Buffet cocok untuk melayani banyak tamu dalam waktu singkat. Stall memberi suasana dan membagi antrean. Banyak acara memakai keduanya.

## Yang perlu ditanyakan ke katering
- Minimal pemesanan dan jadwal pembayaran.
- Peralatan makan termasuk atau tidak.
- Jam datang tim dan lama penyajian.
- Kebutuhan listrik, air, dan meja di lokasi.

## Rencanakan dari jauh hari
Semakin cepat tanggalnya dikunci, semakin leluasa Anda memilih menu. Lihat [paket katering Gadang Barubah](/catering), lalu tekan Pesan Paket untuk bicara langsung dengan tim kami.`,
  },
  {
    slug: "nasi-box-padang-untuk-rapat-kantor",
    title: "Nasi Box Padang untuk Rapat Kantor: 7 Hal yang Perlu Dicek",
    excerpt:
      "Memesan nasi box untuk rapat, seminar, atau pelatihan? Cek tujuh hal ini supaya makanan datang tepat waktu dan semua peserta kebagian.",
    category: KATERING,
    image: "nasi-box",
    content: `Rapat jam sebelas, makan siang jam dua belas, peserta empat puluh orang. Kalau Anda yang bertugas memesan konsumsi, daftar ini akan membantu.

## 1. Jumlah pasti ditambah cadangan
Tambahkan 5 sampai 10 persen dari jumlah peserta. Selalu ada tamu yang datang tanpa kabar, juga pengemudi dan petugas ruangan.

## 2. Pantangan makan
Tanyakan lebih dulu siapa yang alergi, tidak makan pedas, atau tidak makan daging sapi. Tandai kotaknya supaya tidak tertukar.

## 3. Lauk yang tahan perjalanan
Rendang, dendeng, dan ayam pop tetap enak walaupun tidak lagi panas. Minta kuah gulai dan sambal dikemas terpisah supaya nasi tidak lembek.

## 4. Jam kirim, bukan jam makan
Minta makanan tiba 30 menit sebelum waktu makan. Ada waktu untuk menghitung dan membagikan, tapi tidak terlalu lama sampai dingin.

## 5. Akses gedung
Tulis nama gedung, lantai, nomor kontak penerima, dan aturan parkir. Banyak keterlambatan terjadi di lobi, bukan di jalan.

## 6. Kebutuhan administrasi
Kalau kantor Anda butuh invoice, sampaikan saat memesan beserta nama perusahaan yang benar.

## 7. Sampah setelah acara
Siapkan kantong besar di dekat pintu keluar. Ruangan bisa langsung dipakai lagi.

## Pilihan dari Gadang Barubah
Untuk kebutuhan kantor kami menyediakan mealbox Saji Gadang dengan beberapa pilihan lauk, dan buffet untuk acara yang lebih besar. Bandingkan pilihannya di [halaman katering](/catering). Untuk kebutuhan rutin, lihat [program kemitraan](/kemitraan).`,
  },
  {
    slug: "restoran-padang-di-cikarang-pollux-mall",
    title: "Restoran Padang di Cikarang: Panduan ke Gadang Barubah Pollux Mall",
    excerpt:
      "Lokasi, jam buka, pilihan meja, dan menu yang wajib dicoba di Gadang Barubah Pollux Mall Cikarang. Cocok untuk keluarga, rekan kerja, dan rapat santai.",
    category: OUTLET,
    image: "outlet-cikarang",
    content: `Mencari restoran Padang di Cikarang yang nyaman untuk duduk lama? Ini panduan singkat sebelum Anda datang ke Gadang Barubah di Pollux Mall Cikarang.

## Lokasi dan jam buka
- **Alamat:** Main Gate, Mall Cikarang, Lantai GF, Jl. Raya Cikarang - Cibarusah, Pasirsari, Cikarang Selatan, Kabupaten Bekasi.
- **Jam buka:** setiap hari, 11.00 sampai 22.00 WIB.
- **WhatsApp:** 0895-0976-6739.

Outlet kami berada di area Main Gate lantai dasar, jadi mudah ditemukan dari pintu masuk.

## Pilihan tempat duduk
Tersedia area makan reguler, area buffet, dan VIP room. Area reguler cocok untuk makan siang cepat. VIP room lebih pas untuk ulang tahun keluarga, jamuan klien, atau rapat kecil.

## Menu untuk kunjungan pertama
- **Rendang Daging**, menu yang paling sering dipesan.
- **Tunjang Hotplate**, disajikan panas di piring besi.
- **Ayam Pop**, pilihan aman untuk yang tidak suka pedas.
- **Es Tebak**, penutup yang segar.

Lihat selengkapnya di [halaman menu](/menu), termasuk menu PDF khusus Cikarang.

## Delivery di sekitar Cikarang
Kami melayani antar ke Cikarang Pusat, Cikarang Utara, Cikarang Selatan, dan Bekasi Timur. Ongkos kirim dan perkiraan waktunya ada di [halaman delivery](/services/delivery).

## Tips sebelum datang
- Akhir pekan dan jam makan siang biasanya lebih ramai, jadi sebaiknya [reservasi](/reservasi?outlet=pollux-cikarang).
- Untuk VIP room, pesan paling lambat sehari sebelumnya.
- Datang rombongan? Tulis jumlah tamu dan kebutuhan khusus di kolom catatan.`,
  },
  {
    slug: "restoran-padang-di-bintaro-jurang-mangu",
    title: "Restoran Padang di Bintaro: Tempat Makan Keluarga di Jurang Mangu",
    excerpt:
      "Panduan ke Gadang Barubah Bintaro: alamat, jam buka, area merokok, VIP room, dan cara reservasi untuk makan keluarga atau kumpul komunitas.",
    category: OUTLET,
    image: "outlet-bintaro",
    content: `Gadang Barubah Bintaro berada di Jurang Mangu Barat, Pondok Aren, Tangerang Selatan. Interiornya hangat, dengan langit-langit oranye dan bar melingkar di tengah ruangan.

## Lokasi dan jam buka
- **Alamat:** Jl. Menteng Raya No. 28 Blok FG, Jurang Mangu Barat, Pondok Aren, Tangerang Selatan 15412.
- **Jam buka:** setiap hari, 11.00 sampai 22.00 WIB.
- **WhatsApp:** 0859-2073-1919.

## Area yang tersedia
- area makan reguler
- area kafe untuk tamu yang merokok
- tiga VIP room

Kalau datang bersama anak kecil, sampaikan saat reservasi supaya kami bisa memilihkan meja di area bebas rokok.

## Cocok untuk acara apa?
**Makan keluarga.** Lauknya banyak dan bisa dibagi, jadi setiap orang dapat yang disukai.

**Kumpul komunitas atau arisan.** Pesan VIP room supaya obrolan lebih leluasa. Kalau suka makan ramai-ramai, baca juga cerita tentang [makan bajamba](/whats-on/makan-bajamba-tradisi-makan-bersama-minangkabau).

**Jamuan bisnis.** Suasananya rapi tanpa terasa kaku.

## Yang sebaiknya dipesan
Mulai dari rendang dan ayam pop, tambah gulai kambing untuk yang suka kuah kental, lalu tutup dengan es tebak. Menu PDF khusus Bintaro bisa dibuka di [halaman menu](/menu).

## Cara reservasi
Isi [form reservasi Bintaro](/reservasi?outlet=bintaro) dengan tanggal, jam, dan jumlah tamu. Setelah itu Anda akan diarahkan ke WhatsApp admin outlet untuk konfirmasi. Untuk VIP room, pesan paling lambat sehari sebelumnya.`,
  },
];

/** Dijalankan saat server menyala. Penanda di tabel seed_runs memastikan kumpulan ini hanya masuk sekali. */
export async function seedArticleBatch(): Promise<void> {
  try {
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" }).format(new Date());
    const added = await requireDb().transaction(async (tx) => {
      const claimed = await tx.execute(
        sql`INSERT INTO "seed_runs" ("name") VALUES (${ARTICLE_BATCH}) ON CONFLICT DO NOTHING`,
      );
      if (!claimed.rowCount) return 0;
      const rows = await tx
        .insert(whatsOnArticles)
        .values(
          ARTICLES.map((article, index) => ({
            slug: article.slug,
            titleId: article.title,
            titleEn: "",
            excerptId: article.excerpt,
            excerptEn: "",
            contentId: article.content,
            contentEn: "",
            categoryId: article.category[0],
            categoryEn: article.category[1],
            imagePath: `/artikel/${article.image}.jpg`,
            publishedAt: today,
            sortOrder: index,
          })),
        )
        .onConflictDoNothing()
        .returning({ id: whatsOnArticles.id });
      return rows.length;
    });
    if (added) console.log(`[artikel] ${added} artikel baru ditambahkan`);
  } catch (error) {
    console.error("[artikel] gagal menambahkan artikel:", error);
  }
}

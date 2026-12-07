/**
 * Artikel SEO untuk Syauqi Fresh Seafood (batch 1 + batch 2 = 50).
 * Dipakai oleh upsert-seo-articles.mjs (dan bisa di-import ke seed TypeScript).
 */

import { articlesBatch2 } from "./articles-seo-batch2.mjs";

const MEDIA = "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed";

const articlesBatch1 = [
  {
    slug: "cara-menyimpan-seafood-agar-tetap-segar",
    title: "Cara Menyimpan Seafood Agar Tetap Segar di Rumah",
    excerpt:
      "Panduan praktis menyimpan ikan, udang, dan kerang di kulkas atau freezer supaya tetap segar sampai dimasak.",
    body: `Beli seafood segar memang enak, tapi kalau salah simpan rasanya cepat turun. Di Syauqi Fresh Seafood Muara Angke, kami selalu kirim dengan styrofoam + es — setelah sampai rumah, lanjutkan penyimpanan yang benar.

Di kulkas (1–2 hari)
• Bungkus rapat dengan plastik food grade atau wadah tertutup.
• Letakkan di rak paling bawah, di atas wadah berisi es batu bila memungkinkan.
• Jangan cuci dulu kalau belum mau dimasak — air mempercepat pembusukan.

Di freezer (hingga 1 bulan)
• Keringkan permukaan dengan tisu dapur, bungkus rapat, buang udara sebanyak mungkin.
• Labeli tanggal. Cairkan pelan di kulkas semalaman, jangan di suhu ruang.

Khusus kepiting hidup
Simpan di bagian bawah kulkas (bukan freezer) dengan kain lembap, maksimal 1–2 hari.

Ingin stok always ready? Order fresh atau frozen dari lapak TPI kami via website atau WhatsApp.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DebqliVoFCc.webp`,
    is_featured: true,
    seo_title: "Cara Menyimpan Seafood Segar di Rumah | Syauqi Fresh",
    seo_description:
      "Tips menyimpan ikan, udang, kepiting, dan kerang di kulkas atau freezer agar tetap segar. Panduan dari supplier Muara Angke.",
    daysAgo: 40,
  },
  {
    slug: "resep-udang-saus-padang",
    title: "Resep Udang Saus Padang Praktis untuk Keluarga",
    excerpt: "Udang juicy dengan saus padang pedas manis — siap di meja makan dalam 20 menit.",
    body: `Udang saus padang adalah hidangan andalan keluarga Indonesia. Pakai udang vaname segar dari Muara Angke, rasanya jauh lebih mantap.

Bahan (2–3 porsi)
• 500 g udang vaname segar
• 5 siung bawang merah, 3 bawang putih
• 5 cabai merah keriting (sesuaikan selera)
• 2 sdm saus tomat, 1 sdm sambal botolan
• Garam, gula, dan sedikit air

Cara membuat
1. Tumis bawang dan cabai hingga harum.
2. Masukkan saus tomat, sambal, garam, gula, dan sedikit air. Masak sampai mendidih.
3. Masukkan udang. Aduk 3–4 menit sampai berubah warna — jangan terlalu lama agar tetap juicy.
4. Sajikan hangat dengan nasi putih dan lalapan.

Tips dari lapak: pilih udang yang kepala masih kuat menempel dan bau laut segar. Order Udang Vaname di Syauqi Fresh Seafood, minta dibuang kepala atau dikupas biar langsung masak.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Deb-1d5zsVw.webp`,
    is_featured: true,
    seo_title: "Resep Udang Saus Padang Praktis 20 Menit | Syauqi Fresh",
    seo_description:
      "Resep udang saus padang praktis pakai udang vaname segar dari TPI Muara Angke. Cocok untuk keluarga di Jakarta.",
    daysAgo: 38,
  },
  {
    slug: "kenapa-harga-seafood-berubah-setiap-hari",
    title: "Kenapa Harga Seafood Berubah Setiap Hari?",
    excerpt: "Harga di lapak mengikuti hasil lelang TPI Muara Angke — ini penjelasan singkatnya.",
    body: `Setiap subuh, kapal-kapal pendarat di TPI Muara Angke. Hasil tangkapan dilelang, dan harga terbentuk dari pasokan hari itu. Itulah kenapa harga seafood di Jakarta bisa beda pagi dan sore.

Faktor yang memengaruhi harga
• Cuaca & musim — ombak besar = tangkapan lebih sedikit.
• Jenis & ukuran — udang jumbo atau kerapu premium harganya lebih fluktuatif.
• Permintaan pasar — menjelang hari raya harga biasanya naik.

Karena itu beberapa produk di toko kami bertanda "Tanya Harga". Anda tetap bisa order; penjual akan konfirmasi harga lelang terbaru di WhatsApp.

Untuk produk yang harganya lebih stabil (udang vaname ukuran standar, tongkol, kerang hijau, ikan tawar seperti nila dan gurame), kami tampilkan harga per kg langsung di website Syauqi Fresh Seafood.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/5ZjIUDYl51g.webp`,
    is_featured: true,
    seo_title: "Kenapa Harga Seafood Berubah Setiap Hari? | Muara Angke",
    seo_description:
      "Penjelasan harga seafood mengikuti lelang TPI Muara Angke setiap pagi. Beli transparan di Syauqi Fresh Seafood.",
    daysAgo: 36,
  },
  {
    slug: "jual-ikan-nila-segar-jakarta",
    title: "Jual Ikan Nila Segar Jakarta — Harga Grosir & Eceran",
    excerpt:
      "Cari ikan nila segar di Jakarta? Syauqi Fresh Seafood sediakan nila siap masak, kirim hari yang sama ke seluruh Jabodetabek.",
    body: `Ikan nila adalah pilihan favorit keluarga karena dagingnya tebal, sedikit duri, dan cocok digoreng, dibakar, maupun digulai. Di Syauqi Fresh Seafood, kami jual ikan nila segar untuk eceran rumah tangga maupun grosir resto dan katering.

Kenapa pilih nila dari kami?
• Stok rutin setiap hari dari pemasok terpercaya
• Bisa dibersihkan sesuai permintaan (buang sisik, belah, fillet)
• Pengiriman styrofoam + es ke Jakarta, Bekasi, Depok, Tangerang, Bogor
• Cocok dipadukan dengan paket ikan tawar lain: gurame, patin, bawal tawar

Cara order mudah
1. Cek produk Nila di katalog website
2. Pilih berat (0,5 kg, 1 kg, atau lebih)
3. Checkout atau chat WhatsApp untuk konfirmasi stok hari ini

Butuh supply mingguan untuk warung atau resto? Hubungi kami — harga grosir lebih hemat.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/mVoSei9mnY4.webp`,
    is_featured: true,
    seo_title: "Jual Ikan Nila Segar Jakarta Grosir & Eceran | Syauqi Fresh",
    seo_description:
      "Beli ikan nila segar di Jakarta dari Syauqi Fresh Seafood. Kirim hari ini, siap dibersihkan, cocok rumah & resto.",
    daysAgo: 34,
  },
  {
    slug: "resep-gurame-bakar-kecap",
    title: "Resep Gurame Bakar Kecap Manis Gurih",
    excerpt: "Gurame segar dibakar dengan bumbu kecap — kulit garing, daging lembut, cocok untuk makan malam keluarga.",
    body: `Gurame bakar kecap selalu jadi andalan saat kumpul keluarga. Pakai gurame segar ukuran sedang agar matang merata.

Bahan
• 1 ekor gurame (600 g ke atas) — belah punggung, bersihkan
• 4 siung bawang putih, 3 bawang merah
• 3 sdm kecap manis
• 1 sdm air jeruk nipis, garam, merica
• Minyak untuk olesan

Cara membuat
1. Lumuri gurame dengan jeruk nipis dan garam. Diamkan 10 menit.
2. Haluskan bawang, campur kecap dan merica.
3. Oles bumbu ke kedua sisi ikan. Bakar di atas bara atau teflon anti lengket sampai kecokelatan.
4. Oles sisa bumbu saat balik. Sajikan dengan lalapan dan sambal terasi.

Order Gurame segar di Syauqi Fresh Seafood Muara Angke — tersedia ukuran 200–500 g dan 600 g up. Minta dibersihkan biar langsung bumbu.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DebqliVoFCc.webp`,
    is_featured: false,
    seo_title: "Resep Gurame Bakar Kecap Manis Gurih | Syauqi Fresh",
    seo_description:
      "Resep gurame bakar kecap praktis pakai ikan gurame segar. Order gurame Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 32,
  },
  {
    slug: "bedanya-ikan-tawar-dan-ikan-laut",
    title: "Bedanya Ikan Tawar dan Ikan Laut — Mana yang Cocok untuk Anda?",
    excerpt:
      "Nila, gurame, patin vs kakap, tongkol, kembung: perbedaan rasa, cara masak, dan kapan sebaiknya dipilih.",
    body: `Banyak pelanggan Syauqi Fresh Seafood bertanya: lebih baik beli ikan tawar atau ikan laut? Jawabannya tergantung menu dan selera.

Ikan air tawar (nila, gurame, patin, gabus, bawal tawar, bandeng)
• Rasa lebih netral, mudah menerima bumbu
• Cocok digoreng, dibakar kecap, digulai, atau dipepes
• Harga relatif stabil, cocok stok rutin rumah & katering
• Daging cenderung lebih lembut

Ikan laut (kakap, kerapu, tongkol, kembung, tenggiri, selar)
• Aroma laut khas, lebih "seafood"
• Cocok steam, asam pedas, bakar bumbu padang, atau dibuat bakso
• Harga mengikuti lelang TPI Muara Angke harian
• Banyak pilihan ukuran premium untuk resto

Tips kami: untuk menu sehari-hari pilih ikan tawar; untuk hidangan spesial atau resto seafood, pilih ikan laut fresh dari kapal. Di website kami keduanya tersedia — fresh & frozen.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Q1pTm_ZDej4.webp`,
    is_featured: true,
    seo_title: "Bedanya Ikan Tawar vs Ikan Laut | Panduan Beli Seafood",
    seo_description:
      "Perbandingan ikan air tawar dan ikan laut: rasa, harga, cara masak. Beli keduanya di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 30,
  },
  {
    slug: "supplier-seafood-muara-angke-untuk-resto",
    title: "Supplier Seafood Muara Angke untuk Resto, Hotel & Katering",
    excerpt:
      "Butuh supply udang, ikan, cumi, dan kepiting rutin? Syauqi Fresh Seafood siap kirim pagi sesuai jadwal dapur Anda.",
    body: `Restoran dan hotel di Jakarta butuh seafood yang konsisten kualitasnya — bukan hanya murah di hari pertama. Syauqi Fresh Seafood melayani supply B2B dari lapak TPI Muara Angke Blok A 67–70.

Yang kami siapkan untuk mitra resto
• Udang vaname & tiger berbagai size (25/29 sampai 100/120)
• Cumi segar size 6/8, 15/20, 21/27
• Ikan laut: kakap, kerapu, tenggiri, tongkol
• Ikan tawar: gurame, nila, patin, bandeng
• Kepiting bakau hidup/mati, kerang hijau & dara
• Kemasan hygiene + es, invoice rapi untuk accounting

Alur kerja sederhana
1. Kirim daftar kebutuhan mingguan via WhatsApp
2. Kami konfirmasi stok & harga lelang pagi
3. Kirim sesuai jam dapur (banyak mitra minta tiba jam 07.00)

Sudah dipercaya resto bahari, hotel, dan katering di Jabodetabek. Hubungi admin untuk daftar harga grosir hari ini.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeOrd3tzG4f.webp`,
    is_featured: true,
    seo_title: "Supplier Seafood Muara Angke untuk Resto & Hotel | Syauqi",
    seo_description:
      "Supplier seafood Jakarta dari TPI Muara Angke: udang, ikan, cumi, kepiting untuk resto, hotel, dan katering.",
    daysAgo: 28,
  },
  {
    slug: "resep-ikan-patin-asam-manis",
    title: "Resep Ikan Patin Asam Manis Segar dan Empuk",
    excerpt: "Patin goreng crispy disiram saus asam manis — menu rumahan yang selalu habis.",
    body: `Ikan patin punya daging lembut dan sedikit minyak alami, cocok untuk masakan asam manis atau pindang.

Bahan
• 500–700 g patin segar, potong steak
• 1 buah nanas, 1 wortel, ½ paprika
• 3 sdm saus tomat, 1 sdm cuka, gula, garam
• Bawang putih, cabe rawit (opsional)
• Tepung untuk celup goreng

Cara membuat
1. Lumuri patin garam, gulingkan tepung, goreng hingga kuning keemasan.
2. Tumis bawang, masukkan saus tomat, cuka, gula, sedikit air.
3. Masukkan nanas, wortel, paprika. Masak sampai saus mengental.
4. Siram di atas patin goreng. Sajikan segera.

Beli Patin segar di Syauqi Fresh Seafood — stok rutin, bisa dibersihkan. Cocok juga untuk resep patin bakar dan gulai.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/kNR9mZYGbSk.webp`,
    is_featured: false,
    seo_title: "Resep Ikan Patin Asam Manis Empuk | Syauqi Fresh",
    seo_description:
      "Resep patin asam manis praktis. Beli ikan patin segar Jakarta di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 26,
  },
  {
    slug: "cara-memilih-udang-vaname-segar",
    title: "Cara Memilih Udang Vaname Segar yang Benar",
    excerpt:
      "Ciri udang vaname berkualitas: kepala kuat, warna cerah, bau laut segar. Hindari udang yang sudah bau amoniak.",
    body: `Udang vaname adalah best seller di lapak kami. Banyak pembeli baru bingung membedakan udang segar dan yang sudah menurun kualitasnya. Berikut checklist dari pedagang TPI Muara Angke.

Ciri udang vaname segar
• Kepala masih kuat menempel, tidak mudah lepas
• Tubuh lentur, tidak kaku kering
• Warna abu kehijauan alami, mengkilap
• Bau laut segar — bukan amis menyengat atau amoniak
• Tidak berlendir berlebih

Ukuran yang sering dicari
• 25/29 & 30/39 — jumbo, cocok saus padang & bakar
• 50/59–70/79 — standar keluarga
• 80/89–100/120 — ekonomis untuk tumis & pejal

Di Syauqi Fresh Seafood Anda bisa pilih size per kg, lihat foto stok aktual, dan minta kupas atau buang kepala. Order online, kami antar dengan es ke seluruh Jakarta.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeZAHEfzoCw.webp`,
    is_featured: true,
    seo_title: "Cara Memilih Udang Vaname Segar | Tips dari Muara Angke",
    seo_description:
      "Panduan memilih udang vaname segar: ciri fisik, ukuran, dan tips beli online di Jakarta dari Syauqi Fresh.",
    daysAgo: 24,
  },
  {
    slug: "resep-kepiting-saus-tiram",
    title: "Resep Kepiting Saus Tiram Restaurant Style",
    excerpt: "Kepiting bakau segar dimasak saus tiram tebal — rasa resto, bisa dibuat di rumah.",
    body: `Kepiting saus tiram jadi menu spesial akhir pekan. Pakai kepiting bakau hidup agar manis alaminya keluar.

Bahan
• 1 kg kepiting bakau (hidup lebih baik)
• 4 siung bawang putih, 3 cm jahe
• 3 sdm saus tiram, 1 sdm kecap manis
• 1 sdm tepung maizena + air
• Garam, gula, lada, daun bawang

Cara membuat
1. Cuci kepiting, potong jadi 4–6 bagian, pukul cangkang agar bumbu meresap.
2. Tumis bawang dan jahe. Masukkan kepiting, aduk hingga berubah warna.
3. Tambah saus tiram, kecap, sedikit air. Tutup 5–7 menit.
4. Kentalkan dengan maizena, taburi daun bawang.

Order Kepiting Bakau di Syauqi Fresh Seafood — tersedia jantan, telur, hidup maupun mati. Kirim dengan es ke Jabodetabek.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/M5iMDHSVjlg.webp`,
    is_featured: false,
    seo_title: "Resep Kepiting Saus Tiram ala Resto | Syauqi Fresh",
    seo_description:
      "Resep kepiting saus tiram pakai kepiting bakau segar Muara Angke. Order kepiting hidup di Syauqi Fresh Seafood.",
    daysAgo: 22,
  },
  {
    slug: "bandeng-presto-dan-bandeng-bakar",
    title: "Bandeng Presto vs Bandeng Bakar — Pilih yang Mana?",
    excerpt:
      "Bandeng enak dalam banyak olahan. Simak kapan sebaiknya presto dan kapan lebih enak dibakar.",
    body: `Bandeng termasuk ikan favorit di Jawa karena gurih dan mudah didapat. Di Syauqi Fresh Seafood tersedia bandeng berbagai ukuran: 200–300 g, 400–600 g, 700–1000 g, hingga 1100 g up.

Bandeng presto
• Cocok untuk stok bekal dan lauk harian
• Duri lunak, aman untuk anak
• Pakai bandeng ukuran sedang agar matang merata di panci presto

Bandeng bakar
• Pilih bandeng besar (700 g ke atas) agar daging tebal
• Bumbu kecap atau bumbu kuning sama enaknya
• Kulit garing, aroma asap lebih menggoda

Tips beli: minta dibersihkan dan dibelah di lapak supaya langsung bumbu. Bandeng juga enak digoreng tepung atau dibuat pepes. Order di website kami untuk kiriman hari yang sama di Jakarta.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/C8PPrsOMqdE.webp`,
    is_featured: false,
    seo_title: "Bandeng Presto vs Bandeng Bakar | Panduan & Beli Segar",
    seo_description:
      "Perbandingan bandeng presto dan bakar plus tips pilih ukuran. Beli bandeng segar Jakarta di Syauqi Fresh.",
    daysAgo: 20,
  },
  {
    slug: "tips-beli-seafood-online-jakarta",
    title: "Tips Beli Seafood Online di Jakarta agar Tidak Kecewa",
    excerpt:
      "Beli ikan dan udang online aman jika tahu checklist-nya: foto stok, berat timbang, kemasan es, dan garansi segar.",
    body: `Semakin banyak orang Jakarta beli seafood online karena praktis. Agar tidak kecewa, ikuti tips dari kami yang setiap hari jualan di TPI Muara Angke.

Checklist sebelum order
1. Ada alamat lapak fisik yang jelas (kami di Blok A 67–70)
2. Ada foto/video stok aktual, bukan stock photo generik
3. Berat ditimbang transparan — idealnya ada video timbang
4. Pengemasan styrofoam + es batu atau gel ice
5. Garansi komplain jika tidak segar saat diterima
6. Channel chat cepat (WhatsApp) untuk konfirmasi stok

Area kirim Syauqi Fresh Seafood
Jakarta Utara–Timur–Barat–Selatan–Pusat, plus Bodetabek. Order sebelum jam cut-off bisa sampai hari yang sama.

Mulai dari eceran 0,5 kg sampai grosir puluhan kg. Jelajahi katalog produk di website, lalu checkout atau chat admin.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/ybXEt7lOn4U.webp`,
    is_featured: true,
    seo_title: "Tips Beli Seafood Online Jakarta Aman & Segar | Syauqi",
    seo_description:
      "Panduan beli seafood online di Jakarta: cek lapak, timbangan, kemasan es, garansi. Order di Syauqi Fresh Seafood.",
    daysAgo: 18,
  },
  {
    slug: "resep-cumi-goreng-tepung-crispy",
    title: "Resep Cumi Goreng Tepung Crispy Anti Alot",
    excerpt: "Rahasia cumi goreng renyah di luar, lembut di dalam — tanpa alot.",
    body: `Kesalahan paling sering saat menggoreng cumi: terlalu lama di minyak panas. Pakai cumi segar dari Muara Angke biar hasilnya maksimal.

Bahan
• 500 g cumi segar, bersihkan, potong rings
• 100 g tepung terigu + 50 g tepung beras
• 1 putih telur, garam, ketumbar, lada, baking powder secukupnya
• Air es untuk adonan

Cara membuat
1. Rendam cumi sebentar dengan air jeruk nipis dan garam, bilas.
2. Campur tepung kering dengan bumbu. Celup cumi ke putih telur, lalu gulingkan tepung.
3. Goreng di minyak panas sedang-tinggi 1–2 menit saja sampai kuning.
4. Tiriskan, sajikan dengan saus sambal atau mayones.

Pilih Cumi 15/20 atau 21/27 untuk goreng tepung; size 6/8 lebih pas untuk cumi bakar atau asam manis. Order di Syauqi Fresh Seafood.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/59ecG-H1FLI.webp`,
    is_featured: false,
    seo_title: "Resep Cumi Goreng Tepung Crispy Anti Alot | Syauqi Fresh",
    seo_description:
      "Resep cumi goreng tepung crispy yang tidak alot. Beli cumi segar Jakarta dari Syauqi Fresh Seafood.",
    daysAgo: 16,
  },
  {
    slug: "ikan-kakap-merah-steam-dan-bakar",
    title: "Ikan Kakap Merah untuk Steam dan Bakar — Tips Memilih",
    excerpt:
      "Kakap merah premium cocok untuk steam lemon dan bakar bumbu. Simak ukuran ideal dan ciri ikan segar.",
    body: `Kakap merah (red snapper) adalah ikan laut premium yang sering diminta resto dan rumah tangga untuk hidangan spesial.

Steam kakap
• Pilih ikan utuh 600 g–1,2 kg
• Bumbu sederhana: jahe, bawang, lemon/jeruk nipis, kecap asin, minyak wijen
• Kukus 12–18 menit tergantung ukuran — jangan overcook

Bakar kakap
• Boleh utuh atau fillet
• Bumbu kecap atau bumbu padang sama enak
• Bakar api sedang agar kulit tidak gosong sebelum matang

Ciri kakap segar: mata jernih menonjol, sisik mengkilap, daging kenyal, bau laut bersih. Order Kakap Merah atau Kakap Putih di Syauqi Fresh Seafood — stok mengikuti lelang pagi Muara Angke.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeJovEQzbcN.webp`,
    is_featured: false,
    seo_title: "Ikan Kakap Merah Steam & Bakar | Tips Pilih Segar",
    seo_description:
      "Tips pilih dan masak kakap merah untuk steam lemon atau bakar. Beli kakap segar di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 14,
  },
  {
    slug: "manfaat-makan-ikan-segar-setiap-minggu",
    title: "Manfaat Makan Ikan Segar Setiap Minggu untuk Keluarga",
    excerpt:
      "Ikan segar kaya protein dan omega-3. Variasikan ikan tawar dan laut agar menu keluarga lebih bergizi.",
    body: `Membiasakan makan ikan 2–3 kali seminggu membantu asupan protein berkualitas tanpa harus selalu makan daging merah.

Manfaat umum ikan segar
• Protein mudah dicerna
• Sumber omega-3 (terutama ikan laut berlemak seperti tongkol dan kembung)
• Lebih ringan di perut dibanding gorengan daging berulang
• Banyak pilihan masakan: goreng, bakar, kuah, pepes

Contoh rotasi menu mingguan
• Senin: nila goreng crispy
• Rabu: udang tumis atau saus padang
• Jumat: tongkol balado atau kakap steam
• Minggu: gurame bakar atau kepiting spesial

Siapkan stok mudah dengan order paket di Syauqi Fresh Seafood — ada paket bakar keluarga dan paket stok kulkas. Segar dari TPI, sampai rumah tetap dingin.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/zHT1LEb8js0.webp`,
    is_featured: false,
    seo_title: "Manfaat Makan Ikan Segar Setiap Minggu | Syauqi Fresh",
    seo_description:
      "Manfaat ikan segar untuk keluarga plus ide menu mingguan. Belanja ikan tawar & laut di Syauqi Fresh Seafood.",
    daysAgo: 12,
  },
  {
    slug: "resep-tongkol-balado",
    title: "Resep Tongkol Balado Pedas Nagih",
    excerpt: "Tongkol goreng disiram sambal balado merah — lauk klasik yang selalu bikin nambah nasi.",
    body: `Tongkol balado adalah lauk hemat bergizi. Daging tongkol padat dan tidak mudah hancur saat digoreng.

Bahan
• 500 g ikan tongkol segar, potong
• 10 cabe merah, 5 cabe rawit, 6 bawang merah, 3 bawang putih
• 1 buah tomat, gula, garam, air jeruk nipis

Cara membuat
1. Lumuri tongkol jeruk nipis dan garam, goreng hingga matang.
2. Haluskan atau iris kasar bumbu, tumis hingga harum dan minyak keluar.
3. Masukkan tomat, gula, garam. Aduk sampai sambal matang.
4. Masukkan tongkol, aduk rata. Matikan api.

Variasi: pakai Tongkol Batik atau Tongri sesuai stok harian. Order di Syauqi Fresh Seafood Muara Angke — harga ramah untuk lauk harian maupun katering.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/IYSfOy-9Xhc.webp`,
    is_featured: false,
    seo_title: "Resep Tongkol Balado Pedas Nagih | Syauqi Fresh",
    seo_description:
      "Resep tongkol balado praktis. Beli ikan tongkol segar Jakarta di Syauqi Fresh Seafood TPI Muara Angke.",
    daysAgo: 10,
  },
  {
    slug: "grosir-ikan-tawar-gurame-nila-patin",
    title: "Grosir Ikan Tawar: Gurame, Nila, Patin untuk Warung & Resto",
    excerpt:
      "Harga grosir ikan air tawar untuk usaha kuliner. Stok stabil, bisa request bersih, kirim terjadwal.",
    body: `Usaha pecel lele, rumah makan Padang, warung makan, dan katering biasanya butuh ikan tawar dalam jumlah besar setiap minggu. Syauqi Fresh Seafood siap supply.

Produk ikan tawar yang sering digrosir
• Nila — goreng dan bakar
• Gurame — bakar kecap, asam manis (ukuran 200–500 & 600 up)
• Patin — gulai, bakar, asam manis
• Bawal tawar — goreng tepung
• Gabus — pucung, soto, kuah kuning
• Bandeng — presto dan bakar

Keuntungan order grosir di kami
• Harga lebih kompetitif untuk volume besar
• Jadwal kirim bisa disepakati (pagi dapur)
• Satu vendor untuk ikan tawar + seafood laut
• Admin responsif via WhatsApp

Kirim daftar kebutuhan Anda (jenis, ukuran, kg/minggu). Kami bantu susunkan penawaran. Melayani Jakarta dan Bodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/A9c6zlsizaw.webp`,
    is_featured: true,
    seo_title: "Grosir Ikan Tawar Gurame Nila Patin Jakarta | Syauqi",
    seo_description:
      "Grosir ikan tawar Jakarta: gurame, nila, patin, gabus, bandeng untuk warung & resto. Syauqi Fresh Seafood.",
    daysAgo: 8,
  },
  {
    slug: "cara-bersihkan-kerang-hijau",
    title: "Cara Bersihkan Kerang Hijau agar Tidak Berpasir",
    excerpt:
      "Kerang hijau enak tapi sering berpasir jika salah dibersihkan. Ikuti langkah praktis dari lapak Muara Angke.",
    body: `Kerang hijau murah meriah dan kaya rasa laut. Agar tidak berpasir di mulut, bersihkan dengan benar sebelum dimasak.

Langkah membersihkan
1. Buang kerang yang sudah terbuka dan tidak menutup saat diketuk.
2. Gosok cangkang dengan sikat di air mengalir untuk buang lumut dan kotoran.
3. Rendam dalam air garam + sedikit tepung 20–30 menit agar kerang mengeluarkan pasir.
4. Bilas lagi sampai air jernih.
5. Rebus atau kukus singkat sampai membuka, buang yang tetap tertutup.

Ide masakan: kerang saus padang, lada hitam, atau rebus pedas. Order Kerang Hijau dan Kerang Dara di Syauqi Fresh Seafood — sering ada promo, dikemas bersih siap olah.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeT5cP5zCoV.webp`,
    is_featured: false,
    seo_title: "Cara Bersihkan Kerang Hijau Anti Pasir | Syauqi Fresh",
    seo_description:
      "Panduan membersihkan kerang hijau agar tidak berpasir. Beli kerang segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "musim-ikan-di-muara-angke",
    title: "Musim Ikan di Muara Angke: Jenis yang Melimpah per Bulan",
    excerpt:
      "Hasil tangkapan nelayan berubah mengikuti musim. Kenali kapan udang, tongkol, dan ikan tertentu sedang banyak.",
    body: `Sebagai pedagang di TPI Muara Angke, kami melihat pola musim yang berulang setiap tahun. Memahami musim membantu Anda dapat harga lebih baik dan kualitas optimal.

Pola umum (bisa bergeser karena cuaca)
• Pasca ombak besar: stok ikan laut turun, harga naik sementara
• Musim udang: vaname budidaya relatif stabil sepanjang tahun; windu & tiger lebih fluktuatif
• Tongkol & kembung: sering melimpah di periode tertentu — cocok stok balado/pindang
• Kepiting: kualitas terbaik saat cuaca mendukung; pilih hidup untuk menu premium
• Ikan tawar: lebih stabil karena banyak dari budidaya (nila, gurame, patin)

Saran praktis
Cek website atau tanya admin setiap pagi untuk "tangkapan hari ini". Produk bertanda today catch biasanya paling fresh. Untuk kebutuhan acara, order H-1 agar kami reservasi stok.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeeG1W1TzcN.webp`,
    is_featured: false,
    seo_title: "Musim Ikan di Muara Angke | Panduan Beli Seafood",
    seo_description:
      "Mengenal musim ikan dan udang di TPI Muara Angke agar beli lebih hemat dan segar di Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "resep-gabus-pucung-betawi",
    title: "Resep Gabus Pucung Betawi Autentik",
    excerpt:
      "Gabus pucung kuah hitam khas Betawi — manis, pahit, pedas berpadu. Pakai ikan gabus segar biar kuahnya nendang.",
    body: `Gabus pucung adalah warisan kuliner Betawi. Kunci enaknya ada di ikan gabus segar dan kluwek yang sudah diolah benar.

Bahan utama
• 500–700 g ikan gabus segar, potong
• 3–4 butir kluwek, 4 kemiri, 6 bawang merah, 4 bawang putih
• Kunyit, jahe, lengkuas, serai, daun salam
• Gula merah, garam, asam

Cara singkat
1. Goreng atau rebus sebentar gabus.
2. Haluskan bumbu + kluwek, tumis hingga harum.
3. Tambah air, masukkan rempah utuh. Didihkan.
4. Masukkan ikan, masak sampai kuah mengental dan meresap.
5. Koreksi rasa manis-pahit-asin.

Cari Gabus segar di katalog Syauqi Fresh Seafood. Kami juga sediakan aneka ikan tawar dan laut untuk menu Betawi maupun modern. Order online, kirim se-Jabodetabek.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/CcIGktJyVIY.webp`,
    is_featured: false,
    seo_title: "Resep Gabus Pucung Betawi Autentik | Syauqi Fresh",
    seo_description:
      "Resep gabus pucung Betawi dengan ikan gabus segar. Beli gabus dan ikan tawar di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 2,
  },
  {
    slug: "cara-memilih-kepiting-bakau-hidup-segar",
    title: "Cara Memilih Kepiting Bakau Hidup yang Segar",
    excerpt:
      "Ciri kepiting bakau hidup berkualitas: gerakan aktif, cangkang keras, dan bau laut segar. Panduan singkat dari lapak TPI Muara Angke.",
    body: `Kepiting bakau hidup jadi pilihan favorit untuk saus padang, lada hitam, maupun rebus pedas. Tapi kalau salah pilih, dagingnya bisa kosong atau amis. Berikut cara memilih kepiting bakau hidup segar ala pedagang di TPI Muara Angke.

Ciri kepiting bakau bagus
• Masih bergerak aktif — capit dan kaki bereaksi saat disentuh.
• Cangkang keras dan tebal (bukan lunak/molting) — isi daging lebih penuh.
• Bau laut segar, tidak amis atau bau lumpur menyengat.
• Berat terasa padat di tangan, tidak “keropos”.
• Warna cangkang mengkilap, tidak kusam berjamur.

Hindari kalau
• Lemas atau diam total.
• Busung air di bawah perut (sering tanda molting / isi kurang).
• Bau busuk, lendir berlebih, atau kaki banyak yang lepas.

Tips belanja & masak
• Untuk resto atau acara, pesan H-1 agar kami siapkan stok hidup.
• Simpan di kulkas bawah dengan kain lembap (bukan freezer), maksimal 1–2 hari.
• Masak setelah dibersihkan dan dikukus singkat supaya bumbu meresap.

Order Kepiting Bakau hidup di Syauqi Fresh Seafood — dikemas hati-hati dengan es, kirim se-Jabodetabek. Bisa eceran maupun grosir untuk resto dan katering.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/M5iMDHSVjlg.webp`,
    is_featured: true,
    seo_title: "Cara Memilih Kepiting Bakau Hidup Segar | Syauqi Fresh",
    seo_description:
      "Panduan memilih kepiting bakau hidup segar: ciri aktif, cangkang keras, bau laut. Beli kepiting bakau Jakarta di Syauqi Fresh Muara Angke.",
    daysAgo: 0,
  },
];

export const articles = [...articlesBatch1, ...articlesBatch2];

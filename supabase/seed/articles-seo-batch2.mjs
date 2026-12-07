/**
 * 29 artikel SEO batch 2 — keyword gap produk, resep, dan intent beli.
 * Digabung ke articles-seo-data.mjs / upsert-seo-articles.mjs.
 */

const MEDIA = "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed";

export const articlesBatch2 = [
  {
    slug: "jual-lobster-bambu-jakarta",
    title: "Jual Lobster Bambu Hidup Jakarta — Stok Terbatas",
    excerpt:
      "Cari lobster bambu hidup di Jakarta? Syauqi Fresh Seafood sediakan lobster bambu 300–500 gr/ekor, kirim se-Jabodetabek.",
    body: `Lobster bambu hidup adalah menu premium untuk acara, resto, dan hadiah spesial. Di Syauqi Fresh Seafood Muara Angke, kami jual lobster bambu hidup dengan berat sekitar 300–500 gram per ekor.

Kenapa order di sini?
• Langsung dari nelayan / lelang TPI — kondisi hidup
• Bisa diminta belah dua siap panggang
• Dikemas khusus agar tetap hidup sampai tujuan
• Cocok kukus mentega atau bakar garlic butter

Stok lobster sangat terbatas setiap hari. Tanya ketersediaan dan harga via WhatsApp sebelum checkout. Area kirim: Jakarta, Bekasi, Depok, Tangerang, Bogor.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/SrzCO9_mkNw.webp`,
    is_featured: true,
    seo_title: "Jual Lobster Bambu Hidup Jakarta | Syauqi Fresh",
    seo_description:
      "Beli lobster bambu hidup di Jakarta dari TPI Muara Angke. Stok terbatas, kirim Jabodetabek. Order di Syauqi Fresh Seafood.",
    daysAgo: 0,
  },
  {
    slug: "jual-udang-windu-segar-jakarta",
    title: "Jual Udang Windu Segar Jakarta Grosir & Eceran",
    excerpt:
      "Udang windu size 20–25 segar untuk bakar, asam manis, dan tempura. Harga grosir tersedia di Syauqi Fresh Seafood.",
    body: `Udang windu (tiger prawn) punya daging tebal dan garis khas yang disukai resto seafood. Syauqi Fresh Seafood jual udang windu segar size 20–25 ekor per kg untuk rumah tangga maupun grosir.

Pilihan olahan di dapur
• Bakar madu atau garlic butter
• Asam manis dan saus padang
• Tempura / goreng tepung

Keunggulan order kami: sortir harian, bisa dibuang kepala atau dikupas, dikemas styrofoam + es. Ada harga bertingkat untuk pembelian 5 kg dan 10 kg. Order Udang Windu di website atau WhatsApp Syauqi Fresh Seafood Muara Angke.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeRScYiz7PX.webp`,
    is_featured: true,
    seo_title: "Jual Udang Windu Segar Jakarta Grosir | Syauqi Fresh",
    seo_description:
      "Udang windu segar size 20–25 di Jakarta. Grosir & eceran, kirim Jabodetabek dari TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 0,
  },
  {
    slug: "jual-udang-tiger-jumbo-jakarta",
    title: "Jual Udang Tiger Jumbo Jakarta — Size 8–10",
    excerpt:
      "Udang tiger jumbo 8–10 ekor per kg untuk grill dan menu spesial. Harga mengikuti lelang harian Muara Angke.",
    body: `Udang tiger jumbo cocok untuk menu spesial, grill, butter garlic, atau sajian resto. Di Syauqi Fresh Seafood, udang tiger jumbo size 8–10 ekor per kg stoknya terbatas dan harga mengikuti lelang TPI setiap pagi.

Cara order
1. Cek ketersediaan via WhatsApp (produk bertanda Tanya Harga).
2. Pilih proses: utuh, buang kepala, atau kupas.
3. Kami kirim dengan es agar tetap dingin.

Ingin ukuran lebih ekonomis? Lihat juga Udang Vaname dan Udang Windu di katalog Syauqi Fresh Seafood. Kirim se-Jabodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeOrd3tzG4f.webp`,
    is_featured: false,
    seo_title: "Jual Udang Tiger Jumbo Jakarta Size 8–10 | Syauqi",
    seo_description:
      "Beli udang tiger jumbo Jakarta size 8–10. Harga lelang harian TPI Muara Angke. Order di Syauqi Fresh Seafood.",
    daysAgo: 1,
  },
  {
    slug: "jual-rajungan-segar-jakarta",
    title: "Jual Rajungan Segar Jakarta untuk Sup & Kari",
    excerpt:
      "Rajungan (blue swimming crab) manis dan gurih — ideal untuk sup jagung kepiting, kari, dan saus.",
    body: `Rajungan punya rasa manis khas yang beda dari kepiting bakau. Syauqi Fresh Seafood sediakan rajungan untuk menu rumah maupun resto di Jakarta dan sekitarnya.

Cocok untuk
• Sup jagung kepiting
• Kari atau gulai rajungan
• Saus padang / lada hitam

Rajungan kami disortir dan dibekukan cepat agar rasa manisnya terjaga. Order online, dikemas rapi, kirim Jabodetabek. Butuh kepiting bakau hidup? Tersedia juga di katalog yang sama.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/9Lu0Q5yu1_U.webp`,
    is_featured: false,
    seo_title: "Jual Rajungan Segar Jakarta | Syauqi Fresh Seafood",
    seo_description:
      "Beli rajungan segar Jakarta untuk sup dan kari. Kirim Jabodetabek dari Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 1,
  },
  {
    slug: "jual-bawal-putih-segar-jakarta",
    title: "Jual Bawal Putih Segar Jakarta — Daging Lembut",
    excerpt:
      "Bawal putih (silver pomfret) segar berkualitas, minim duri halus. Cocok digoreng kering atau tim jahe.",
    body: `Bawal putih digemari karena dagingnya lembut, manis, dan relatif minim duri halus. Di Syauqi Fresh Seafood, kami jual bawal putih segar size 4–6 ekor per kg hasil lelang / pasokan harian Muara Angke.

Ide masakan
• Goreng kering crispy
• Tim jahe dan jamur
• Steam sauce tiram

Bisa disiangi sebelum dikirim. Ada harga grosir untuk pembelian 5 kg ke atas. Order Bawal Putih di Syauqi Fresh Seafood — kirim Jakarta, Bekasi, Depok, Tangerang, Bogor.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/kNR9mZYGbSk.webp`,
    is_featured: true,
    seo_title: "Jual Bawal Putih Segar Jakarta | Syauqi Fresh",
    seo_description:
      "Beli bawal putih segar di Jakarta. Daging lembut, siap digoreng atau di-tim. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 1,
  },
  {
    slug: "jual-ikan-kerapu-segar-jakarta",
    title: "Jual Ikan Kerapu Segar Jakarta untuk Tim & Steamboat",
    excerpt:
      "Kerapu segar pilihan resto Chinese food. Harga mengikuti lelang TPI — tanya stok via WhatsApp.",
    body: `Ikan kerapu adalah andalan menu tim, steamboat, dan soup. Dagingnya kenyal dengan kulit bergelatin yang disukai penggemar Chinese food.

Di Syauqi Fresh Seafood Muara Angke:
• Kerapu segar ukuran sekitar 600 gr–1 kg per ekor
• Bisa disiangi, dipotong, atau fillet
• Harga mengikuti lelang harian (Tanya Harga)
• Stok terbatas — order H-1 untuk acara

Kirim dengan styrofoam + es ke seluruh Jabodetabek. Hubungi admin WhatsApp untuk konfirmasi ukuran dan harga hari ini.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DeJovEQzbcN.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Kerapu Segar Jakarta | Tim & Steamboat",
    seo_description:
      "Beli ikan kerapu segar Jakarta untuk tim, sup, dan steamboat. Harga lelang TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 2,
  },
  {
    slug: "jual-ikan-tenggiri-segar-jakarta",
    title: "Jual Ikan Tenggiri Segar Jakarta untuk Pempek & Steak",
    excerpt:
      "Tenggiri segar ukuran besar — fillet untuk pempek, otak-otak, siomay, atau steak ikan.",
    body: `Ikan tenggiri adalah bahan terbaik untuk pempek, otak-otak, dan siomay karena dagingnya padat dan tidak terlalu amis. Syauqi Fresh Seafood jual tenggiri segar ukuran besar (sekitar 2–4 kg per ekor).

Layanan siap olah
• Potong steak
• Fillet untuk adonan pempek
• Siangi utuh untuk dibakar

Ada harga bertingkat untuk order 5 kg ke atas. Cocok untuk UMKM pempek, katering, maupun masak rumah. Order Tenggiri di Syauqi Fresh Seafood, kirim se-Jabodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/P9xC_4kcH3A.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Tenggiri Segar Jakarta | Bahan Pempek",
    seo_description:
      "Beli ikan tenggiri segar Jakarta untuk pempek, otak-otak, dan steak. Fillet tersedia — Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 2,
  },
  {
    slug: "jual-ikan-kembung-segar-jakarta",
    title: "Jual Ikan Kembung Segar Jakarta Murah & Segar",
    excerpt:
      "Kembung segar kaya omega-3 untuk menu harian: goreng, bakar, atau asam pedas. Harga ramah keluarga.",
    body: `Ikan kembung adalah pilihan ekonomis yang tetap bergizi tinggi. Di Syauqi Fresh Seafood, kembung segar size 8–10 ekor per kg disortir harian dengan mata bening dan perut padat.

Menu favorit keluarga
• Goreng garing
• Bakar kecap atau rica
• Asam pedas / pindang

Ada harga lebih hemat untuk pembelian 10 kg. Order Kembung online, dikemas es, kirim Jakarta & sekitarnya dari lapak TPI Muara Angke.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/zHT1LEb8js0.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Kembung Segar Jakarta Murah | Syauqi",
    seo_description:
      "Beli ikan kembung segar Jakarta harga ramah. Grosir & eceran, kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 2,
  },
  {
    slug: "jual-selar-kuning-segar-jakarta",
    title: "Jual Selar Kuning Segar Jakarta — Harga Promo",
    excerpt:
      "Selar kuning (ekor kuning) segar harga ramah. Mantap digoreng garing, dibalado, atau dipepes.",
    body: `Selar kuning adalah ikan harian favorit karena harganya terjangkau dan rasanya gurih. Syauqi Fresh Seafood jual selar kuning segar size 10–12 ekor per kg, sering ada promo.

Cara masak praktis
• Goreng garing dengan sedikit tepung
• Balado atau sambal hijau
• Pepes atau pindang

Bisa dibersihkan sebelum kirim. Harga grosir 10 kg lebih hemat. Order Selar Kuning di website Syauqi Fresh Seafood — dari Muara Angke ke dapur Anda.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/DePGJ4wTFg4.webp`,
    is_featured: false,
    seo_title: "Jual Selar Kuning Segar Jakarta Promo | Syauqi",
    seo_description:
      "Beli selar kuning segar Jakarta harga promo. Cocok goreng dan balado. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 3,
  },
  {
    slug: "jual-sotong-segar-jakarta",
    title: "Jual Sotong Segar Jakarta Daging Tebal",
    excerpt:
      "Sotong segar berdaging tebal untuk bakar kecap, saus tiram, dan sambal matah. Kirim se-Jabodetabek.",
    body: `Sotong beda dari cumi: dagingnya lebih tebal dan manis saat dibakar. Di Syauqi Fresh Seafood, sotong segar size 5–8 ekor per kg siap diantar ke rumah atau resto Anda.

Rekomendasi olahan
• Bakar bumbu kecap
• Saus tiram atau lada hitam
• Sambal matah mentah (setelah direbus singkat)

Bisa dibersihkan / dipotong sesuai permintaan. Order Sotong atau Cumi Segar di katalog Syauqi Fresh Seafood Muara Angke.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/g25oikHMzmQ.webp`,
    is_featured: false,
    seo_title: "Jual Sotong Segar Jakarta | Syauqi Fresh Seafood",
    seo_description:
      "Beli sotong segar Jakarta daging tebal untuk bakar dan saus. Kirim Jabodetabek dari TPI Muara Angke.",
    daysAgo: 3,
  },
  {
    slug: "jual-kerang-dara-jakarta",
    title: "Jual Kerang Dara Segar Jakarta",
    excerpt:
      "Kerang dara (blood cockle) segar untuk rebus sambal, saus padang, atau tumis pedas.",
    body: `Kerang dara favorit banyak orang karena rasanya manis dan praktis dimasak. Syauqi Fresh Seafood jual kerang dara segar yang sudah dicuci dan disortir.

Tips singkat
• Rebus sebentar sampai membuka
• Buang yang tetap tertutup
• Sajikan dengan sambal kacang atau saus padang

Bisa order 1 kg, 2 kg, atau 5 kg. Gabungkan dengan Kerang Hijau untuk paket rebusan lengkap. Order online di Syauqi Fresh Seafood, kirim Jabodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/JDsxFu9pTIs.webp`,
    is_featured: false,
    seo_title: "Jual Kerang Dara Segar Jakarta | Syauqi Fresh",
    seo_description:
      "Beli kerang dara segar Jakarta untuk rebus sambal dan saus padang. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 3,
  },
  {
    slug: "jual-cumi-jumbo-grosir-jakarta",
    title: "Jual Cumi Jumbo Grosir Jakarta untuk Resto",
    excerpt:
      "Cumi jumbo beku 2–4 ekor per kg untuk stok resto dan katering. Harga partai via WhatsApp.",
    body: `Resto dan katering butuh stok cumi ukuran besar yang stabil. Syauqi Fresh Seafood sediakan cumi jumbo beku (sekitar 2–4 ekor per kg) dengan kemasan rapi untuk inventory dapur.

Keuntungan grosir
• Ukuran jumbo konsisten
• Harga khusus pembelian partai
• Cocok goreng tepung, bakar, atau isi sayur
• Pengiriman terjadwal ke Jabodetabek

Untuk kebutuhan harian yang lebih kecil, lihat juga Cumi Segar. Hubungi WhatsApp Syauqi Fresh Seafood untuk penawaran grosir cumi jumbo.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/_jgK6jlxa2A.webp`,
    is_featured: false,
    seo_title: "Jual Cumi Jumbo Grosir Jakarta Resto | Syauqi",
    seo_description:
      "Supplier cumi jumbo grosir Jakarta untuk resto & katering. Harga partai, kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-layur-segar-jakarta",
    title: "Jual Ikan Layur Segar Jakarta",
    excerpt:
      "Layur segar berkilau perak — enak digoreng kering atau dimasak kuah kuning. Cek stok lelang harian.",
    body: `Ikan layur punya tekstur khas yang enak digoreng kering sampai crispy atau dimasak kuah kuning. Di Syauqi Fresh Seafood, layur datang dari hasil lelang TPI Muara Angke.

Catatan stok
Layur kadang cepat habis tergantung tangkapan hari itu. Jika bertanda stok kosong, tanya admin untuk estimasi kedatangan berikutnya atau ganti ke Selar Kuning / Kembung yang sering tersedia.

Order Layur saat stok ada — kami siangi sesuai permintaan dan kirim dengan es ke Jabodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/ybXEt7lOn4U.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Layur Segar Jakarta | Syauqi Fresh",
    seo_description:
      "Beli ikan layur segar Jakarta dari TPI Muara Angke. Cocok goreng kering & kuah kuning — Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-kuwe-segar-jakarta",
    title: "Jual Ikan Kuwe Segar Jakarta untuk Bakar",
    excerpt:
      "Kuwe (trevally) segar daging tebal — pas untuk bakar rica, asam manis, atau goreng.",
    body: `Ikan kuwe dikenal dengan daging tebal dan gurih. Syauqi Fresh Seafood jual kuwe segar ukuran sekitar 500 gr–1 kg per ekor, cocok untuk satu keluarga.

Ide menu
• Bakar rica-rica
• Asam manis
• Goreng tepung steak

Bisa disiangi atau dibelah sebelum dikirim. Order Kuwe di Syauqi Fresh Seafood Muara Angke — seafood segar ke Jakarta dan sekitarnya.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/A9c6zlsizaw.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Kuwe Segar Jakarta | Syauqi Fresh",
    seo_description:
      "Beli ikan kuwe segar Jakarta untuk bakar dan asam manis. Kirim Jabodetabek — Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-kurisi-segar-jakarta",
    title: "Jual Ikan Kurisi Segar Jakarta",
    excerpt:
      "Kurisi merah muda daging manis — favorit digoreng garing atau dimasak bumbu kuning.",
    body: `Ikan kurisi menarik di mata karena warna merah muda dan rasanya manis. Di Syauqi Fresh Seafood, kurisi segar size 6–8 ekor per kg siap untuk menu harian keluarga.

Cara masak populer
• Goreng garing utuh
• Bumbu kuning / kuning kunyit
• Asam pedas ringan

Order Kurisi online bersama ikan harian lain seperti Selar Kuning dan Kembung. Kirim dengan es dari Muara Angke ke Jabodetabek.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/bb00dB6zhM0.webp`,
    is_featured: false,
    seo_title: "Jual Ikan Kurisi Segar Jakarta | Syauqi Fresh",
    seo_description:
      "Beli ikan kurisi segar Jakarta. Enak digoreng garing atau bumbu kuning. Order di Syauqi Fresh Seafood.",
    daysAgo: 5,
  },
  {
    slug: "resep-lobster-bakar-mentega",
    title: "Resep Lobster Bakar Mentega Garlic praktis",
    excerpt:
      "Lobster bambu belah dua dipanggang dengan mentega bawang putih — rasa resto di rumah.",
    body: `Lobster bakar mentega terasa mewah tapi cara membuatnya sederhana jika bahan utamanya segar.

Bahan
• 1–2 ekor lobster bambu (belah dua)
• 50 g mentega, 4 siung bawang putih cincang
• Sedikit garam, merica, parsley / daun bawang
• Lemon untuk penyajian

Cara
1. Oles lobster dengan mentega cair + bawang putih + garam merica.
2. Panggang 8–12 menit sampai daging putih matang (jangan terlalu lama).
3. Siram sisa mentega panas, sajikan dengan lemon.

Order Lobster Bambu hidup di Syauqi Fresh Seafood — minta belah dua siap panggang biar langsung masak.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/8VdCjR0Z9cQ.webp`,
    is_featured: true,
    seo_title: "Resep Lobster Bakar Mentega Garlic | Syauqi Fresh",
    seo_description:
      "Resep lobster bakar mentega garlic praktis. Pakai lobster bambu segar dari Syauqi Fresh Seafood Jakarta.",
    daysAgo: 5,
  },
  {
    slug: "resep-udang-bakar-madu",
    title: "Resep Udang Bakar Madu Manis Gurih",
    excerpt:
      "Udang windu atau vaname dibakar dengan olesan madu kecap — cocok untuk BBQ akhir pekan.",
    body: `Udang bakar madu jadi andalan acara keluarga karena manis gurih dan praktis.

Bahan (3–4 porsi)
• 1 kg udang windu atau vaname
• 3 sdm madu, 2 sdm kecap manis
• 2 siung bawang putih, margarin / minyak
• Garam dan merica secukupnya

Cara
1. Campur madu, kecap, bawang putih, garam, merica.
2. Oles udang, diamkan 15 menit.
3. Bakar sambil dioles sisa bumbu sampai matang merata.

Pilih Udang Windu untuk ukuran besar, atau Udang Vaname untuk lebih ekonomis. Order di Syauqi Fresh Seafood Muara Angke.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Aeh7W9b03XE.webp`,
    is_featured: false,
    seo_title: "Resep Udang Bakar Madu Praktis | Syauqi Fresh",
    seo_description:
      "Resep udang bakar madu manis gurih pakai udang windu atau vaname segar dari Syauqi Fresh Seafood.",
    daysAgo: 5,
  },
  {
    slug: "resep-bawal-goreng-tepung",
    title: "Resep Bawal Goreng Tepung Crispy di Rumah",
    excerpt:
      "Bawal putih digoreng tepung sampai garing di luar, lembut di dalam — bekal dan lauk andalan.",
    body: `Bawal goreng tepung enak jika ikannya segar dan tepungnya tidak terlalu tebal.

Bahan
• 2–3 ekor bawal putih, siangi
• 4 sdm tepung terigu + 2 sdm maizena
• Garam, ketumbar, bawang putih bubuk
• Minyak untuk menggoreng

Cara
1. Lumuri bawal dengan garam dan bumbu.
2. Celup ke campuran tepung, tipiskan.
3. Goreng api sedang sampai kuning kecokelatan.

Sajikan dengan sambal dan lalapan. Order Bawal Putih segar di Syauqi Fresh Seafood — bisa diminta sudah disiangi.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/C8PPrsOMqdE.webp`,
    is_featured: false,
    seo_title: "Resep Bawal Goreng Tepung Crispy | Syauqi Fresh",
    seo_description:
      "Resep bawal goreng tepung crispy praktis. Beli bawal putih segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "resep-ikan-kembung-bakar",
    title: "Resep Ikan Kembung Bakar Kecap Pedas",
    excerpt:
      "Kembung bakar dengan bumbu kecap pedas — murah, cepat, dan cocok makan malam keluarga.",
    body: `Kembung bakar adalah cara paling praktis mengolah ikan ekonomis agar rasanya nendang.

Bahan
• 500–700 g ikan kembung
• 3 sdm kecap manis, 2 cabai rawit
• 3 bawang merah, 2 bawang putih
• Jeruk limau, garam

Cara
1. Haluskan bawang + cabai, campur kecap dan garam.
2. Oles ikan, bakar sampai matang sambil dioles ulang.
3. Peras limau sebelum disajikan.

Order Kembung segar di Syauqi Fresh Seafood untuk hasil bakar yang tidak amis.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/xjxihtExV9Q.webp`,
    is_featured: false,
    seo_title: "Resep Ikan Kembung Bakar Kecap Pedas | Syauqi",
    seo_description:
      "Resep ikan kembung bakar kecap pedas praktis. Beli kembung segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "resep-kerang-dara-saus-padang",
    title: "Resep Kerang Dara Saus Padang Pedas",
    excerpt:
      "Kerang dara dimasak saus padang pedas manis — siap dalam 15 menit untuk makan malam.",
    body: `Kerang dara saus padang praktis dan cocok jadi lauk nasi hangat.

Bahan
• 1 kg kerang dara, cuci bersih
• 5 bawang merah, 3 bawang putih, 7 cabai merah
• 2 sdm saus tomat, garam, gula
• Sedikit air

Cara
1. Rebus kerang singkat sampai membuka, tiriskan.
2. Tumis bumbu halus, masukkan saus tomat, garam, gula, air.
3. Masukkan kerang, aduk 3–5 menit.

Order Kerang Dara dan Kerang Hijau di Syauqi Fresh Seafood — sering ada promo kerang.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/JDsxFu9pTIs.webp`,
    is_featured: false,
    seo_title: "Resep Kerang Dara Saus Padang | Syauqi Fresh",
    seo_description:
      "Resep kerang dara saus padang pedas 15 menit. Beli kerang dara segar di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 6,
  },
  {
    slug: "resep-sotong-bakar-kecap",
    title: "Resep Sotong Bakar Kecap Manis Gurih",
    excerpt:
      "Sotong tebal dibakar dengan olesan kecap bawang — rasa manis gurih khas seafood bakar.",
    body: `Sotong bakar kecap mengandalkan ketebalan daging sotong supaya tidak cepat kering.

Bahan
• 500 g sotong segar, bersihkan
• 3 sdm kecap manis, 1 sdm margarin
• 3 siung bawang putih, merica
• Cabai rawit iris (opsional)

Cara
1. Iris sotong tidak putus atau biarkan utuh.
2. Oles campuran kecap + bawang + margarin.
3. Bakar api sedang 5–7 menit, balik dan oles ulang.

Order Sotong segar di Syauqi Fresh Seafood Muara Angke, minta dibersihkan biar langsung bakar.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/3uXiq0Cjn4c.webp`,
    is_featured: false,
    seo_title: "Resep Sotong Bakar Kecap Manis | Syauqi Fresh",
    seo_description:
      "Resep sotong bakar kecap manis gurih. Pakai sotong segar dari Syauqi Fresh Seafood Jakarta.",
    daysAgo: 7,
  },
  {
    slug: "resep-ikan-tenggiri-asam-pedas",
    title: "Resep Ikan Tenggiri Asam Pedas Segar",
    excerpt:
      "Tenggiri dimasak kuah asam pedas — segar, pedas, dan cocok untuk makan siang keluarga.",
    body: `Tenggiri asam pedas memanfaatkan daging padat tenggiri yang tidak mudah hancur dalam kuah.

Bahan
• 500 g tenggiri potong steak
• 5 cabai merah, 3 rawit, 4 bawang merah
• Tomat, lengkuas, serai, daun jeruk
• Asam jawa / belimbing wuluh, garam, gula

Cara
1. Tumis bumbu iris sampai harum.
2. Masukkan air, asam, dan rempah. Didihkan.
3. Masukkan tenggiri, masak sampai matang dan kuah meresap.

Order Tenggiri segar (bisa dipotong steak) di Syauqi Fresh Seafood.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/QCimQYC8tUA.webp`,
    is_featured: false,
    seo_title: "Resep Ikan Tenggiri Asam Pedas | Syauqi Fresh",
    seo_description:
      "Resep ikan tenggiri asam pedas segar. Beli tenggiri steak di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 7,
  },
  {
    slug: "resep-selar-kuning-balado",
    title: "Resep Selar Kuning Balado Pedas Nagih",
    excerpt:
      "Selar kuning digoreng lalu dilumuri balado — lauk hemat yang rasanya nendang.",
    body: `Selar kuning balado cocok untuk yang ingin lauk hemat tanpa mengorbankan rasa.

Bahan
• 500 g selar kuning
• 10 cabai merah, 5 rawit, 6 bawang merah
• Tomat, garam, gula, minyak goreng

Cara
1. Goreng selar sampai garing, sisihkan.
2. Haluskan / ulek cabai dan bawang, tumis dengan tomat.
3. Masukkan ikan, aduk rata dengan balado.

Order Selar Kuning promo di Syauqi Fresh Seafood — sering lebih hemat per kg.`,
    category: "resep",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/wtkyoW1jOpY.webp`,
    is_featured: false,
    seo_title: "Resep Selar Kuning Balado Pedas | Syauqi Fresh",
    seo_description:
      "Resep selar kuning balado pedas nagih. Beli selar kuning segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 7,
  },
  {
    slug: "bedanya-seafood-fresh-dan-frozen",
    title: "Bedanya Seafood Fresh dan Frozen — Mana yang Lebih Baik?",
    excerpt:
      "Fresh cocok masak hari itu; frozen praktis untuk stok. Pahami bedanya sebelum beli seafood online.",
    body: `Banyak pembeli ragu: harus selalu fresh, atau frozen juga oke? Jawabannya tergantung kebutuhan.

Seafood fresh
• Rasa dan tekstur paling optimal jika dimasak 1–2 hari
• Cocok untuk bakar, steam, dan sajian premium
• Perlu penyimpanan dingin segera setelah sampai

Seafood frozen
• Praktis untuk stok kulkas / freezer
• Kualitas tetap bagus jika dibekukan cepat setelah sortir
• Cocok resto, katering, dan stok mingguan (contoh: tongkol, rajungan, cumi jumbo)

Di Syauqi Fresh Seafood, keduanya tersedia. Pilih fresh untuk menu hari ini, frozen untuk stok aman. Order sesuai kebutuhan via website atau WhatsApp.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Q2E56S1ydnU.webp`,
    is_featured: true,
    seo_title: "Seafood Fresh vs Frozen: Mana Lebih Baik? | Syauqi",
    seo_description:
      "Perbedaan seafood fresh dan frozen untuk rumah & resto. Panduan beli di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 8,
  },
  {
    slug: "cara-membersihkan-cumi-segar",
    title: "Cara Membersihkan Cumi Segar yang Benar",
    excerpt:
      "Langkah membersihkan cumi: buang kepala & tinta, cabut tulang transparan, dan bilas sampai bersih.",
    body: `Cumi yang dibersihkan benar tidak amis dan lebih enak digoreng maupun ditumis.

Langkah cepat
1. Pisahkan kepala dari badan; sisihkan tentakel jika mau dipakai.
2. Buang isi dalam dan kantung tinta (kecuali untuk masakan hitam).
3. Cabut tulang transparan di dalam badan.
4. Kupas kulit tipis luar bila perlu.
5. Bilas air dingin, tiriskan.

Tidak mau ribet? Order Cumi Segar di Syauqi Fresh Seafood dan minta dibersihkan atau dipotong ring sebelum dikirim.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/59ecG-H1FLI.webp`,
    is_featured: false,
    seo_title: "Cara Membersihkan Cumi Segar | Syauqi Fresh",
    seo_description:
      "Panduan membersihkan cumi segar anti amis. Bisa order cumi sudah dibersihkan di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 8,
  },
  {
    slug: "kirim-seafood-segar-jabodetabek",
    title: "Kirim Seafood Segar Jabodetabek dari Muara Angke",
    excerpt:
      "Order online, dikemas styrofoam + es, diantar ke Jakarta, Bekasi, Depok, Tangerang, dan Bogor.",
    body: `Syauqi Fresh Seafood melayani pengiriman seafood segar ke seluruh Jabodetabek dari lapak TPI Muara Angke.

Yang Anda dapat
• Packing styrofoam + es curah
• Sortir harian sesuai order
• Opsi pickup atau delivery
• Konfirmasi via WhatsApp setelah order

Tips agar lebih hemat: gabungkan beberapa item dalam satu pengiriman, atau pilih paket hemat di katalog. Cek ongkir dan area di halaman checkout website kami.

Butuh supply rutin resto? Tanya jadwal kirim tetap ke admin.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/bfbmc7rfsV8.webp`,
    is_featured: true,
    seo_title: "Kirim Seafood Segar Jabodetabek | Syauqi Fresh",
    seo_description:
      "Jasa kirim seafood segar Jakarta, Bekasi, Depok, Tangerang, Bogor. Packing es dari TPI Muara Angke — Syauqi Fresh.",
    daysAgo: 8,
  },
  {
    slug: "paket-seafood-untuk-acara-jakarta",
    title: "Paket Seafood untuk Acara & Gathering Jakarta",
    excerpt:
      "Siapkan BBQ atau arisan dengan paket bakar keluarga dan supply sesuai jumlah tamu.",
    body: `Acara keluarga, arisan, atau gathering kantor butuh seafood yang cukup dan datang tepat waktu. Syauqi Fresh Seafood punya paket siap pilih plus order custom.

Pilihan praktis
• Paket Bakar Keluarga (kakap + udang + cumi)
• Paket Saus Padang
• Custom kg sesuai jumlah orang

Saran: order H-1, tulis catatan proses (siangi, kupas, belah), dan konfirmasi jam kirim. Untuk acara besar, hubungi WhatsApp agar kami reservasi stok lobster, kepiting, atau udang jumbo.

Lihat halaman Paket di website Syauqi Fresh Seafood.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Q2E56S1ydnU.webp`,
    is_featured: false,
    seo_title: "Paket Seafood Acara Jakarta | Syauqi Fresh",
    seo_description:
      "Paket seafood untuk acara & BBQ Jakarta. Order H-1, kirim Jabodetabek dari Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 9,
  },
  {
    slug: "cara-memilih-ikan-segar-di-pasar",
    title: "Cara Memilih Ikan Segar di Pasar atau Online",
    excerpt:
      "Cek mata, insang, bau, dan tekstur daging — panduan singkat biar tidak salah beli ikan.",
    body: `Baik di pasar tradisional maupun order online, ciri ikan segar kurang lebih sama.

Cek cepat
• Mata jernih, tidak keruh atau cekung kering
• Insang merah segar, bukan coklat keabu-abuan
• Bau laut / netral, bukan amis menyengat
• Daging kenyal jika ditekan, sisik mengkilap
• Perut tidak kembung busuk

Order online? Pilih toko yang transparan soal asal barang dan packing es. Di Syauqi Fresh Seafood, ikan disortir harian dari Muara Angke dan dikirim dingin agar setara belanja langsung di lapak.`,
    category: "tips",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/mVoSei9mnY4.webp`,
    is_featured: false,
    seo_title: "Cara Memilih Ikan Segar di Pasar & Online | Syauqi",
    seo_description:
      "Tips memilih ikan segar: mata, insang, bau, tekstur. Beli aman di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 9,
  },
  {
    slug: "harga-udang-vaname-hari-ini-jakarta",
    title: "Harga Udang Vaname Hari Ini di Jakarta",
    excerpt:
      "Harga udang vaname mengikuti pasokan harian. Cek harga terbaru dan order langsung dari Muara Angke.",
    body: `Harga udang vaname di Jakarta bisa berubah karena pasokan tambak dan permintaan pasar. Di Syauqi Fresh Seafood, harga per kg ditampilkan di halaman produk dan bisa lebih hemat di tier grosir 5 kg / 10 kg.

Yang memengaruhi harga
• Ukuran (ekor per kg)
• Musim dan cuaca
• Volume order (eceran vs grosir)

Untuk harga hari ini yang paling akurat, buka produk Udang Vaname di website atau tanya WhatsApp admin. Kami kirim segar dengan es ke seluruh Jabodetabek dari TPI Muara Angke.

Butuh ukuran lebih besar? Lihat Udang Windu dan Udang Tiger Jumbo.`,
    category: "berita",
    author_name: "Syauqi Fresh Seafood",
    cover_image_url: `${MEDIA}/photos/Deb-1d5zsVw.webp`,
    is_featured: true,
    seo_title: "Harga Udang Vaname Hari Ini Jakarta | Syauqi Fresh",
    seo_description:
      "Cek harga udang vaname hari ini di Jakarta. Grosir & eceran dari TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 9,
  },
];

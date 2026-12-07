import type { Badge, ProductType, StockStatus } from "@sfs/shared";

export interface SeedCategory {
  slug: string;
  name: string;
  icon: string;
  description: string;
  image: string;
}

export const categories: SeedCategory[] = [
  { slug: "ikan", name: "Ikan Laut", icon: "fish", description: "Kakap, kerapu, bawal, selar, tongkol & lainnya", image: "photos/DebqliVoFCc" },
  { slug: "udang", name: "Udang & Lobster", icon: "shrimp", description: "Vaname, windu, tiger jumbo, lobster", image: "photos/Deb-1d5zsVw" },
  { slug: "kepiting", name: "Kepiting", icon: "crab", description: "Kepiting bakau & rajungan", image: "photos/5ZjIUDYl51g" },
  { slug: "cumi", name: "Cumi & Sotong", icon: "squid", description: "Cumi segar, sotong, cumi jumbo", image: "photos/59ecG-H1FLI" },
  { slug: "kerang", name: "Kerang", icon: "shell", description: "Kerang hijau & kerang dara", image: "photos/DeT5cP5zCoV" },
];

type Processing = { label: string; extra: number }[];

const PROC_IKAN: Processing = [
  { label: "Utuh", extra: 0 },
  { label: "Dibersihkan (siangi)", extra: 3000 },
  { label: "Potong steak", extra: 5000 },
  { label: "Fillet", extra: 20000 },
];
const PROC_IKAN_KECIL: Processing = [
  { label: "Utuh", extra: 0 },
  { label: "Dibersihkan (siangi)", extra: 5000 },
];
const PROC_UDANG: Processing = [
  { label: "Utuh", extra: 0 },
  { label: "Buang kepala", extra: 8000 },
  { label: "Kupas (sisakan ekor)", extra: 15000 },
];
const PROC_CUMI: Processing = [
  { label: "Utuh", extra: 0 },
  { label: "Dibersihkan", extra: 5000 },
  { label: "Potong ring", extra: 8000 },
];
const PROC_KEPITING: Processing = [
  { label: "Utuh (hidup)", extra: 0 },
  { label: "Dibersihkan & dipotong", extra: 5000 },
];
const PROC_KERANG: Processing = [
  { label: "Utuh", extra: 0 },
  { label: "Dicuci bersih", extra: 3000 },
];

const TIPS_IKAN =
  "Bakar: lumuri jeruk nipis & garam 10 menit, olesi bumbu kecap, bakar di bara sedang ±15 menit per sisi.\nGoreng: keringkan dengan tisu dapur, balur tepung tipis, goreng di minyak panas sampai kecokelatan.\nSimpan di freezer maksimal 1 bulan; cairkan pelan di kulkas.";
const TIPS_UDANG =
  "Saus padang: tumis bawang, cabai, saus tomat & sambal, masukkan udang, masak 3–4 menit sampai berubah warna (jangan terlalu lama agar tetap juicy).\nSimpan di freezer dalam wadah berisi sedikit air agar tidak kering.";
const TIPS_CUMI =
  "Cumi goreng tepung: potong ring, rendam susu/air jeruk 10 menit, balur tepung bumbu, goreng cepat 1–2 menit.\nKunci cumi empuk: masak sangat cepat atau sangat lama (rebus ±40 menit).";
const TIPS_KEPITING =
  "Simpan kepiting hidup di kulkas bawah (bukan freezer) dengan kain lembap, maksimal 1–2 hari.\nKukus 15–20 menit, atau masak saus padang/lada hitam setelah dikukus 10 menit.";
const TIPS_KERANG =
  "Rendam kerang di air garam 30 menit agar pasir keluar. Rebus dengan serai, jahe & daun jeruk ±5 menit sampai cangkang terbuka. Buang yang tidak terbuka.";

export interface SeedProduct {
  slug: string;
  name: string;
  category: string;
  type: ProductType;
  size?: string;
  short: string;
  description: string;
  tips: string;
  price: number | null;
  showPrice?: boolean;
  compare?: number;
  tiers?: [number, number][];
  processing: Processing;
  weights?: number[];
  minOrder?: number;
  stock?: StockStatus;
  badges?: Badge[];
  featured?: boolean;
  sold: number;
  images: string[];
}

export const products: SeedProduct[] = [
  // ----- Udang & Lobster -----
  {
    slug: "udang-vaname",
    name: "Udang Vaname",
    category: "udang",
    type: "fresh",
    size: "size 40–50",
    short: "Udang vaname segar, daging manis & kenyal. Favorit untuk saus padang dan goreng tepung.",
    description:
      "Udang vaname segar hasil tambak & lelang TPI Muara Angke pagi ini. Ukuran 40–50 ekor per kg, kulit bening, kepala menempel kuat — tanda masih sangat segar. Disortir satu per satu dan dikemas dengan es curah agar tetap dingin sampai di dapur Anda.",
    tips: TIPS_UDANG,
    price: 95000,
    compare: 105000,
    tiers: [
      [5, 90000],
      [10, 85000],
    ],
    processing: PROC_UDANG,
    badges: ["best_seller", "today_catch"],
    featured: true,
    sold: 412,
    images: ["photos/Deb-1d5zsVw", "photos/DeZAHEfzoCw", "photos/8d1qm1db_Hc", "photos/9rcDG5BTn34"],
  },
  {
    slug: "udang-windu",
    name: "Udang Windu",
    category: "udang",
    type: "fresh",
    size: "size 20–25",
    short: "Udang windu besar bergaris, tekstur padat. Cocok bakar & asam manis.",
    description:
      "Udang windu (tiger prawn) ukuran 20–25 ekor per kg dengan garis khas dan daging tebal. Pilihan utama restoran seafood untuk menu bakar madu, asam manis, atau tempura.",
    tips: TIPS_UDANG,
    price: 165000,
    tiers: [
      [5, 158000],
      [10, 150000],
    ],
    processing: PROC_UDANG,
    badges: ["today_catch"],
    featured: true,
    sold: 186,
    images: ["photos/DeRScYiz7PX", "photos/Aeh7W9b03XE", "photos/JDEzAaPQY8Q"],
  },
  {
    slug: "udang-tiger-jumbo",
    name: "Udang Tiger Jumbo",
    category: "udang",
    type: "fresh",
    size: "size 8–10",
    short: "Udang tiger ukuran jumbo, 8–10 ekor per kg. Harga mengikuti lelang harian.",
    description:
      "Udang tiger jumbo untuk menu spesial: grill, butter garlic, atau mukbang ala Syauqi. Ketersediaan terbatas dan harga mengikuti hasil lelang TPI setiap pagi — silakan tanya harga via WhatsApp.",
    tips: TIPS_UDANG,
    price: 260000,
    showPrice: false,
    processing: PROC_UDANG,
    stock: "limited",
    badges: ["limited"],
    sold: 74,
    images: ["photos/DeOrd3tzG4f", "photos/ppAWFgQ3qtk"],
  },
  {
    slug: "lobster-bambu",
    name: "Lobster Bambu",
    category: "udang",
    type: "fresh",
    size: "300–500 gr/ekor",
    short: "Lobster bambu hidup, warna hijau-biru bermotif. Untuk acara spesial.",
    description:
      "Lobster bambu hidup langsung dari nelayan, berat 300–500 gram per ekor. Dikirim dalam kondisi hidup dengan kemasan khusus. Stok sangat terbatas — tanya ketersediaan via WhatsApp.",
    tips: "Kukus 12–15 menit atau belah dua lalu panggang dengan mentega bawang putih ±8 menit.",
    price: null,
    showPrice: false,
    processing: [
      { label: "Hidup", extra: 0 },
      { label: "Belah dua (siap panggang)", extra: 15000 },
    ],
    weights: [0.5, 1, 2],
    stock: "limited",
    badges: ["limited"],
    sold: 39,
    images: ["photos/SrzCO9_mkNw", "photos/8VdCjR0Z9cQ", "photos/YogTi2DnNPk", "photos/6NdNImMN1wk"],
  },
  // ----- Kepiting -----
  {
    slug: "kepiting-bakau",
    name: "Kepiting Bakau",
    category: "kepiting",
    type: "fresh",
    size: "3–4 ekor/kg",
    short: "Kepiting bakau hidup, diikat rapi. Daging penuh untuk saus padang.",
    description:
      "Kepiting bakau (mud crab) hidup ukuran 3–4 ekor per kg, dipilih yang berat & padat. Dikirim hidup dalam kondisi terikat agar aman. Jantan/betina bertelur bisa diminta di catatan.",
    tips: TIPS_KEPITING,
    price: 185000,
    tiers: [[5, 175000]],
    processing: PROC_KEPITING,
    badges: ["best_seller"],
    featured: true,
    sold: 254,
    images: ["photos/5ZjIUDYl51g", "photos/M5iMDHSVjlg"],
  },
  {
    slug: "rajungan",
    name: "Rajungan",
    category: "kepiting",
    type: "frozen",
    size: "6–8 ekor/kg",
    short: "Rajungan (blue swimming crab), manis & gurih. Cocok untuk sup dan kari.",
    description:
      "Rajungan segar yang langsung dibekukan setelah sortir untuk menjaga rasa manisnya. Ideal untuk kepiting saus, sup jagung kepiting, atau kari.",
    tips: TIPS_KEPITING,
    price: 120000,
    processing: PROC_KEPITING,
    sold: 98,
    images: ["photos/9Lu0Q5yu1_U"],
  },
  // ----- Cumi & Sotong -----
  {
    slug: "cumi-segar",
    name: "Cumi Segar",
    category: "cumi",
    type: "fresh",
    size: "10–15 ekor/kg",
    short: "Cumi segar bening, tinta masih utuh. Enak digoreng tepung atau ditumis hitam.",
    description:
      "Cumi segar ukuran sedang, badan bening dan mata jernih. Bisa dibersihkan atau dipotong ring sesuai permintaan sebelum dikirim.",
    tips: TIPS_CUMI,
    price: 85000,
    tiers: [
      [5, 80000],
      [10, 76000],
    ],
    processing: PROC_CUMI,
    badges: ["best_seller"],
    featured: true,
    sold: 301,
    images: ["photos/59ecG-H1FLI", "photos/_byqofMNO_I"],
  },
  {
    slug: "sotong",
    name: "Sotong",
    category: "cumi",
    type: "fresh",
    size: "5–8 ekor/kg",
    short: "Sotong berdaging tebal, cocok untuk bakar dan sambal matah.",
    description: "Sotong segar dengan daging tebal dan manis. Sangat cocok untuk dibakar dengan bumbu kecap atau dimasak saus tiram.",
    tips: TIPS_CUMI,
    price: 90000,
    processing: PROC_CUMI,
    badges: ["today_catch"],
    sold: 122,
    images: ["photos/g25oikHMzmQ", "photos/3uXiq0Cjn4c"],
  },
  {
    slug: "cumi-jumbo",
    name: "Cumi Jumbo",
    category: "cumi",
    type: "frozen",
    size: "2–4 ekor/kg",
    short: "Cumi ukuran jumbo beku, untuk resto & katering. Harga grosir via WA.",
    description: "Cumi jumbo beku dengan kemasan rapi, cocok untuk stok restoran dan katering. Harga khusus untuk pembelian partai.",
    tips: TIPS_CUMI,
    price: null,
    showPrice: false,
    processing: PROC_CUMI,
    minOrder: 1,
    sold: 57,
    images: ["photos/_jgK6jlxa2A"],
  },
  // ----- Kerang -----
  {
    slug: "kerang-hijau",
    name: "Kerang Hijau",
    category: "kerang",
    type: "fresh",
    short: "Kerang hijau segar, cangkang mengkilap. Rebus, saus padang, atau bakar.",
    description: "Kerang hijau segar dari perairan utara Jakarta, dicuci dan disortir. Promo spesial untuk pembelian di atas 10 kg.",
    tips: TIPS_KERANG,
    price: 35000,
    compare: 42000,
    tiers: [[10, 30000]],
    processing: PROC_KERANG,
    weights: [1, 2, 5, 10],
    minOrder: 1,
    badges: ["promo"],
    featured: true,
    sold: 233,
    images: ["photos/DeT5cP5zCoV", "photos/6QiCsHdzwpc"],
  },
  {
    slug: "kerang-dara",
    name: "Kerang Dara",
    category: "kerang",
    type: "fresh",
    short: "Kerang dara (blood cockle), favorit untuk kerang rebus sambal.",
    description: "Kerang dara segar, dicuci bersih. Paling nikmat direbus sebentar dan dicocol sambal kacang atau saus padang.",
    tips: TIPS_KERANG,
    price: 45000,
    processing: PROC_KERANG,
    weights: [1, 2, 5],
    minOrder: 1,
    sold: 88,
    images: ["photos/JDsxFu9pTIs"],
  },
  // ----- Ikan -----
  {
    slug: "kakap-merah",
    name: "Kakap Merah",
    category: "ikan",
    type: "fresh",
    size: "500–800 gr/ekor",
    short: "Kakap merah segar, mata jernih & insang merah. Juara untuk ikan bakar.",
    description:
      "Kakap merah segar hasil lelang TPI Muara Angke. Daging putih tebal, cocok dibakar utuh, dibuat sup kepala ikan, atau fillet untuk fish & chips. Bisa disiangi, dipotong steak, atau di-fillet gratis tulang.",
    tips: TIPS_IKAN,
    price: 120000,
    tiers: [
      [5, 115000],
      [10, 110000],
    ],
    processing: PROC_IKAN,
    badges: ["best_seller", "today_catch"],
    featured: true,
    sold: 367,
    images: ["photos/DebqliVoFCc", "photos/mVoSei9mnY4", "photos/-jL_5or58zY"],
  },
  {
    slug: "bawal-putih",
    name: "Bawal Putih",
    category: "ikan",
    type: "fresh",
    size: "4–6 ekor/kg",
    short: "Bawal putih (silver pomfret), daging lembut, minim duri halus.",
    description: "Bawal putih segar berkualitas ekspor. Teksturnya lembut dan rasanya manis, cocok untuk digoreng kering atau tim jahe.",
    tips: TIPS_IKAN,
    price: 140000,
    tiers: [[5, 135000]],
    processing: PROC_IKAN,
    badges: ["today_catch"],
    sold: 143,
    images: ["photos/kNR9mZYGbSk", "photos/C8PPrsOMqdE", "photos/DeHEQnDT3NW"],
  },
  {
    slug: "kerapu",
    name: "Kerapu",
    category: "ikan",
    type: "fresh",
    size: "600 gr–1 kg/ekor",
    short: "Kerapu segar untuk tim, sup, dan steamboat. Harga mengikuti lelang.",
    description: "Kerapu segar pilihan restoran Chinese food. Daging kenyal dan kulit bergelatin. Harga berubah harian sesuai lelang, silakan tanya via WhatsApp.",
    tips: TIPS_IKAN,
    price: null,
    showPrice: false,
    processing: PROC_IKAN,
    stock: "limited",
    sold: 61,
    images: ["photos/DeJovEQzbcN", "photos/lZfMviQQ7m0"],
  },
  {
    slug: "selar-kuning",
    name: "Selar Kuning",
    category: "ikan",
    type: "fresh",
    size: "10–12 ekor/kg",
    short: "Selar kuning segar, harga ramah. Mantap digoreng garing atau dibalado.",
    description: "Selar kuning (ikan ekor kuning) segar langsung dari kapal. Ikan harian favorit keluarga — digoreng garing, dibalado, atau dipepes.",
    tips: TIPS_IKAN,
    price: 42000,
    compare: 48000,
    tiers: [[10, 38000]],
    processing: PROC_IKAN_KECIL,
    badges: ["promo", "today_catch"],
    featured: true,
    sold: 289,
    images: ["photos/DeeG1W1TzcN", "photos/DePGJ4wTFg4", "photos/wtkyoW1jOpY", "photos/TBFsNc2ExCI"],
  },
  {
    slug: "kembung",
    name: "Ikan Kembung",
    category: "ikan",
    type: "fresh",
    size: "8–10 ekor/kg",
    short: "Kembung segar kaya omega-3. Goreng, bakar, atau asam pedas.",
    description: "Ikan kembung segar dengan mata bening dan perut padat. Sumber omega-3 yang terjangkau untuk menu harian keluarga.",
    tips: TIPS_IKAN,
    price: 45000,
    tiers: [[10, 41000]],
    processing: PROC_IKAN_KECIL,
    badges: ["best_seller"],
    sold: 276,
    images: ["photos/zHT1LEb8js0", "photos/xjxihtExV9Q", "photos/NwxYr0eHRSg"],
  },
  {
    slug: "tongkol",
    name: "Ikan Tongkol",
    category: "ikan",
    type: "frozen",
    size: "1–2 ekor/kg",
    short: "Tongkol beku untuk balado, suwir, dan isian. Stok selalu ada.",
    description: "Tongkol segar yang dibekukan cepat setelah sortir. Cocok untuk tongkol balado, suwir pedas, atau stok katering.",
    tips: TIPS_IKAN,
    price: 38000,
    processing: PROC_IKAN,
    sold: 158,
    images: ["photos/Q1pTm_ZDej4", "photos/IYSfOy-9Xhc"],
  },
  {
    slug: "tenggiri",
    name: "Ikan Tenggiri",
    category: "ikan",
    type: "fresh",
    size: "2–4 kg/ekor",
    short: "Tenggiri segar, bahan terbaik untuk pempek, otak-otak & steak.",
    description: "Tenggiri segar ukuran besar. Bisa dipotong steak atau di-fillet untuk bahan pempek dan siomay.",
    tips: TIPS_IKAN,
    price: 110000,
    tiers: [[5, 104000]],
    processing: PROC_IKAN,
    sold: 132,
    images: ["photos/CcIGktJyVIY", "photos/P9xC_4kcH3A", "photos/QCimQYC8tUA"],
  },
  {
    slug: "layur",
    name: "Ikan Layur",
    category: "ikan",
    type: "fresh",
    short: "Layur segar berkilau perak. Digoreng kering atau dimasak kuah kuning.",
    description: "Ikan layur segar dengan kulit perak mengkilap. Sedang habis — stok kembali setelah lelang berikutnya.",
    tips: TIPS_IKAN,
    price: 55000,
    processing: PROC_IKAN_KECIL,
    stock: "out",
    sold: 84,
    images: ["photos/ybXEt7lOn4U", "photos/1f2K7YWHhzI"],
  },
  {
    slug: "kuwe",
    name: "Ikan Kuwe",
    category: "ikan",
    type: "fresh",
    size: "500 gr–1 kg/ekor",
    short: "Kuwe (trevally) segar, daging tebal. Cocok bakar & asam manis.",
    description: "Ikan kuwe segar dengan daging tebal dan gurih. Pilihan bagus untuk ikan bakar rica atau asam manis.",
    tips: TIPS_IKAN,
    price: 75000,
    processing: PROC_IKAN,
    sold: 67,
    images: ["photos/A9c6zlsizaw", "photos/GretuBb-_Y8"],
  },
  {
    slug: "kurisi",
    name: "Ikan Kurisi",
    category: "ikan",
    type: "fresh",
    size: "6–8 ekor/kg",
    short: "Kurisi merah muda, daging manis. Goreng garing atau bumbu kuning.",
    description: "Ikan kurisi segar berwarna merah muda cantik, rasanya manis dan cocok untuk digoreng garing atau dimasak bumbu kuning.",
    tips: TIPS_IKAN,
    price: 48000,
    processing: PROC_IKAN_KECIL,
    sold: 92,
    images: ["photos/bb00dB6zhM0", "photos/PWIysy9Mg9Y"],
  },
];

export const bundles = [
  {
    slug: "paket-bakar-keluarga",
    name: "Paket Bakar Keluarga",
    description: "Kakap merah 1 kg + udang vaname 1 kg + cumi segar 1 kg. Cukup untuk 5–6 orang, siap bakar akhir pekan.",
    price: 279000,
    compare: 300000,
    image: "photos/Q2E56S1ydnU",
    items: [
      ["kakap-merah", 1],
      ["udang-vaname", 1],
      ["cumi-segar", 1],
    ] as [string, number][],
  },
  {
    slug: "paket-saus-padang",
    name: "Paket Saus Padang",
    description: "Kepiting bakau 1 kg + udang vaname 1 kg + kerang hijau 1 kg. Menu seafood saus padang ala resto di rumah.",
    price: 289000,
    compare: 315000,
    image: "photos/bfbmc7rfsV8",
    items: [
      ["kepiting-bakau", 1],
      ["udang-vaname", 1],
      ["kerang-hijau", 1],
    ] as [string, number][],
  },
  {
    slug: "paket-stok-kulkas",
    name: "Paket Stok Kulkas",
    description: "Selar kuning 2 kg + kembung 2 kg + cumi 1 kg + udang vaname 1 kg. Sudah dibersihkan & dikemas per porsi.",
    price: 319000,
    compare: 354000,
    image: "photos/DeJovEQzbcN",
    items: [
      ["selar-kuning", 2],
      ["kembung", 2],
      ["cumi-segar", 1],
      ["udang-vaname", 1],
    ] as [string, number][],
  },
];

export const banners = [
  {
    title: "Promo Kerang Hijau Rp 35rb/kg",
    subtitle: "Hemat 17% — beli 10 kg cuma Rp 30rb/kg. Berlaku sampai stok promo habis.",
    image: "photos/DeT5cP5zCoV",
    link: "/produk/kerang-hijau",
    cta: "Ambil Promo",
    endsInHours: 62,
    countdown: true,
  },
  {
    title: "Paket Bakar Keluarga — hemat Rp 21rb",
    subtitle: "Kakap + udang + cumi, siap bakar akhir pekan untuk 5–6 orang.",
    image: "photos/Q2E56S1ydnU",
    link: "/paket",
    cta: "Lihat Paket",
    endsInHours: null,
    countdown: false,
  },
  {
    title: "Supply Resto, Hotel & Katering",
    subtitle: "Harga khusus untuk order rutin. Bisa invoice & jadwal kirim tetap.",
    image: "photos/DeRScYiz7PX",
    link: "/resto-ekspor",
    cta: "Minta Penawaran",
    endsInHours: null,
    countdown: false,
  },
];

export const testimonials = [
  { name: "Ibu Rina", city: "Kelapa Gading", rating: 5, content: "Udang vanamenya seger banget, kepalanya masih nempel kuat. Dikirim pakai es batu jadi sampai rumah masih dingin. Langganan!" },
  { name: "Pak Hendra", city: "Pluit", rating: 5, content: "Kakap merahnya mantap buat bakar-bakar keluarga. Minta dibersihkan juga dikerjain rapi. Admin fast respon." },
  { name: "Chef Dimas — Resto Bahari", city: "Jakarta Selatan", rating: 5, content: "Sudah 8 bulan supply udang & cumi untuk resto kami. Kualitas konsisten dan selalu tepat waktu jam 7 pagi." },
  { name: "Mbak Sari", city: "Bekasi", rating: 5, content: "Awalnya ragu beli seafood online, ternyata beratnya pas sesuai timbangan di video. Kepiting masih hidup semua!" },
  { name: "Koh Aming", city: "Pantai Indah Kapuk", rating: 5, content: "Lobster bambunya hidup dan sehat, buat acara keluarga semua puas. Harganya juga lebih masuk akal dari supermarket." },
  { name: "Ibu Fitri — Katering Barokah", city: "Tangerang", rating: 4, content: "Order tongkol & kembung 30 kg tiap minggu buat katering. Harga grosirnya membantu banget, pengiriman kadang agak siang." },
  { name: "Andi Pratama", city: "Jakarta Barat", rating: 5, content: "Cumi segarnya bening, digoreng tepung empuk. Paket bakar keluarga worth it banget buat tahun baruan." },
  { name: "Bu Yanti", city: "Depok", rating: 5, content: "Kerang hijau promo 35rb, bersih dan gemuk-gemuk. Anak-anak suka banget dimasak saus padang." },
  { name: "Rizky", city: "Sunter", rating: 5, content: "Suka nonton mukbang Syauqi di YouTube, akhirnya order langsung. Udang tigernya beneran jumbo!" },
];

export const faqs = [
  { q: "Apakah seafood dijamin segar?", a: "Ya. Semua produk kami ambil dari lelang TPI Muara Angke setiap pagi, disortir, lalu dikemas dengan es curah di dalam styrofoam. Jika produk tidak segar saat diterima, kami ganti baru atau uang kembali." },
  { q: "Bagaimana cara memesan?", a: "Pesan kapan saja, 24 jam. Pilih produk, tentukan berat & olahan, lalu klik \"Pesan via WhatsApp\". Pesanan otomatis tersusun rapi di WhatsApp penjual kami untuk dikonfirmasi beserta ongkirnya." },
  { q: "Kenapa ada produk yang tertulis \"Tanya Harga\"?", a: "Beberapa produk premium (lobster, kerapu, udang jumbo) harganya mengikuti hasil lelang harian. Anda tetap bisa memasukkannya ke keranjang, penjual akan mengonfirmasi harga terbaru di WhatsApp." },
  { q: "Berapa minimal order?", a: "Minimal 0,5 kg per produk (beberapa produk minimal 1 kg). Tidak ada minimal total belanja untuk pengiriman Jakarta." },
  { q: "Apakah bisa dibersihkan atau di-fillet?", a: "Bisa. Pilih olahan saat memesan: dibersihkan, fillet, potong steak, kupas udang, potong ring cumi, dll. Beberapa olahan dikenakan biaya tambahan yang tertera." },
  { q: "Kapan pesanan dikirim?", a: "Anda bisa pesan kapan saja, 24 jam. Untuk area Jakarta, pesanan yang masuk sebelum jam 12.00 WIB biasanya dikirim hari yang sama; di luar itu diproses pengiriman berikutnya. Bodetabek H+0 atau H+1 tergantung jadwal kurir." },
  { q: "Pembayaran bisa lewat apa?", a: "Transfer bank, QRIS, atau COD (khusus area tertentu). Detail pembayaran dikirim penjual setelah pesanan dikonfirmasi di WhatsApp." },
  { q: "Apakah melayani supply restoran & ekspor?", a: "Ya, kami melayani supply rutin untuk restoran, hotel, katering, hingga kebutuhan ekspor dengan harga khusus. Isi form di halaman Resto & Ekspor untuk minta penawaran." },
];

export const shippingAreas = [
  { name: "Jakarta Utara", fee: 15000, minFree: 200000, eta: "Hari yang sama (order < 12.00)" },
  { name: "Jakarta Pusat", fee: 20000, minFree: null, eta: "Hari yang sama (order < 12.00)" },
  { name: "Jakarta Barat", fee: 20000, minFree: null, eta: "Hari yang sama (order < 12.00)" },
  { name: "Jakarta Selatan", fee: 25000, minFree: null, eta: "Hari yang sama (order < 11.00)" },
  { name: "Jakarta Timur", fee: 25000, minFree: null, eta: "Hari yang sama (order < 11.00)" },
  { name: "Bodetabek", fee: 35000, minFree: 500000, eta: "H+0 / H+1" },
];

export const videos = [
  { platform: "youtube", id: "nms4eGDHHEA", title: "Mukbang Udang Tiger Jumbo + Sambal Lalapan", thumb: "wide/nms4eGDHHEA" },
  { platform: "youtube", id: "CJTu047XSiQ", title: "Cumi Pedas Nampol — Mukbang Seafood", thumb: "wide/CJTu047XSiQ" },
  { platform: "youtube", id: "-__DIg0ciGU", title: "Udang Besar Pedas di Tengah Sawah", thumb: "wide/-__DIg0ciGU" },
  { platform: "youtube", id: "d9RtlXf_J14", title: "Mukbang Seafood 2 Kg Pedas Poll", thumb: "wide/d9RtlXf_J14" },
  { platform: "youtube", id: "SrzCO9_mkNw", title: "Lobster Bambu Hidup di Lapak TPI", thumb: "photos/SrzCO9_mkNw" },
  { platform: "youtube", id: "5ZjIUDYl51g", title: "Kepiting Bakau Segar Siap Kirim", thumb: "photos/5ZjIUDYl51g" },
];

/** 50 artikel SEO — sinkron dengan articles-seo-data.mjs untuk upsert production. */
export const articles = [
  {
    slug: "cara-menyimpan-seafood-agar-tetap-segar",
    title: "Cara Menyimpan Seafood Agar Tetap Segar di Rumah",
    excerpt: "Panduan praktis menyimpan ikan, udang, dan kerang di kulkas atau freezer supaya tetap segar sampai dimasak.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DebqliVoFCc",
    featured: true,
    seoTitle: "Cara Menyimpan Seafood Segar di Rumah | Syauqi Fresh",
    seoDescription: "Tips menyimpan ikan, udang, kepiting, dan kerang di kulkas atau freezer agar tetap segar. Panduan dari supplier Muara Angke.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Deb-1d5zsVw",
    featured: true,
    seoTitle: "Resep Udang Saus Padang Praktis 20 Menit | Syauqi Fresh",
    seoDescription: "Resep udang saus padang praktis pakai udang vaname segar dari TPI Muara Angke. Cocok untuk keluarga di Jakarta.",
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
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/5ZjIUDYl51g",
    featured: true,
    seoTitle: "Kenapa Harga Seafood Berubah Setiap Hari? | Muara Angke",
    seoDescription: "Penjelasan harga seafood mengikuti lelang TPI Muara Angke setiap pagi. Beli transparan di Syauqi Fresh Seafood.",
    daysAgo: 36,
  },
  {
    slug: "jual-ikan-nila-segar-jakarta",
    title: "Jual Ikan Nila Segar Jakarta — Harga Grosir & Eceran",
    excerpt: "Cari ikan nila segar di Jakarta? Syauqi Fresh Seafood sediakan nila siap masak, kirim hari yang sama ke seluruh Jabodetabek.",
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
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/mVoSei9mnY4",
    featured: true,
    seoTitle: "Jual Ikan Nila Segar Jakarta Grosir & Eceran | Syauqi Fresh",
    seoDescription: "Beli ikan nila segar di Jakarta dari Syauqi Fresh Seafood. Kirim hari ini, siap dibersihkan, cocok rumah & resto.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DebqliVoFCc",
    featured: false,
    seoTitle: "Resep Gurame Bakar Kecap Manis Gurih | Syauqi Fresh",
    seoDescription: "Resep gurame bakar kecap praktis pakai ikan gurame segar. Order gurame Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 32,
  },
  {
    slug: "bedanya-ikan-tawar-dan-ikan-laut",
    title: "Bedanya Ikan Tawar dan Ikan Laut — Mana yang Cocok untuk Anda?",
    excerpt: "Nila, gurame, patin vs kakap, tongkol, kembung: perbedaan rasa, cara masak, dan kapan sebaiknya dipilih.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Q1pTm_ZDej4",
    featured: true,
    seoTitle: "Bedanya Ikan Tawar vs Ikan Laut | Panduan Beli Seafood",
    seoDescription: "Perbandingan ikan air tawar dan ikan laut: rasa, harga, cara masak. Beli keduanya di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 30,
  },
  {
    slug: "supplier-seafood-muara-angke-untuk-resto",
    title: "Supplier Seafood Muara Angke untuk Resto, Hotel & Katering",
    excerpt: "Butuh supply udang, ikan, cumi, dan kepiting rutin? Syauqi Fresh Seafood siap kirim pagi sesuai jadwal dapur Anda.",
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
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeOrd3tzG4f",
    featured: true,
    seoTitle: "Supplier Seafood Muara Angke untuk Resto & Hotel | Syauqi",
    seoDescription: "Supplier seafood Jakarta dari TPI Muara Angke: udang, ikan, cumi, kepiting untuk resto, hotel, dan katering.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/kNR9mZYGbSk",
    featured: false,
    seoTitle: "Resep Ikan Patin Asam Manis Empuk | Syauqi Fresh",
    seoDescription: "Resep patin asam manis praktis. Beli ikan patin segar Jakarta di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 26,
  },
  {
    slug: "cara-memilih-udang-vaname-segar",
    title: "Cara Memilih Udang Vaname Segar yang Benar",
    excerpt: "Ciri udang vaname berkualitas: kepala kuat, warna cerah, bau laut segar. Hindari udang yang sudah bau amoniak.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeZAHEfzoCw",
    featured: true,
    seoTitle: "Cara Memilih Udang Vaname Segar | Tips dari Muara Angke",
    seoDescription: "Panduan memilih udang vaname segar: ciri fisik, ukuran, dan tips beli online di Jakarta dari Syauqi Fresh.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/M5iMDHSVjlg",
    featured: false,
    seoTitle: "Resep Kepiting Saus Tiram ala Resto | Syauqi Fresh",
    seoDescription: "Resep kepiting saus tiram pakai kepiting bakau segar Muara Angke. Order kepiting hidup di Syauqi Fresh Seafood.",
    daysAgo: 22,
  },
  {
    slug: "bandeng-presto-dan-bandeng-bakar",
    title: "Bandeng Presto vs Bandeng Bakar — Pilih yang Mana?",
    excerpt: "Bandeng enak dalam banyak olahan. Simak kapan sebaiknya presto dan kapan lebih enak dibakar.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/C8PPrsOMqdE",
    featured: false,
    seoTitle: "Bandeng Presto vs Bandeng Bakar | Panduan & Beli Segar",
    seoDescription: "Perbandingan bandeng presto dan bakar plus tips pilih ukuran. Beli bandeng segar Jakarta di Syauqi Fresh.",
    daysAgo: 20,
  },
  {
    slug: "tips-beli-seafood-online-jakarta",
    title: "Tips Beli Seafood Online di Jakarta agar Tidak Kecewa",
    excerpt: "Beli ikan dan udang online aman jika tahu checklist-nya: foto stok, berat timbang, kemasan es, dan garansi segar.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/ybXEt7lOn4U",
    featured: true,
    seoTitle: "Tips Beli Seafood Online Jakarta Aman & Segar | Syauqi",
    seoDescription: "Panduan beli seafood online di Jakarta: cek lapak, timbangan, kemasan es, garansi. Order di Syauqi Fresh Seafood.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/59ecG-H1FLI",
    featured: false,
    seoTitle: "Resep Cumi Goreng Tepung Crispy Anti Alot | Syauqi Fresh",
    seoDescription: "Resep cumi goreng tepung crispy yang tidak alot. Beli cumi segar Jakarta dari Syauqi Fresh Seafood.",
    daysAgo: 16,
  },
  {
    slug: "ikan-kakap-merah-steam-dan-bakar",
    title: "Ikan Kakap Merah untuk Steam dan Bakar — Tips Memilih",
    excerpt: "Kakap merah premium cocok untuk steam lemon dan bakar bumbu. Simak ukuran ideal dan ciri ikan segar.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeJovEQzbcN",
    featured: false,
    seoTitle: "Ikan Kakap Merah Steam & Bakar | Tips Pilih Segar",
    seoDescription: "Tips pilih dan masak kakap merah untuk steam lemon atau bakar. Beli kakap segar di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 14,
  },
  {
    slug: "manfaat-makan-ikan-segar-setiap-minggu",
    title: "Manfaat Makan Ikan Segar Setiap Minggu untuk Keluarga",
    excerpt: "Ikan segar kaya protein dan omega-3. Variasikan ikan tawar dan laut agar menu keluarga lebih bergizi.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/zHT1LEb8js0",
    featured: false,
    seoTitle: "Manfaat Makan Ikan Segar Setiap Minggu | Syauqi Fresh",
    seoDescription: "Manfaat ikan segar untuk keluarga plus ide menu mingguan. Belanja ikan tawar & laut di Syauqi Fresh Seafood.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/IYSfOy-9Xhc",
    featured: false,
    seoTitle: "Resep Tongkol Balado Pedas Nagih | Syauqi Fresh",
    seoDescription: "Resep tongkol balado praktis. Beli ikan tongkol segar Jakarta di Syauqi Fresh Seafood TPI Muara Angke.",
    daysAgo: 10,
  },
  {
    slug: "grosir-ikan-tawar-gurame-nila-patin",
    title: "Grosir Ikan Tawar: Gurame, Nila, Patin untuk Warung & Resto",
    excerpt: "Harga grosir ikan air tawar untuk usaha kuliner. Stok stabil, bisa request bersih, kirim terjadwal.",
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
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/A9c6zlsizaw",
    featured: true,
    seoTitle: "Grosir Ikan Tawar Gurame Nila Patin Jakarta | Syauqi",
    seoDescription: "Grosir ikan tawar Jakarta: gurame, nila, patin, gabus, bandeng untuk warung & resto. Syauqi Fresh Seafood.",
    daysAgo: 8,
  },
  {
    slug: "cara-bersihkan-kerang-hijau",
    title: "Cara Bersihkan Kerang Hijau agar Tidak Berpasir",
    excerpt: "Kerang hijau enak tapi sering berpasir jika salah dibersihkan. Ikuti langkah praktis dari lapak Muara Angke.",
    body: `Kerang hijau murah meriah dan kaya rasa laut. Agar tidak berpasir di mulut, bersihkan dengan benar sebelum dimasak.

Langkah membersihkan
1. Buang kerang yang sudah terbuka dan tidak menutup saat diketuk.
2. Gosok cangkang dengan sikat di air mengalir untuk buang lumut dan kotoran.
3. Rendam dalam air garam + sedikit tepung 20–30 menit agar kerang mengeluarkan pasir.
4. Bilas lagi sampai air jernih.
5. Rebus atau kukus singkat sampai membuka, buang yang tetap tertutup.

Ide masakan: kerang saus padang, lada hitam, atau rebus pedas. Order Kerang Hijau dan Kerang Dara di Syauqi Fresh Seafood — sering ada promo, dikemas bersih siap olah.`,
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeT5cP5zCoV",
    featured: false,
    seoTitle: "Cara Bersihkan Kerang Hijau Anti Pasir | Syauqi Fresh",
    seoDescription: "Panduan membersihkan kerang hijau agar tidak berpasir. Beli kerang segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "musim-ikan-di-muara-angke",
    title: "Musim Ikan di Muara Angke: Jenis yang Melimpah per Bulan",
    excerpt: "Hasil tangkapan nelayan berubah mengikuti musim. Kenali kapan udang, tongkol, dan ikan tertentu sedang banyak.",
    body: `Sebagai pedagang di TPI Muara Angke, kami melihat pola musim yang berulang setiap tahun. Memahami musim membantu Anda dapat harga lebih baik dan kualitas optimal.

Pola umum (bisa bergeser karena cuaca)
• Pasca ombak besar: stok ikan laut turun, harga naik sementara
• Musim udang: vaname budidaya relatif stabil sepanjang tahun; windu & tiger lebih fluktuatif
• Tongkol & kembung: sering melimpah di periode tertentu — cocok stok balado/pindang
• Kepiting: kualitas terbaik saat cuaca mendukung; pilih hidup untuk menu premium
• Ikan tawar: lebih stabil karena banyak dari budidaya (nila, gurame, patin)

Saran praktis
Cek website atau tanya admin setiap pagi untuk "tangkapan hari ini". Produk bertanda today catch biasanya paling fresh. Untuk kebutuhan acara, order H-1 agar kami reservasi stok.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeeG1W1TzcN",
    featured: false,
    seoTitle: "Musim Ikan di Muara Angke | Panduan Beli Seafood",
    seoDescription: "Mengenal musim ikan dan udang di TPI Muara Angke agar beli lebih hemat dan segar di Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "resep-gabus-pucung-betawi",
    title: "Resep Gabus Pucung Betawi Autentik",
    excerpt: "Gabus pucung kuah hitam khas Betawi — manis, pahit, pedas berpadu. Pakai ikan gabus segar biar kuahnya nendang.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/CcIGktJyVIY",
    featured: false,
    seoTitle: "Resep Gabus Pucung Betawi Autentik | Syauqi Fresh",
    seoDescription: "Resep gabus pucung Betawi dengan ikan gabus segar. Beli gabus dan ikan tawar di Syauqi Fresh Seafood Jakarta.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/M5iMDHSVjlg",
    featured: true,
    seoTitle: "Cara Memilih Kepiting Bakau Hidup Segar | Syauqi Fresh",
    seoDescription:
      "Panduan memilih kepiting bakau hidup segar: ciri aktif, cangkang keras, bau laut. Beli kepiting bakau Jakarta di Syauqi Fresh Muara Angke.",
    daysAgo: 0,
  },
  {
    slug: "jual-lobster-bambu-jakarta",
    title: "Jual Lobster Bambu Hidup Jakarta — Stok Terbatas",
    excerpt: "Cari lobster bambu hidup di Jakarta? Syauqi Fresh Seafood sediakan lobster bambu 300–500 gr/ekor, kirim se-Jabodetabek.",
    body: `Lobster bambu hidup adalah menu premium untuk acara, resto, dan hadiah spesial. Di Syauqi Fresh Seafood Muara Angke, kami jual lobster bambu hidup dengan berat sekitar 300–500 gram per ekor.

Kenapa order di sini?
• Langsung dari nelayan / lelang TPI — kondisi hidup
• Bisa diminta belah dua siap panggang
• Dikemas khusus agar tetap hidup sampai tujuan
• Cocok kukus mentega atau bakar garlic butter

Stok lobster sangat terbatas setiap hari. Tanya ketersediaan dan harga via WhatsApp sebelum checkout. Area kirim: Jakarta, Bekasi, Depok, Tangerang, Bogor.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/SrzCO9_mkNw",
    featured: true,
    seoTitle: "Jual Lobster Bambu Hidup Jakarta | Syauqi Fresh",
    seoDescription: "Beli lobster bambu hidup di Jakarta dari TPI Muara Angke. Stok terbatas, kirim Jabodetabek. Order di Syauqi Fresh Seafood.",
    daysAgo: 0,
  },
  {
    slug: "jual-udang-windu-segar-jakarta",
    title: "Jual Udang Windu Segar Jakarta Grosir & Eceran",
    excerpt: "Udang windu size 20–25 segar untuk bakar, asam manis, dan tempura. Harga grosir tersedia di Syauqi Fresh Seafood.",
    body: `Udang windu (tiger prawn) punya daging tebal dan garis khas yang disukai resto seafood. Syauqi Fresh Seafood jual udang windu segar size 20–25 ekor per kg untuk rumah tangga maupun grosir.

Pilihan olahan di dapur
• Bakar madu atau garlic butter
• Asam manis dan saus padang
• Tempura / goreng tepung

Keunggulan order kami: sortir harian, bisa dibuang kepala atau dikupas, dikemas styrofoam + es. Ada harga bertingkat untuk pembelian 5 kg dan 10 kg. Order Udang Windu di website atau WhatsApp Syauqi Fresh Seafood Muara Angke.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeRScYiz7PX",
    featured: true,
    seoTitle: "Jual Udang Windu Segar Jakarta Grosir | Syauqi Fresh",
    seoDescription: "Udang windu segar size 20–25 di Jakarta. Grosir & eceran, kirim Jabodetabek dari TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 0,
  },
  {
    slug: "jual-udang-tiger-jumbo-jakarta",
    title: "Jual Udang Tiger Jumbo Jakarta — Size 8–10",
    excerpt: "Udang tiger jumbo 8–10 ekor per kg untuk grill dan menu spesial. Harga mengikuti lelang harian Muara Angke.",
    body: `Udang tiger jumbo cocok untuk menu spesial, grill, butter garlic, atau sajian resto. Di Syauqi Fresh Seafood, udang tiger jumbo size 8–10 ekor per kg stoknya terbatas dan harga mengikuti lelang TPI setiap pagi.

Cara order
1. Cek ketersediaan via WhatsApp (produk bertanda Tanya Harga).
2. Pilih proses: utuh, buang kepala, atau kupas.
3. Kami kirim dengan es agar tetap dingin.

Ingin ukuran lebih ekonomis? Lihat juga Udang Vaname dan Udang Windu di katalog Syauqi Fresh Seafood. Kirim se-Jabodetabek.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeOrd3tzG4f",
    featured: false,
    seoTitle: "Jual Udang Tiger Jumbo Jakarta Size 8–10 | Syauqi",
    seoDescription: "Beli udang tiger jumbo Jakarta size 8–10. Harga lelang harian TPI Muara Angke. Order di Syauqi Fresh Seafood.",
    daysAgo: 1,
  },
  {
    slug: "jual-rajungan-segar-jakarta",
    title: "Jual Rajungan Segar Jakarta untuk Sup & Kari",
    excerpt: "Rajungan (blue swimming crab) manis dan gurih — ideal untuk sup jagung kepiting, kari, dan saus.",
    body: `Rajungan punya rasa manis khas yang beda dari kepiting bakau. Syauqi Fresh Seafood sediakan rajungan untuk menu rumah maupun resto di Jakarta dan sekitarnya.

Cocok untuk
• Sup jagung kepiting
• Kari atau gulai rajungan
• Saus padang / lada hitam

Rajungan kami disortir dan dibekukan cepat agar rasa manisnya terjaga. Order online, dikemas rapi, kirim Jabodetabek. Butuh kepiting bakau hidup? Tersedia juga di katalog yang sama.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/9Lu0Q5yu1_U",
    featured: false,
    seoTitle: "Jual Rajungan Segar Jakarta | Syauqi Fresh Seafood",
    seoDescription: "Beli rajungan segar Jakarta untuk sup dan kari. Kirim Jabodetabek dari Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 1,
  },
  {
    slug: "jual-bawal-putih-segar-jakarta",
    title: "Jual Bawal Putih Segar Jakarta — Daging Lembut",
    excerpt: "Bawal putih (silver pomfret) segar berkualitas, minim duri halus. Cocok digoreng kering atau tim jahe.",
    body: `Bawal putih digemari karena dagingnya lembut, manis, dan relatif minim duri halus. Di Syauqi Fresh Seafood, kami jual bawal putih segar size 4–6 ekor per kg hasil lelang / pasokan harian Muara Angke.

Ide masakan
• Goreng kering crispy
• Tim jahe dan jamur
• Steam sauce tiram

Bisa disiangi sebelum dikirim. Ada harga grosir untuk pembelian 5 kg ke atas. Order Bawal Putih di Syauqi Fresh Seafood — kirim Jakarta, Bekasi, Depok, Tangerang, Bogor.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/kNR9mZYGbSk",
    featured: true,
    seoTitle: "Jual Bawal Putih Segar Jakarta | Syauqi Fresh",
    seoDescription: "Beli bawal putih segar di Jakarta. Daging lembut, siap digoreng atau di-tim. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 1,
  },
  {
    slug: "jual-ikan-kerapu-segar-jakarta",
    title: "Jual Ikan Kerapu Segar Jakarta untuk Tim & Steamboat",
    excerpt: "Kerapu segar pilihan resto Chinese food. Harga mengikuti lelang TPI — tanya stok via WhatsApp.",
    body: `Ikan kerapu adalah andalan menu tim, steamboat, dan soup. Dagingnya kenyal dengan kulit bergelatin yang disukai penggemar Chinese food.

Di Syauqi Fresh Seafood Muara Angke:
• Kerapu segar ukuran sekitar 600 gr–1 kg per ekor
• Bisa disiangi, dipotong, atau fillet
• Harga mengikuti lelang harian (Tanya Harga)
• Stok terbatas — order H-1 untuk acara

Kirim dengan styrofoam + es ke seluruh Jabodetabek. Hubungi admin WhatsApp untuk konfirmasi ukuran dan harga hari ini.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DeJovEQzbcN",
    featured: false,
    seoTitle: "Jual Ikan Kerapu Segar Jakarta | Tim & Steamboat",
    seoDescription: "Beli ikan kerapu segar Jakarta untuk tim, sup, dan steamboat. Harga lelang TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 2,
  },
  {
    slug: "jual-ikan-tenggiri-segar-jakarta",
    title: "Jual Ikan Tenggiri Segar Jakarta untuk Pempek & Steak",
    excerpt: "Tenggiri segar ukuran besar — fillet untuk pempek, otak-otak, siomay, atau steak ikan.",
    body: `Ikan tenggiri adalah bahan terbaik untuk pempek, otak-otak, dan siomay karena dagingnya padat dan tidak terlalu amis. Syauqi Fresh Seafood jual tenggiri segar ukuran besar (sekitar 2–4 kg per ekor).

Layanan siap olah
• Potong steak
• Fillet untuk adonan pempek
• Siangi utuh untuk dibakar

Ada harga bertingkat untuk order 5 kg ke atas. Cocok untuk UMKM pempek, katering, maupun masak rumah. Order Tenggiri di Syauqi Fresh Seafood, kirim se-Jabodetabek.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/P9xC_4kcH3A",
    featured: false,
    seoTitle: "Jual Ikan Tenggiri Segar Jakarta | Bahan Pempek",
    seoDescription: "Beli ikan tenggiri segar Jakarta untuk pempek, otak-otak, dan steak. Fillet tersedia — Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 2,
  },
  {
    slug: "jual-ikan-kembung-segar-jakarta",
    title: "Jual Ikan Kembung Segar Jakarta Murah & Segar",
    excerpt: "Kembung segar kaya omega-3 untuk menu harian: goreng, bakar, atau asam pedas. Harga ramah keluarga.",
    body: `Ikan kembung adalah pilihan ekonomis yang tetap bergizi tinggi. Di Syauqi Fresh Seafood, kembung segar size 8–10 ekor per kg disortir harian dengan mata bening dan perut padat.

Menu favorit keluarga
• Goreng garing
• Bakar kecap atau rica
• Asam pedas / pindang

Ada harga lebih hemat untuk pembelian 10 kg. Order Kembung online, dikemas es, kirim Jakarta & sekitarnya dari lapak TPI Muara Angke.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/zHT1LEb8js0",
    featured: false,
    seoTitle: "Jual Ikan Kembung Segar Jakarta Murah | Syauqi",
    seoDescription: "Beli ikan kembung segar Jakarta harga ramah. Grosir & eceran, kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 2,
  },
  {
    slug: "jual-selar-kuning-segar-jakarta",
    title: "Jual Selar Kuning Segar Jakarta — Harga Promo",
    excerpt: "Selar kuning (ekor kuning) segar harga ramah. Mantap digoreng garing, dibalado, atau dipepes.",
    body: `Selar kuning adalah ikan harian favorit karena harganya terjangkau dan rasanya gurih. Syauqi Fresh Seafood jual selar kuning segar size 10–12 ekor per kg, sering ada promo.

Cara masak praktis
• Goreng garing dengan sedikit tepung
• Balado atau sambal hijau
• Pepes atau pindang

Bisa dibersihkan sebelum kirim. Harga grosir 10 kg lebih hemat. Order Selar Kuning di website Syauqi Fresh Seafood — dari Muara Angke ke dapur Anda.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/DePGJ4wTFg4",
    featured: false,
    seoTitle: "Jual Selar Kuning Segar Jakarta Promo | Syauqi",
    seoDescription: "Beli selar kuning segar Jakarta harga promo. Cocok goreng dan balado. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 3,
  },
  {
    slug: "jual-sotong-segar-jakarta",
    title: "Jual Sotong Segar Jakarta Daging Tebal",
    excerpt: "Sotong segar berdaging tebal untuk bakar kecap, saus tiram, dan sambal matah. Kirim se-Jabodetabek.",
    body: `Sotong beda dari cumi: dagingnya lebih tebal dan manis saat dibakar. Di Syauqi Fresh Seafood, sotong segar size 5–8 ekor per kg siap diantar ke rumah atau resto Anda.

Rekomendasi olahan
• Bakar bumbu kecap
• Saus tiram atau lada hitam
• Sambal matah mentah (setelah direbus singkat)

Bisa dibersihkan / dipotong sesuai permintaan. Order Sotong atau Cumi Segar di katalog Syauqi Fresh Seafood Muara Angke.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/g25oikHMzmQ",
    featured: false,
    seoTitle: "Jual Sotong Segar Jakarta | Syauqi Fresh Seafood",
    seoDescription: "Beli sotong segar Jakarta daging tebal untuk bakar dan saus. Kirim Jabodetabek dari TPI Muara Angke.",
    daysAgo: 3,
  },
  {
    slug: "jual-kerang-dara-jakarta",
    title: "Jual Kerang Dara Segar Jakarta",
    excerpt: "Kerang dara (blood cockle) segar untuk rebus sambal, saus padang, atau tumis pedas.",
    body: `Kerang dara favorit banyak orang karena rasanya manis dan praktis dimasak. Syauqi Fresh Seafood jual kerang dara segar yang sudah dicuci dan disortir.

Tips singkat
• Rebus sebentar sampai membuka
• Buang yang tetap tertutup
• Sajikan dengan sambal kacang atau saus padang

Bisa order 1 kg, 2 kg, atau 5 kg. Gabungkan dengan Kerang Hijau untuk paket rebusan lengkap. Order online di Syauqi Fresh Seafood, kirim Jabodetabek.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/JDsxFu9pTIs",
    featured: false,
    seoTitle: "Jual Kerang Dara Segar Jakarta | Syauqi Fresh",
    seoDescription: "Beli kerang dara segar Jakarta untuk rebus sambal dan saus padang. Kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 3,
  },
  {
    slug: "jual-cumi-jumbo-grosir-jakarta",
    title: "Jual Cumi Jumbo Grosir Jakarta untuk Resto",
    excerpt: "Cumi jumbo beku 2–4 ekor per kg untuk stok resto dan katering. Harga partai via WhatsApp.",
    body: `Resto dan katering butuh stok cumi ukuran besar yang stabil. Syauqi Fresh Seafood sediakan cumi jumbo beku (sekitar 2–4 ekor per kg) dengan kemasan rapi untuk inventory dapur.

Keuntungan grosir
• Ukuran jumbo konsisten
• Harga khusus pembelian partai
• Cocok goreng tepung, bakar, atau isi sayur
• Pengiriman terjadwal ke Jabodetabek

Untuk kebutuhan harian yang lebih kecil, lihat juga Cumi Segar. Hubungi WhatsApp Syauqi Fresh Seafood untuk penawaran grosir cumi jumbo.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/_jgK6jlxa2A",
    featured: false,
    seoTitle: "Jual Cumi Jumbo Grosir Jakarta Resto | Syauqi",
    seoDescription: "Supplier cumi jumbo grosir Jakarta untuk resto & katering. Harga partai, kirim Jabodetabek — Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-layur-segar-jakarta",
    title: "Jual Ikan Layur Segar Jakarta",
    excerpt: "Layur segar berkilau perak — enak digoreng kering atau dimasak kuah kuning. Cek stok lelang harian.",
    body: `Ikan layur punya tekstur khas yang enak digoreng kering sampai crispy atau dimasak kuah kuning. Di Syauqi Fresh Seafood, layur datang dari hasil lelang TPI Muara Angke.

Catatan stok
Layur kadang cepat habis tergantung tangkapan hari itu. Jika bertanda stok kosong, tanya admin untuk estimasi kedatangan berikutnya atau ganti ke Selar Kuning / Kembung yang sering tersedia.

Order Layur saat stok ada — kami siangi sesuai permintaan dan kirim dengan es ke Jabodetabek.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/ybXEt7lOn4U",
    featured: false,
    seoTitle: "Jual Ikan Layur Segar Jakarta | Syauqi Fresh",
    seoDescription: "Beli ikan layur segar Jakarta dari TPI Muara Angke. Cocok goreng kering & kuah kuning — Syauqi Fresh Seafood.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-kuwe-segar-jakarta",
    title: "Jual Ikan Kuwe Segar Jakarta untuk Bakar",
    excerpt: "Kuwe (trevally) segar daging tebal — pas untuk bakar rica, asam manis, atau goreng.",
    body: `Ikan kuwe dikenal dengan daging tebal dan gurih. Syauqi Fresh Seafood jual kuwe segar ukuran sekitar 500 gr–1 kg per ekor, cocok untuk satu keluarga.

Ide menu
• Bakar rica-rica
• Asam manis
• Goreng tepung steak

Bisa disiangi atau dibelah sebelum dikirim. Order Kuwe di Syauqi Fresh Seafood Muara Angke — seafood segar ke Jakarta dan sekitarnya.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/A9c6zlsizaw",
    featured: false,
    seoTitle: "Jual Ikan Kuwe Segar Jakarta | Syauqi Fresh",
    seoDescription: "Beli ikan kuwe segar Jakarta untuk bakar dan asam manis. Kirim Jabodetabek — Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 4,
  },
  {
    slug: "jual-ikan-kurisi-segar-jakarta",
    title: "Jual Ikan Kurisi Segar Jakarta",
    excerpt: "Kurisi merah muda daging manis — favorit digoreng garing atau dimasak bumbu kuning.",
    body: `Ikan kurisi menarik di mata karena warna merah muda dan rasanya manis. Di Syauqi Fresh Seafood, kurisi segar size 6–8 ekor per kg siap untuk menu harian keluarga.

Cara masak populer
• Goreng garing utuh
• Bumbu kuning / kuning kunyit
• Asam pedas ringan

Order Kurisi online bersama ikan harian lain seperti Selar Kuning dan Kembung. Kirim dengan es dari Muara Angke ke Jabodetabek.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/bb00dB6zhM0",
    featured: false,
    seoTitle: "Jual Ikan Kurisi Segar Jakarta | Syauqi Fresh",
    seoDescription: "Beli ikan kurisi segar Jakarta. Enak digoreng garing atau bumbu kuning. Order di Syauqi Fresh Seafood.",
    daysAgo: 5,
  },
  {
    slug: "resep-lobster-bakar-mentega",
    title: "Resep Lobster Bakar Mentega Garlic praktis",
    excerpt: "Lobster bambu belah dua dipanggang dengan mentega bawang putih — rasa resto di rumah.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/8VdCjR0Z9cQ",
    featured: true,
    seoTitle: "Resep Lobster Bakar Mentega Garlic | Syauqi Fresh",
    seoDescription: "Resep lobster bakar mentega garlic praktis. Pakai lobster bambu segar dari Syauqi Fresh Seafood Jakarta.",
    daysAgo: 5,
  },
  {
    slug: "resep-udang-bakar-madu",
    title: "Resep Udang Bakar Madu Manis Gurih",
    excerpt: "Udang windu atau vaname dibakar dengan olesan madu kecap — cocok untuk BBQ akhir pekan.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Aeh7W9b03XE",
    featured: false,
    seoTitle: "Resep Udang Bakar Madu Praktis | Syauqi Fresh",
    seoDescription: "Resep udang bakar madu manis gurih pakai udang windu atau vaname segar dari Syauqi Fresh Seafood.",
    daysAgo: 5,
  },
  {
    slug: "resep-bawal-goreng-tepung",
    title: "Resep Bawal Goreng Tepung Crispy di Rumah",
    excerpt: "Bawal putih digoreng tepung sampai garing di luar, lembut di dalam — bekal dan lauk andalan.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/C8PPrsOMqdE",
    featured: false,
    seoTitle: "Resep Bawal Goreng Tepung Crispy | Syauqi Fresh",
    seoDescription: "Resep bawal goreng tepung crispy praktis. Beli bawal putih segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "resep-ikan-kembung-bakar",
    title: "Resep Ikan Kembung Bakar Kecap Pedas",
    excerpt: "Kembung bakar dengan bumbu kecap pedas — murah, cepat, dan cocok makan malam keluarga.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/xjxihtExV9Q",
    featured: false,
    seoTitle: "Resep Ikan Kembung Bakar Kecap Pedas | Syauqi",
    seoDescription: "Resep ikan kembung bakar kecap pedas praktis. Beli kembung segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 6,
  },
  {
    slug: "resep-kerang-dara-saus-padang",
    title: "Resep Kerang Dara Saus Padang Pedas",
    excerpt: "Kerang dara dimasak saus padang pedas manis — siap dalam 15 menit untuk makan malam.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/JDsxFu9pTIs",
    featured: false,
    seoTitle: "Resep Kerang Dara Saus Padang | Syauqi Fresh",
    seoDescription: "Resep kerang dara saus padang pedas 15 menit. Beli kerang dara segar di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 6,
  },
  {
    slug: "resep-sotong-bakar-kecap",
    title: "Resep Sotong Bakar Kecap Manis Gurih",
    excerpt: "Sotong tebal dibakar dengan olesan kecap bawang — rasa manis gurih khas seafood bakar.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/3uXiq0Cjn4c",
    featured: false,
    seoTitle: "Resep Sotong Bakar Kecap Manis | Syauqi Fresh",
    seoDescription: "Resep sotong bakar kecap manis gurih. Pakai sotong segar dari Syauqi Fresh Seafood Jakarta.",
    daysAgo: 7,
  },
  {
    slug: "resep-ikan-tenggiri-asam-pedas",
    title: "Resep Ikan Tenggiri Asam Pedas Segar",
    excerpt: "Tenggiri dimasak kuah asam pedas — segar, pedas, dan cocok untuk makan siang keluarga.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/QCimQYC8tUA",
    featured: false,
    seoTitle: "Resep Ikan Tenggiri Asam Pedas | Syauqi Fresh",
    seoDescription: "Resep ikan tenggiri asam pedas segar. Beli tenggiri steak di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 7,
  },
  {
    slug: "resep-selar-kuning-balado",
    title: "Resep Selar Kuning Balado Pedas Nagih",
    excerpt: "Selar kuning digoreng lalu dilumuri balado — lauk hemat yang rasanya nendang.",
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
    category: "resep" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/wtkyoW1jOpY",
    featured: false,
    seoTitle: "Resep Selar Kuning Balado Pedas | Syauqi Fresh",
    seoDescription: "Resep selar kuning balado pedas nagih. Beli selar kuning segar Jakarta di Syauqi Fresh Seafood.",
    daysAgo: 7,
  },
  {
    slug: "bedanya-seafood-fresh-dan-frozen",
    title: "Bedanya Seafood Fresh dan Frozen — Mana yang Lebih Baik?",
    excerpt: "Fresh cocok masak hari itu; frozen praktis untuk stok. Pahami bedanya sebelum beli seafood online.",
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
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Q2E56S1ydnU",
    featured: true,
    seoTitle: "Seafood Fresh vs Frozen: Mana Lebih Baik? | Syauqi",
    seoDescription: "Perbedaan seafood fresh dan frozen untuk rumah & resto. Panduan beli di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 8,
  },
  {
    slug: "cara-membersihkan-cumi-segar",
    title: "Cara Membersihkan Cumi Segar yang Benar",
    excerpt: "Langkah membersihkan cumi: buang kepala & tinta, cabut tulang transparan, dan bilas sampai bersih.",
    body: `Cumi yang dibersihkan benar tidak amis dan lebih enak digoreng maupun ditumis.

Langkah cepat
1. Pisahkan kepala dari badan; sisihkan tentakel jika mau dipakai.
2. Buang isi dalam dan kantung tinta (kecuali untuk masakan hitam).
3. Cabut tulang transparan di dalam badan.
4. Kupas kulit tipis luar bila perlu.
5. Bilas air dingin, tiriskan.

Tidak mau ribet? Order Cumi Segar di Syauqi Fresh Seafood dan minta dibersihkan atau dipotong ring sebelum dikirim.`,
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/59ecG-H1FLI",
    featured: false,
    seoTitle: "Cara Membersihkan Cumi Segar | Syauqi Fresh",
    seoDescription: "Panduan membersihkan cumi segar anti amis. Bisa order cumi sudah dibersihkan di Syauqi Fresh Seafood Jakarta.",
    daysAgo: 8,
  },
  {
    slug: "kirim-seafood-segar-jabodetabek",
    title: "Kirim Seafood Segar Jabodetabek dari Muara Angke",
    excerpt: "Order online, dikemas styrofoam + es, diantar ke Jakarta, Bekasi, Depok, Tangerang, dan Bogor.",
    body: `Syauqi Fresh Seafood melayani pengiriman seafood segar ke seluruh Jabodetabek dari lapak TPI Muara Angke.

Yang Anda dapat
• Packing styrofoam + es curah
• Sortir harian sesuai order
• Opsi pickup atau delivery
• Konfirmasi via WhatsApp setelah order

Tips agar lebih hemat: gabungkan beberapa item dalam satu pengiriman, atau pilih paket hemat di katalog. Cek ongkir dan area di halaman checkout website kami.

Butuh supply rutin resto? Tanya jadwal kirim tetap ke admin.`,
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/bfbmc7rfsV8",
    featured: true,
    seoTitle: "Kirim Seafood Segar Jabodetabek | Syauqi Fresh",
    seoDescription: "Jasa kirim seafood segar Jakarta, Bekasi, Depok, Tangerang, Bogor. Packing es dari TPI Muara Angke — Syauqi Fresh.",
    daysAgo: 8,
  },
  {
    slug: "paket-seafood-untuk-acara-jakarta",
    title: "Paket Seafood untuk Acara & Gathering Jakarta",
    excerpt: "Siapkan BBQ atau arisan dengan paket bakar keluarga dan supply sesuai jumlah tamu.",
    body: `Acara keluarga, arisan, atau gathering kantor butuh seafood yang cukup dan datang tepat waktu. Syauqi Fresh Seafood punya paket siap pilih plus order custom.

Pilihan praktis
• Paket Bakar Keluarga (kakap + udang + cumi)
• Paket Saus Padang
• Custom kg sesuai jumlah orang

Saran: order H-1, tulis catatan proses (siangi, kupas, belah), dan konfirmasi jam kirim. Untuk acara besar, hubungi WhatsApp agar kami reservasi stok lobster, kepiting, atau udang jumbo.

Lihat halaman Paket di website Syauqi Fresh Seafood.`,
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Q2E56S1ydnU",
    featured: false,
    seoTitle: "Paket Seafood Acara Jakarta | Syauqi Fresh",
    seoDescription: "Paket seafood untuk acara & BBQ Jakarta. Order H-1, kirim Jabodetabek dari Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 9,
  },
  {
    slug: "cara-memilih-ikan-segar-di-pasar",
    title: "Cara Memilih Ikan Segar di Pasar atau Online",
    excerpt: "Cek mata, insang, bau, dan tekstur daging — panduan singkat biar tidak salah beli ikan.",
    body: `Baik di pasar tradisional maupun order online, ciri ikan segar kurang lebih sama.

Cek cepat
• Mata jernih, tidak keruh atau cekung kering
• Insang merah segar, bukan coklat keabu-abuan
• Bau laut / netral, bukan amis menyengat
• Daging kenyal jika ditekan, sisik mengkilap
• Perut tidak kembung busuk

Order online? Pilih toko yang transparan soal asal barang dan packing es. Di Syauqi Fresh Seafood, ikan disortir harian dari Muara Angke dan dikirim dingin agar setara belanja langsung di lapak.`,
    category: "tips" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/mVoSei9mnY4",
    featured: false,
    seoTitle: "Cara Memilih Ikan Segar di Pasar & Online | Syauqi",
    seoDescription: "Tips memilih ikan segar: mata, insang, bau, tekstur. Beli aman di Syauqi Fresh Seafood Muara Angke.",
    daysAgo: 9,
  },
  {
    slug: "harga-udang-vaname-hari-ini-jakarta",
    title: "Harga Udang Vaname Hari Ini di Jakarta",
    excerpt: "Harga udang vaname mengikuti pasokan harian. Cek harga terbaru dan order langsung dari Muara Angke.",
    body: `Harga udang vaname di Jakarta bisa berubah karena pasokan tambak dan permintaan pasar. Di Syauqi Fresh Seafood, harga per kg ditampilkan di halaman produk dan bisa lebih hemat di tier grosir 5 kg / 10 kg.

Yang memengaruhi harga
• Ukuran (ekor per kg)
• Musim dan cuaca
• Volume order (eceran vs grosir)

Untuk harga hari ini yang paling akurat, buka produk Udang Vaname di website atau tanya WhatsApp admin. Kami kirim segar dengan es ke seluruh Jabodetabek dari TPI Muara Angke.

Butuh ukuran lebih besar? Lihat Udang Windu dan Udang Tiger Jumbo.`,
    category: "berita" as const,
    author: "Syauqi Fresh Seafood",
    image: "photos/Deb-1d5zsVw",
    featured: true,
    seoTitle: "Harga Udang Vaname Hari Ini Jakarta | Syauqi Fresh",
    seoDescription: "Cek harga udang vaname hari ini di Jakarta. Grosir & eceran dari TPI Muara Angke — Syauqi Fresh Seafood.",
    daysAgo: 9,
  },
];

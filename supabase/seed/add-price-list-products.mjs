/**
 * Tambah produk dari daftar harga 17 Nov 2026 ke Supabase production.
 *   node --env-file=.env add-price-list-products.mjs
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY wajib di supabase/seed/.env");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });

const IMG = {
  udang: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/Deb-1d5zsVw.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeZAHEfzoCw.webp",
  ],
  tiger: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeOrd3tzG4f.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/ppAWFgQ3qtk.webp",
  ],
  windu: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeRScYiz7PX.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/Aeh7W9b03XE.webp",
  ],
  cumi: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/59ecG-H1FLI.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/_byqofMNO_I.webp",
  ],
  ikan: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DebqliVoFCc.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/mVoSei9mnY4.webp",
  ],
  kembung: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/zHT1LEb8js0.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/xjxihtExV9Q.webp",
  ],
  tongkol: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/Q1pTm_ZDej4.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/IYSfOy-9Xhc.webp",
  ],
  tenggiri: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/CcIGktJyVIY.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/P9xC_4kcH3A.webp",
  ],
  kerapu: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeJovEQzbcN.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/lZfMviQQ7m0.webp",
  ],
  bawal: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/kNR9mZYGbSk.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/C8PPrsOMqdE.webp",
  ],
  kuwe: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/A9c6zlsizaw.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/GretuBb-_Y8.webp",
  ],
  selar: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeeG1W1TzcN.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DePGJ4wTFg4.webp",
  ],
  kepiting: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/5ZjIUDYl51g.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/M5iMDHSVjlg.webp",
  ],
  kerang: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/DeT5cP5zCoV.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/6QiCsHdzwpc.webp",
  ],
  kerangDara: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/JDsxFu9pTIs.webp",
  ],
  frozen: [
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/ybXEt7lOn4U.webp",
    "https://smmkvkfrgccllapzyvqy.supabase.co/storage/v1/object/public/media/seed/photos/1f2K7YWHhzI.webp",
  ],
};

function check(res, label) {
  if (res.error) throw new Error(`${label}: ${res.error.message}`);
  return res.data;
}

/** @typedef {{ slug: string, name: string, category: string, type?: 'fresh'|'frozen', size: string, price: number, short: string, img: string[], badges?: string[], minOrder?: number, unitNote?: string }} NewProduct */

/** @type {NewProduct[]} */
const NEW_PRODUCTS = [
  // ----- Udang Vaname size lain -----
  { slug: "udang-vaname-25-29", name: "Udang Vaname Size 25–29", category: "udang", size: "size 25–29", price: 135000, short: "Udang vaname ukuran besar, 25–29 ekor/kg.", img: IMG.udang, badges: ["today_catch"] },
  { slug: "udang-vaname-30-39", name: "Udang Vaname Size 30–39", category: "udang", size: "size 30–39", price: 125000, short: "Udang vaname size 30–39, pas untuk goreng tepung & saus.", img: IMG.udang },
  { slug: "udang-vaname-50-59", name: "Udang Vaname Size 50–59", category: "udang", size: "size 50–59", price: 110000, short: "Udang vaname size sedang 50–59 ekor/kg.", img: IMG.udang },
  { slug: "udang-vaname-60-69", name: "Udang Vaname Size 60–69", category: "udang", size: "size 60–69", price: 105000, short: "Udang vaname size 60–69, ekonomis untuk stok kulkas.", img: IMG.udang },
  { slug: "udang-vaname-70-79", name: "Udang Vaname Size 70–79", category: "udang", size: "size 70–79", price: 98000, short: "Udang vaname size 70–79 ekor/kg.", img: IMG.udang },
  { slug: "udang-vaname-80-89", name: "Udang Vaname Size 80–89", category: "udang", size: "size 80–89", price: 93000, short: "Udang vaname size 80–89 ekor/kg.", img: IMG.udang },
  { slug: "udang-vaname-90-99", name: "Udang Vaname Size 90–99", category: "udang", size: "size 90–99", price: 88000, short: "Udang vaname size 90–99 ekor/kg.", img: IMG.udang },
  { slug: "udang-vaname-100-120", name: "Udang Vaname Size 100–120", category: "udang", size: "size 100–120", price: 80000, short: "Udang vaname size kecil 100–120 ekor/kg.", img: IMG.udang },

  // ----- Udang Tiger size lain -----
  { slug: "udang-tiger-18-20", name: "Udang Tiger Size 18–20", category: "udang", size: "size 18–20", price: 190000, short: "Udang tiger size 18–20, daging tebal.", img: IMG.tiger, badges: ["today_catch"] },
  { slug: "udang-tiger-26-29", name: "Udang Tiger Size 26–29", category: "udang", size: "size 26–29", price: 170000, short: "Udang tiger size 26–29 ekor/kg.", img: IMG.tiger },
  { slug: "udang-tiger-30-35", name: "Udang Tiger Size 30–35", category: "udang", size: "size 30–35", price: 155000, short: "Udang tiger size 30–35 ekor/kg.", img: IMG.tiger },
  { slug: "udang-tiger-40-50", name: "Udang Tiger Size 40–50", category: "udang", size: "size 40–50", price: 135000, short: "Udang tiger size 40–50 ekor/kg.", img: IMG.tiger },

  // ----- Cumi size lain -----
  { slug: "cumi-6-8", name: "Cumi Isi 6–8", category: "cumi", size: "6–8 ekor/kg", price: 150000, short: "Cumi segar isi 6–8 ekor per kg.", img: IMG.cumi },
  { slug: "cumi-15-20", name: "Cumi Isi 15–20", category: "cumi", size: "15–20 ekor/kg", price: 125000, short: "Cumi segar isi 15–20 ekor per kg.", img: IMG.cumi },
  { slug: "cumi-21-27", name: "Cumi Isi 21–27+", category: "cumi", size: "21–27+ ekor/kg", price: 110000, short: "Cumi segar ukuran lebih kecil, 21–27 ekor/kg ke atas.", img: IMG.cumi },

  // ----- Ikan air tawar -----
  { slug: "gurame-200-500", name: "Gurame 200–500 gr", category: "air-tawar", size: "200–500 gr/ekor", price: 55000, short: "Gurame air tawar size 200–500 gram per ekor.", img: IMG.ikan },
  { slug: "gurame-600-up", name: "Gurame 600 gr Up", category: "air-tawar", size: "600 gr up/ekor", price: 60000, short: "Gurame air tawar size 600 gram ke atas per ekor.", img: IMG.ikan },
  { slug: "nila", name: "Nila", category: "air-tawar", size: "all size", price: 55000, short: "Ikan nila air tawar, semua ukuran.", img: IMG.ikan },
  { slug: "bawal-tawar", name: "Bawal Tawar", category: "air-tawar", size: "all size", price: 45000, short: "Bawal air tawar segar.", img: IMG.bawal },
  { slug: "patin", name: "Patin", category: "air-tawar", size: "all size", price: 45000, short: "Ikan patin air tawar.", img: IMG.ikan },
  { slug: "gabus", name: "Gabus", category: "air-tawar", size: "all size", price: 65000, short: "Ikan gabus air tawar.", img: IMG.ikan },

  // ----- Ikan laut tambahan -----
  { slug: "kakap-putih-400-1500", name: "Kakap Putih 400–1500 gr", category: "ikan", size: "400–1500 gr/ekor", price: 90000, short: "Kakap putih size 400–1500 gram per ekor.", img: IMG.ikan, badges: ["today_catch"] },
  { slug: "kakap-putih-200-300", name: "Kakap Putih 200–300 gr", category: "ikan", size: "200–300 gr/ekor", price: 70000, short: "Kakap putih size 200–300 gram per ekor.", img: IMG.ikan },
  { slug: "kembung-banjar", name: "Kembung Banjar", category: "ikan", size: "kembung banjar", price: 80000, short: "Ikan kembung banjar segar.", img: IMG.kembung },
  { slug: "layang-deles", name: "Layang Deles / Dencis", category: "ikan", size: "all size", price: 65000, short: "Ikan layang deles (dencis) segar.", img: IMG.selar },
  { slug: "tenggiri-cowo", name: "Tenggiri Cowo / Bulat", category: "ikan", size: "tenggiri cowo/bulat", price: 115000, short: "Tenggiri cowo (bulat) segar.", img: IMG.tenggiri },
  { slug: "tongkol-batik", name: "Tongkol Batik", category: "ikan", size: "tongkol batik", price: 60000, short: "Tongkol batik segar.", img: IMG.tongkol },
  { slug: "tongri", name: "Tongri (Tongkol Tenggiri)", category: "ikan", size: "tongri", price: 75000, short: "Tongri — tongkol tenggiri segar.", img: IMG.tongkol },
  { slug: "rejung-sedang", name: "Rejung Sedang", category: "ikan", size: "sedang", price: 85000, short: "Ikan rejung ukuran sedang.", img: IMG.ikan },
  { slug: "rejung-kecil", name: "Rejung Kecil", category: "ikan", size: "kecil", price: 75000, short: "Ikan rejung ukuran kecil.", img: IMG.ikan },
  { slug: "kue-gepeng", name: "Kue Gepeng", category: "ikan", size: "kue gepeng", price: 90000, short: "Ikan kue gepeng segar.", img: IMG.kuwe },
  { slug: "baronang-200-300", name: "Baronang 200–300 gr", category: "ikan", size: "200–300 gr/ekor", price: 95000, short: "Baronang size 200–300 gram per ekor.", img: IMG.ikan },
  { slug: "baronang-400-800", name: "Baronang 400–800 gr", category: "ikan", size: "400–800 gr/ekor", price: 115000, short: "Baronang size 400–800 gram per ekor.", img: IMG.ikan },
  { slug: "bandeng-200-300", name: "Bandeng 200–300 gr", category: "ikan", size: "200–300 gr/ekor", price: 50000, short: "Bandeng size 200–300 gram per ekor.", img: IMG.ikan },
  { slug: "bandeng-400-600", name: "Bandeng 400–600 gr", category: "ikan", size: "400–600 gr/ekor", price: 65000, short: "Bandeng size 400–600 gram per ekor.", img: IMG.ikan },
  { slug: "bandeng-700-1000", name: "Bandeng 700–1000 gr", category: "ikan", size: "700–1000 gr/ekor", price: 75000, short: "Bandeng size 700–1000 gram per ekor.", img: IMG.ikan },
  { slug: "bandeng-1100-up", name: "Bandeng >1100 gr", category: "ikan", size: ">1100 gr/ekor", price: 85000, short: "Bandeng size di atas 1100 gram per ekor.", img: IMG.ikan },
  { slug: "teri-nasi", name: "Teri Nasi", category: "ikan", size: "teri nasi", price: 80000, short: "Teri nasi kering/segar untuk lauk.", img: IMG.selar },
  { slug: "bawal-hitam-300-800", name: "Bawal Hitam 300–800 gr", category: "ikan", size: "300–800 gr/ekor", price: 85000, short: "Bawal hitam size 300–800 gram per ekor.", img: IMG.bawal },
  { slug: "bawal-hitam-100-200", name: "Bawal Hitam 100–200 gr", category: "ikan", size: "100–200 gr/ekor", price: 75000, short: "Bawal hitam size 100–200 gram per ekor.", img: IMG.bawal },
  { slug: "bawal-putih-500-800", name: "Bawal Putih 500–800 gr", category: "ikan", size: "500–800 gr/ekor", price: 300000, short: "Bawal putih premium size 500–800 gram.", img: IMG.bawal, badges: ["limited"] },
  { slug: "bawal-putih-250-300", name: "Bawal Putih 250–300 gr", category: "ikan", size: "250–300 gr/ekor", price: 220000, short: "Bawal putih size 250–300 gram per ekor.", img: IMG.bawal },
  { slug: "bawal-putih-50-100", name: "Bawal Putih 50–100 gr", category: "ikan", size: "50–100 gr/ekor", price: 90000, short: "Bawal putih size kecil 50–100 gram per ekor.", img: IMG.bawal },
  { slug: "ekor-kuning-2-3", name: "Ekor Kuning Isi 2–3", category: "ikan", size: "2–3 ekor/kg", price: 90000, short: "Ikan ekor kuning isi 2–3 ekor per kg.", img: IMG.selar },
  { slug: "ekor-kuning-4-6", name: "Ekor Kuning Isi 4–6", category: "ikan", size: "4–6 ekor/kg", price: 80000, short: "Ikan ekor kuning isi 4–6 ekor per kg.", img: IMG.selar },
  { slug: "blanak-3-5", name: "Blanak Isi 3–5", category: "ikan", size: "3–5 ekor/kg", price: 65000, short: "Ikan blanak isi 3–5 ekor per kg.", img: IMG.ikan },
  { slug: "blanak-6-10", name: "Blanak Isi 6–10", category: "ikan", size: "6–10 ekor/kg", price: 60000, short: "Ikan blanak isi 6–10 ekor per kg.", img: IMG.ikan },
  { slug: "kuro-1-2", name: "Kuro Isi 1–2", category: "ikan", size: "1–2 ekor/kg", price: 75000, short: "Ikan kuro isi 1–2 ekor per kg.", img: IMG.ikan },
  { slug: "kuro-4-6", name: "Kuro Isi 4–6", category: "ikan", size: "4–6 ekor/kg", price: 65000, short: "Ikan kuro isi 4–6 ekor per kg.", img: IMG.ikan },
  { slug: "kuro-8-10", name: "Kuro Isi 8–10", category: "ikan", size: "8–10 ekor/kg", price: 60000, short: "Ikan kuro isi 8–10 ekor per kg.", img: IMG.ikan },
  { slug: "kerapu-macan-02-04", name: "Kerapu Macan 0,2–0,4 kg", category: "ikan", size: "0,2–0,4 kg/ekor", price: 85000, short: "Kerapu macan size 0,2–0,4 kg per ekor.", img: IMG.kerapu },
  { slug: "kerapu-susu", name: "Kerapu Susu", category: "ikan", size: "kerapu susu", price: 80000, short: "Kerapu susu segar.", img: IMG.kerapu },
  { slug: "kerapu-lumpur", name: "Kerapu Lumpur", category: "ikan", size: "kerapu lumpur", price: 85000, short: "Kerapu lumpur segar.", img: IMG.kerapu },
  { slug: "kerapu-balong", name: "Kerapu Balong", category: "ikan", size: "kerapu balong", price: 100000, short: "Kerapu balong segar.", img: IMG.kerapu },
  { slug: "sisamo", name: "Sisamo", category: "ikan", size: "per pack", price: 60000, short: "Sisamo — harga per pack.", img: IMG.frozen, minOrder: 1 },
  { slug: "salmon-sashimi", name: "Salmon Fresh Sashimi", category: "ikan", type: "fresh", size: "grade sashimi", price: 390000, short: "Salmon fresh grade sashimi.", img: IMG.frozen, badges: ["limited"] },
  { slug: "salmon-fresh", name: "Salmon Fresh", category: "ikan", type: "fresh", size: "salmon biasa", price: 270000, short: "Salmon fresh (biasa) untuk masak.", img: IMG.frozen },
  { slug: "dori-frozen", name: "Dori Frozen Premium", category: "ikan", type: "frozen", size: "fillet premium", price: 75000, short: "Dori frozen fresh premium.", img: IMG.frozen },

  // ----- Kerang & keong -----
  { slug: "kerang-simping", name: "Kerang Simping", category: "kerang", size: "all size", price: 70000, short: "Kerang simping segar.", img: IMG.kerang },
  { slug: "kerang-tahu", name: "Kerang Tahu", category: "kerang", size: "all size", price: 40000, short: "Kerang tahu segar.", img: IMG.kerang },
  { slug: "kerang-bambu-hidup", name: "Kerang Bambu Hidup", category: "kerang", size: "hidup (kirim malam)", price: 75000, short: "Kerang bambu hidup — biasanya dikirim malam.", img: IMG.kerang, badges: ["limited"] },
  { slug: "kerang-bambu-mati", name: "Kerang Bambu Mati Fresh", category: "kerang", size: "mati fresh", price: 70000, short: "Kerang bambu mati masih fresh.", img: IMG.kerang },
  { slug: "kerang-kampak", name: "Kerang Kampak", category: "kerang", size: "all size", price: 55000, short: "Kerang kampak segar.", img: IMG.kerangDara },
  { slug: "keong-macan-hidup", name: "Keong Macan Hidup", category: "kerang", size: "hidup", price: 75000, short: "Keong macan hidup.", img: IMG.kerang },
  { slug: "keong-macan-mati", name: "Keong Macan Mati", category: "kerang", size: "mati", price: 55000, short: "Keong macan mati / fresh.", img: IMG.kerang },

  // ----- Kepiting varian -----
  { slug: "kepiting-jantan-mati-400-500", name: "Kepiting Jantan Mati 400–500", category: "kepiting", size: "jantan mati 400–500 gr", price: 160000, short: "Kepiting jantan mati size 400–500 gram.", img: IMG.kepiting },
  { slug: "kepiting-jantan-hidup-200-300", name: "Kepiting Jantan Hidup 200–300", category: "kepiting", size: "jantan hidup 200–300 gr", price: 175000, short: "Kepiting jantan hidup size 200–300 gram.", img: IMG.kepiting },
  { slug: "kepiting-jantan-mati-200-300", name: "Kepiting Jantan Mati 200–300", category: "kepiting", size: "jantan mati 200–300 gr", price: 140000, short: "Kepiting jantan mati size 200–300 gram.", img: IMG.kepiting },
  { slug: "kepiting-telur-150-250", name: "Kepiting Telur 150–250", category: "kepiting", size: "telur 150–250 gr", price: 175000, short: "Kepiting bertelur size 150–250 gram.", img: IMG.kepiting, badges: ["today_catch"] },
  { slug: "kepiting-telur-300-500", name: "Kepiting Telur 300–500", category: "kepiting", size: "telur 300–500 gr", price: 195000, short: "Kepiting bertelur size 300–500 gram.", img: IMG.kepiting, badges: ["limited"] },
];

const PROC = {
  udang: [
    { kind: "processing", label: "Utuh", value: null, extra_price: 0, sort_order: 0 },
    { kind: "processing", label: "Buang kepala", value: null, extra_price: 8000, sort_order: 1 },
    { kind: "processing", label: "Kupas (sisakan ekor)", value: null, extra_price: 15000, sort_order: 2 },
  ],
  ikan: [
    { kind: "processing", label: "Utuh", value: null, extra_price: 0, sort_order: 0 },
    { kind: "processing", label: "Dibersihkan (siangi)", value: null, extra_price: 3000, sort_order: 1 },
    { kind: "processing", label: "Potong steak", value: null, extra_price: 5000, sort_order: 2 },
  ],
  cumi: [
    { kind: "processing", label: "Utuh", value: null, extra_price: 0, sort_order: 0 },
    { kind: "processing", label: "Dibersihkan", value: null, extra_price: 5000, sort_order: 1 },
    { kind: "processing", label: "Potong ring", value: null, extra_price: 8000, sort_order: 2 },
  ],
  kepiting: [
    { kind: "processing", label: "Utuh", value: null, extra_price: 0, sort_order: 0 },
    { kind: "processing", label: "Dibersihkan & dipotong", value: null, extra_price: 5000, sort_order: 1 },
  ],
  kerang: [
    { kind: "processing", label: "Utuh", value: null, extra_price: 0, sort_order: 0 },
    { kind: "processing", label: "Dicuci bersih", value: null, extra_price: 3000, sort_order: 1 },
  ],
};

const WEIGHTS = [0.5, 1, 2, 5];

function procFor(category) {
  if (category === "udang") return PROC.udang;
  if (category === "cumi") return PROC.cumi;
  if (category === "kepiting") return PROC.kepiting;
  if (category === "kerang") return PROC.kerang;
  return PROC.ikan;
}

async function main() {
  console.log("• Pastikan kategori siap…");
  const cats = check(await db.from("categories").select("id, slug, sort_order"), "categories");
  const catMap = new Map(cats.map((c) => [c.slug, c.id]));

  if (!catMap.has("air-tawar")) {
    const maxSort = Math.max(0, ...cats.map((c) => c.sort_order));
    const row = check(
      await db
        .from("categories")
        .insert({
          name: "Ikan Air Tawar",
          slug: "air-tawar",
          description: "Gurame, nila, patin, bawal tawar, gabus",
          icon: "fish",
          image_url: IMG.ikan[0],
          sort_order: maxSort + 1,
          is_active: true,
        })
        .select("id, slug")
        .single(),
      "insert kategori air-tawar",
    );
    catMap.set(row.slug, row.id);
    console.log("  + kategori air-tawar");
  }

  const existing = check(await db.from("products").select("slug, sort_order"), "products");
  const existingSlugs = new Set(existing.map((p) => p.slug));
  let sort = Math.max(0, ...existing.map((p) => p.sort_order)) + 1;

  const toInsert = NEW_PRODUCTS.filter((p) => !existingSlugs.has(p.slug));
  console.log(`• Insert ${toInsert.length} produk baru (skip ${NEW_PRODUCTS.length - toInsert.length} yang sudah ada)…`);

  let ok = 0;
  for (const p of toInsert) {
    const categoryId = catMap.get(p.category);
    if (!categoryId) throw new Error(`Kategori tidak ditemukan: ${p.category}`);

    const row = check(
      await db
        .from("products")
        .insert({
          category_id: categoryId,
          name: p.name,
          slug: p.slug,
          type: p.type ?? "fresh",
          size_label: p.size,
          short_description: p.short,
          description: `${p.short} Harga per kg sesuai size tertera — update dari lapak TPI Muara Angke (17 Nov 2026).`,
          show_price: true,
          price_per_kg: p.price,
          min_order_kg: p.minOrder ?? 0.5,
          stock_status: "available",
          badges: p.badges ?? [],
          is_featured: false,
          is_active: true,
          sort_order: sort++,
          sold_count: 0,
        })
        .select("id, slug")
        .single(),
      `produk ${p.slug}`,
    );

    check(
      await db.from("product_images").insert(
        p.img.map((url, i) => ({
          product_id: row.id,
          url,
          path: url.replace(/^.*\/media\//, ""),
          sort_order: i,
        })),
      ),
      `gambar ${p.slug}`,
    );

    const options = [
      ...WEIGHTS.map((w, i) => ({
        product_id: row.id,
        kind: "weight",
        label: `${w} kg`,
        value: w,
        extra_price: 0,
        sort_order: i,
      })),
      ...procFor(p.category).map((o) => ({ ...o, product_id: row.id })),
    ];
    check(await db.from("product_options").insert(options), `opsi ${p.slug}`);
    ok++;
    process.stdout.write(`  + ${p.slug}\n`);
  }

  console.log(`✓ Selesai. ${ok} produk ditambahkan.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

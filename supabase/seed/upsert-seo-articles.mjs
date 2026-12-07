/**
 * Upsert artikel SEO ke Supabase production (tanpa wipe data lain).
 *   node --env-file=.env upsert-seo-articles.mjs
 */
import { createClient } from "@supabase/supabase-js";
import { articles } from "./articles-seo-data.mjs";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY wajib di supabase/seed/.env");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });

function publishedAt(daysAgo) {
  return new Date(Date.now() - daysAgo * 24 * 3_600_000).toISOString();
}

const rows = articles.map((a, i) => ({
  title: a.title,
  slug: a.slug,
  excerpt: a.excerpt,
  body: a.body,
  cover_image_url: a.cover_image_url,
  category: a.category,
  author_name: a.author_name,
  published_at: publishedAt(a.daysAgo),
  seo_title: a.seo_title,
  seo_description: a.seo_description,
  is_featured: a.is_featured,
  is_active: true,
  sort_order: i + 1,
  updated_at: new Date().toISOString(),
}));

const { data, error } = await db.from("articles").upsert(rows, { onConflict: "slug" }).select("slug, title");
if (error) {
  console.error("upsert gagal:", error.message);
  process.exit(1);
}

console.log(`OK: ${data.length} artikel SEO ter-upsert`);
for (const row of data) console.log(` - ${row.slug}`);

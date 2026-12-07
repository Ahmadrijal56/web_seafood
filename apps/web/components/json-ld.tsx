import { jsonLdScript } from "@/lib/seo";

/** Embed JSON-LD aman untuk Google (escape `<`). */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />;
}

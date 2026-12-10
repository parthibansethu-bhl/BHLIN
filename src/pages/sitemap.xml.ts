import type { APIRoute } from "astro";
import subpagesData from "../data/subpages.json";
import siteData from "../data/site.json";

export const GET: APIRoute = () => {
  const urls = [
    `${siteData.domain}/`,
    `${siteData.domain}/contact`,
    ...subpagesData.map((p) => `${siteData.domain}/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};

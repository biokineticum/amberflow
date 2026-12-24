import fs from "node:fs";
import { artworks } from "../src/data/catalog.js";
import { absoluteUrl, localizePath } from "../src/seo/paths.js";

const paths = [
  "/",
  "/prace",
  "/o-artystce",
  "/kontakt",
  "/wysylka",
  "/zwroty",
  "/polityka-prywatnosci",
  ...artworks.map((work) => `/prace/${work.slug}`),
];

// Date of the build that generated the sitemap (YYYY-MM-DD).
const lastmod = new Date().toISOString().slice(0, 10);

const urls = paths.map((bare) => {
  const pl = absoluteUrl(localizePath(bare, "pl"));
  const en = absoluteUrl(localizePath(bare, "en"));
  return `  <url>
    <loc>${pl}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="pl" href="${pl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${pl}" />
  </url>
  <url>
    <loc>${en}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="pl" href="${pl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${pl}" />
  </url>`;
}).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

fs.writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
const robots = `User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
fs.writeFileSync(new URL("../public/robots.txt", import.meta.url), robots);
console.log(`Sitemap: ${paths.length * 2} URLs`);

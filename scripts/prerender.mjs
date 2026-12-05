import fs from "node:fs";
import path from "node:path";
import { artworks } from "../src/data/catalog.js";
import { describePage, staticMain } from "../src/seo/pages.js";
import { localizePath } from "../src/seo/paths.js";

const dist = path.resolve("dist");
const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const cssAndPreload = [...shell.matchAll(/<link rel="(?:stylesheet|modulepreload)"[^>]*>/g)].map((match) => match[0]).join("\n");
const moduleScripts = [...shell.matchAll(/<script type="module"[^>]*><\/script>/g)].map((match) => match[0]).join("\n");
const inlineScripts = [...shell.matchAll(/<script(?![^>]*type="module")[\s\S]*?<\/script>/g)].map((match) => match[0]).join("\n");

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pageHtml(lang, meta, body) {
  const bare = meta.noindex ? "/" : meta.path;
  const pl = `https://amberflow.vercel.app${localizePath(bare, "pl") === "/" ? "/" : localizePath(bare, "pl")}`;
  const en = `https://amberflow.vercel.app${localizePath(bare, "en")}`;
  const canonical = meta.noindex
    ? "https://amberflow.vercel.app/404"
    : `https://amberflow.vercel.app${localizePath(meta.path, lang) === "/" ? "/" : localizePath(meta.path, lang)}`;
  const preload = meta.preload
    ? `<link rel="preload" as="image" href="${meta.preload}" type="image/avif" fetchpriority="high" />`
    : "";
  return `<!doctype html>
<html lang="${lang === "en" ? "en" : "pl"}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(meta.title)}</title>
    <meta name="description" content="${esc(meta.description)}" />
    <meta name="author" content="Weronika Ambrożkiewicz-Mosler" />
    <meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow"}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="pl" href="${pl}" />
    <link rel="alternate" hreflang="en" href="${en}" />
    <link rel="alternate" hreflang="x-default" href="${pl}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="AmberFlow" />
    <meta property="og:locale" content="${lang === "en" ? "en_US" : "pl_PL"}" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${meta.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    <meta name="twitter:image" content="${meta.image}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    ${preload}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Outfit:wght@300;400;500&display=swap" rel="stylesheet" />
    ${cssAndPreload}
    ${inlineScripts}
    <script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>
  </head>
  <body>
    <div id="root">${body}</div>
    ${moduleScripts}
  </body>
</html>
`;
}

const jobs = [
  { page: "home", lang: "pl", file: "index.html" },
  { page: "home", lang: "en", file: "en/index.html" },
  { page: "gallery", lang: "pl", file: "prace/index.html" },
  { page: "gallery", lang: "en", file: "en/prace/index.html" },
  { page: "about", lang: "pl", file: "o-artystce/index.html" },
  { page: "about", lang: "en", file: "en/o-artystce/index.html" },
  { page: "contact", lang: "pl", file: "kontakt/index.html" },
  { page: "contact", lang: "en", file: "en/kontakt/index.html" },
  { page: "notfound", lang: "pl", file: "404.html" },
];

for (const work of artworks) {
  jobs.push({ page: "artwork", lang: "pl", work, file: `prace/${work.slug}/index.html` });
  jobs.push({ page: "artwork", lang: "en", work, file: `en/prace/${work.slug}/index.html` });
}

for (const job of jobs) {
  const meta = describePage({ page: job.page, lang: job.lang, work: job.work });
  const body = staticMain({ page: job.page, lang: job.lang, work: job.work });
  const target = path.join(dist, job.file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, pageHtml(job.lang, meta, body));
}

console.log(`Prerendered ${jobs.length} routes.`);

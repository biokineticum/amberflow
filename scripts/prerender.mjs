import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { artworks } from "../src/data/catalog.js";
import { describePage } from "../src/seo/pages.js";
import { absoluteUrl, localizePath, SITE_URL } from "../src/seo/paths.js";

const dist = path.resolve("dist");
const shell = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (shell.includes("amberflow.vercel.app") || shell.includes("__SITE_URL__")) {
  throw new Error("Vite index.html still has the old origin or an unreplaced __SITE_URL__ token");
}
if (!shell.includes(`${SITE_URL}/`)) {
  throw new Error(`Vite index.html is missing the canonical origin ${SITE_URL}`);
}
const cssAndPreload = [...shell.matchAll(/<link rel="(?:stylesheet|modulepreload)"[^>]*>/g)]
  .map((match) => match[0])
  .join("\n    ");
const moduleScripts = [...shell.matchAll(/<script type="module"[^>]*><\/script>/g)]
  .map((match) => match[0])
  .join("\n    ");

const serverEntry = path.resolve(".ssr/entry-server.js");
if (!fs.existsSync(serverEntry)) {
  const found = fs.existsSync(".ssr") ? fs.readdirSync(".ssr").join(", ") : "(missing)";
  throw new Error(`SSR bundle not found at ${serverEntry}. .ssr contains: ${found}`);
}
const { render } = await import(pathToFileURL(serverEntry).href);

function normalizeAttrs(html) {
  return html
    .replaceAll(" srcSet=", " srcset=")
    .replaceAll(" fetchPriority=", " fetchpriority=")
    .replaceAll(" imageSrcSet=", " imagesrcset=")
    .replaceAll(" imageSizes=", " imagesizes=");
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function preloadTag(preload) {
  if (!preload) return "";
  return `<link rel="preload" as="image" href="${esc(preload.href)}" imagesrcset="${esc(preload.srcSet)}" imagesizes="${esc(preload.sizes)}" type="${esc(preload.type || "image/avif")}" fetchpriority="high" data-seo="lcp" />`;
}

function pageHtml(lang, meta, body) {
  const bare = meta.noindex ? "/" : meta.path;
  const pl = absoluteUrl(localizePath(bare, "pl"));
  const en = absoluteUrl(localizePath(bare, "en"));
  const canonical = meta.noindex
    ? absoluteUrl("/404")
    : absoluteUrl(localizePath(meta.path, lang));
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
    ${preloadTag(meta.preload)}
    ${cssAndPreload}
    <script type="application/ld+json" id="ld-json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>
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
  { page: "shipping", lang: "pl", file: "wysylka/index.html" },
  { page: "shipping", lang: "en", file: "en/wysylka/index.html" },
  { page: "returns", lang: "pl", file: "zwroty/index.html" },
  { page: "returns", lang: "en", file: "en/zwroty/index.html" },
  { page: "privacy", lang: "pl", file: "polityka-prywatnosci/index.html" },
  { page: "privacy", lang: "en", file: "en/polityka-prywatnosci/index.html" },
  { page: "notfound", lang: "pl", file: "404.html" },
];

for (const work of artworks) {
  jobs.push({ page: "artwork", lang: "pl", work, file: `prace/${work.slug}/index.html` });
  jobs.push({ page: "artwork", lang: "en", work, file: `en/prace/${work.slug}/index.html` });
}

for (const job of jobs) {
  const meta = describePage({ page: job.page, lang: job.lang, work: job.work });
  const url = meta.noindex ? "/404" : localizePath(meta.path, job.lang);
  const body = normalizeAttrs(render(url));
  const target = path.join(dist, job.file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, pageHtml(job.lang, meta, body));
}

assertPrerender();
fs.rmSync(path.resolve(".ssr"), { recursive: true, force: true });
console.log(`Prerendered ${jobs.length} routes.`);

function assertPrerender() {
  const read = (file) => fs.readFileSync(path.join(dist, file), "utf8");
  const home = read("index.html");
  const about = read("o-artystce/index.html");
  const art = read("prace/birth-of-a-galaxy/index.html");
  const artEn = read("en/prace/birth-of-a-galaxy/index.html");
  const shipping = read("wysylka/index.html");
  const returns = read("zwroty/index.html");
  const privacy = read("polityka-prywatnosci/index.html");
  const gallery = read("prace/index.html");
  const sitemap = read("sitemap.xml");
  const robots = read("robots.txt");

  const fail = (message) => {
    throw new Error(`Prerender check failed: ${message}`);
  };

  const textFiles = [];
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (/\.(html|js|css|xml|txt|svg|json)$/.test(name)) textFiles.push(full);
    }
  };
  walk(dist);
  for (const file of textFiles) {
    const text = fs.readFileSync(file, "utf8");
    if (text.includes("amberflow.vercel.app") || text.includes("__SITE_URL__")) {
      fail(`old origin in ${path.relative(dist, file)}`);
    }
    if (text.includes("AW-980990648") || text.includes("fKYgCOTIl64c")) {
      fail(`Google Ads tag in ${path.relative(dist, file)}`);
    }
    if (file.endsWith(".html")) {
      if (/tiktok/i.test(text)) fail(`TikTok link in ${path.relative(dist, file)}`);
      if (text.includes("Paderewskiego 14")) fail(`old address in ${path.relative(dist, file)}`);
      if (text.includes("fonts.googleapis.com") || text.includes("fonts.gstatic.com")) {
        fail(`Google Fonts in ${path.relative(dist, file)}`);
      }
      if (text.includes("googletagmanager.com")) {
        fail(`analytics script in HTML ${path.relative(dist, file)}`);
      }
    }
  }

  if (!home.includes(`<link rel="canonical" href="${SITE_URL}/" />`)) fail("homepage canonical origin");
  if (!home.includes(`<link rel="alternate" hreflang="pl" href="${SITE_URL}/" />`)) fail("homepage hreflang pl");
  if (!home.includes(`<link rel="alternate" hreflang="en" href="${SITE_URL}/en" />`)) fail("homepage hreflang en");
  if (!home.includes(`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`)) fail("homepage hreflang x-default");
  if (!home.includes(`<meta property="og:url" content="${SITE_URL}/" />`)) fail("homepage og:url");
  if (!home.includes(`<meta property="og:image" content="${SITE_URL}/`)) fail("homepage og:image");
  if (!home.includes(`<meta name="twitter:image" content="${SITE_URL}/`)) fail("homepage twitter:image");
  if (!sitemap.includes(`${SITE_URL}/`)) fail("sitemap origin");
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("robots sitemap origin");
  assertSiteUrls(jsonLd(home), fail);

  if ((home.match(/<img\b/g) || []).length < 2) fail("homepage is missing artwork images");
  if (!home.includes("Birth of a Galaxy")) fail("homepage is missing the hero title");
  if (!home.includes("15/1") || !home.includes("32-626")) fail("homepage is missing the studio address");
  if (!about.includes("Pankiewicza") || !about.includes("doktoratu")) fail("about page is missing the bio");
  if (!art.includes("<img ")) fail("artwork page is missing the image");
  if (!art.includes("Birth of a Galaxy")) fail("artwork page is missing the title");
  if ((gallery.match(/<img\b/g) || []).length < 10) fail("gallery is missing the artwork list images");

  const plGraph = jsonLd(art);
  const enGraph = jsonLd(artEn);
  assertProduct(plGraph, "PLN", fail);
  assertProduct(enGraph, "USD", fail);
  assertPerson(plGraph, "/o-artystce", fail);
  assertPerson(enGraph, "/en/o-artystce", fail);
  assertSiteUrls(plGraph, fail);
  assertSiteUrls(enGraph, fail);

  if (!shipping.includes("ubezpiecz")) fail("shipping page copy");
  if (!returns.includes("14")) fail("returns page copy");
  if (!privacy.includes("amberflow@proton.me")) fail("privacy page copy");
  for (const pathName of ["/wysylka", "/zwroty", "/polityka-prywatnosci"]) {
    if (!sitemap.includes(pathName)) fail(`sitemap missing ${pathName}`);
  }
}

function jsonLd(html) {
  const match = html.match(/<script type="application\/ld\+json" id="ld-json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error("Prerender check failed: missing JSON-LD");
  return JSON.parse(match[1]);
}

function walkNodes(node, visit) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    node.forEach((item) => walkNodes(item, visit));
    return;
  }
  visit(node);
  for (const value of Object.values(node)) walkNodes(value, visit);
}

function assertProduct(graph, currency, fail) {
  let found = false;
  walkNodes(graph, (node) => {
    if (node["@type"] !== "Product") return;
    found = true;
    const offer = node.offers;
    if (!offer || offer.priceCurrency !== currency) fail(`Product offer currency should be ${currency}`);
    if (!offer.availability || !offer.image) fail("Product offer is missing availability or image");
    if (!String(offer.url || "").startsWith(`${SITE_URL}/`)) fail("Product offer url origin");
    if (!String(offer.image || "").startsWith(`${SITE_URL}/`)) fail("Product offer image origin");
    if (!String(node.image || "").startsWith(`${SITE_URL}/`)) fail("Product image origin");
  });
  if (!found) fail("missing Product");
}

function assertSiteUrls(graph, fail) {
  const externalUrl = /^https:\/\/(schema\.org(?:\/|$)|www\.artmajeur\.com\/|www\.artfinder\.com\/|www\.instagram\.com\/)/;
  walkNodes(graph, (node) => {
    for (const [key, value] of Object.entries(node)) {
      if (typeof value !== "string" || !value.startsWith("http")) continue;
      if (value.includes("amberflow.vercel.app")) fail(`old origin in JSON-LD ${key}`);
      if (externalUrl.test(value)) continue;
      if (value !== SITE_URL && !value.startsWith(`${SITE_URL}/`)) {
        fail(`JSON-LD ${key} is outside ${SITE_URL}: ${value}`);
      }
    }
  });
}

function assertPerson(graph, artistPath, fail) {
  let found = false;
  walkNodes(graph, (node) => {
    if (node["@type"] !== "Person") return;
    found = true;
    if (!String(node.url || "").startsWith(`${SITE_URL}/`)) fail(`Person.url should use ${SITE_URL}`);
    if (!String(node.url || "").endsWith(artistPath)) fail(`Person.url should end with ${artistPath}`);
    const same = node.sameAs || [];
    if (!same.some((url) => String(url).includes("artmajeur.com"))) fail("Person.sameAs should include ArtMajeur");
    if (!same.some((url) => String(url).includes("artfinder.com"))) fail("Person.sameAs should include Artfinder");
    if (same.some((url) => /tiktok/i.test(String(url)))) fail("Person.sameAs still includes TikTok");
  });
  if (!found) fail("missing Person");
}

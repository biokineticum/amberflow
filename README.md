# AmberFlow

Gallery site for paintings by **Weronika Ambrożkiewicz-Mosler** (Jawiszowice) — a storefront for originals, not a workshop.

Live: [www.amberflow.pl](https://www.amberflow.pl)

## Stack

- React 19, Vite, React Router, Tailwind CSS 4, Vercel Analytics

## Install & run

```bash
git clone https://github.com/biokineticum/amberflow.git
cd amberflow
npm install
npm run dev
```

Build / preview:

```bash
npm run build
npm run preview
```

## Catalogue

Artwork facts live in `src/data/catalog.js` (titles, year, medium, size, USD price, availability, the artist’s description). Images are in `public/images/artworks/`.

To add a painting: append an object to `artworks` and put the file at the `image` path. Leave `priceUsd` as `null` when the price is unknown — the site then says “zapytaj o cenę”. Do not invent prices.

Prices in USD and PLN were taken from ArtMajeur on 17 December 2026 and include shipping. The site shows both amounts exactly as ArtMajeur shows them, without converting or rounding, so the prices match ArtMajeur. The final price is confirmed on enquiry.

`npm run build` also writes `public/sitemap.xml` and `public/robots.txt`, WebP and AVIF copies of the paintings, and prerendered HTML for every route. Vercel runs that same build (`vercel.json`) and serves the files as they are: a known path such as `/prace/birth-of-a-galaxy` is the prerendered page, and an unknown path returns `404.html`. There is no rewrite of every URL to `index.html`.

Canonical, hreflang, Open Graph, Twitter, sitemap, robots and schema.org URLs all use one origin: `VITE_SITE_URL`, default `https://www.amberflow.pl`. `vercel.json` sends a 308 from `amberflow.vercel.app` to the same path on that origin, and only when the request host is the Vercel domain.

## Author

**Dariusz Mosler** (Biokineticum)

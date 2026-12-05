# AmberFlow

Gallery site for paintings by **Weronika Ambrożkiewicz-Mosler** (Jawiszowice) — a storefront for originals, not a workshop.

Live: [amberflow.vercel.app](https://amberflow.vercel.app)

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

Prices in USD were taken from ArtMajeur on 5 December 2026 and include shipping. The site also shows an approximate złoty amount using the NBP table A mid rate stored in `src/data/exchange.js` (refreshed from the NBP API at build time when the API answers). The złoty figure is rounded to 10 PLN. The final price is confirmed on enquiry.

`npm run build` also writes `public/sitemap.xml`, WebP and AVIF copies of the paintings, and prerendered HTML for every route so artwork pages are crawlable without a client-side router rewrite.

## Author

**Dariusz Mosler** (Biokineticum)

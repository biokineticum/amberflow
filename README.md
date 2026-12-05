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

Prices were taken from ArtMajeur on 5 December 2026 and include shipping, in USD. They move with the platform’s exchange rate.

## Author

**Dariusz Mosler** (Biokineticum)

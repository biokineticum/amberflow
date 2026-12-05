import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { imageSize } from "../src/data/imageSize.js";
import { RESPONSIVE_WIDTHS } from "../src/data/imageSources.js";

const dir = path.resolve("public/images/artworks");
const files = fs.readdirSync(dir).filter((name) => name.endsWith(".jpg"));

async function writePair(jpg, webp, avif, width, sourceTime) {
  const fresh = (file) => fs.existsSync(file) && fs.statSync(file).mtimeMs >= sourceTime;
  if (!fresh(webp)) {
    let pipeline = sharp(jpg);
    if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
    await pipeline.webp({ quality: 76 }).toFile(webp);
  }
  if (!fresh(avif)) {
    let pipeline = sharp(jpg);
    if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
    await pipeline.avif({ quality: 48 }).toFile(avif);
  }
}

for (const name of files) {
  const jpg = path.join(dir, name);
  const id = name.slice(0, -4);
  const base = jpg.slice(0, -4);
  const sourceTime = fs.statSync(jpg).mtimeMs;
  const [fullWidth] = imageSize[id] || [];
  await writePair(jpg, `${base}.webp`, `${base}.avif`, null, sourceTime);
  for (const width of RESPONSIVE_WIDTHS) {
    if (fullWidth && width >= fullWidth) continue;
    await writePair(jpg, `${base}-${width}.webp`, `${base}-${width}.avif`, width, sourceTime);
  }
}

console.log(`Optimized ${files.length} paintings (WebP, AVIF, and ${RESPONSIVE_WIDTHS.join("/")} widths).`);

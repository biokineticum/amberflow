import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images/artworks");
const files = fs.readdirSync(dir).filter((name) => name.endsWith(".jpg"));

for (const name of files) {
  const jpg = path.join(dir, name);
  const base = jpg.slice(0, -4);
  const webp = `${base}.webp`;
  const avif = `${base}.avif`;
  const sourceTime = fs.statSync(jpg).mtimeMs;
  if (!fs.existsSync(webp) || fs.statSync(webp).mtimeMs < sourceTime) {
    await sharp(jpg).webp({ quality: 76 }).toFile(webp);
  }
  if (!fs.existsSync(avif) || fs.statSync(avif).mtimeMs < sourceTime) {
    await sharp(jpg).avif({ quality: 48 }).toFile(avif);
  }
}

console.log(`Optimized ${files.length} paintings to WebP and AVIF.`);

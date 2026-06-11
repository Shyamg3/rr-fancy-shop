import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = path.resolve("public/images");
const OUTPUT = path.resolve("public/images/opt");
const MAX_WIDTH = 1600;
const QUALITY = 82;

const files = (await fs.readdir(SOURCE)).filter(
  (file) =>
    /\.jpe?g$/i.test(file) &&
    !file.toLowerCase().includes("copy") &&
    file !== "opt",
);

await fs.mkdir(OUTPUT, { recursive: true });

for (const file of files) {
  const input = path.join(SOURCE, file);
  const base = path.parse(file).name;
  const output = path.join(OUTPUT, `${base}.webp`);

  await sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 4 })
    .toFile(output);

  const { size: originalSize } = await fs.stat(input);
  const { size: optimizedSize } = await fs.stat(output);
  console.log(
    `${file} → opt/${base}.webp (${(originalSize / 1024 / 1024).toFixed(1)}MB → ${(optimizedSize / 1024).toFixed(0)}KB)`,
  );
}

console.log(`Optimized ${files.length} images.`);

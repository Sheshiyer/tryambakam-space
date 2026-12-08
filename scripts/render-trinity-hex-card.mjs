/**
 * Rebuild public/og/trinity-hex-card.jpg from the approved mark.
 *
 *   npm run render:og-card
 *
 * The mark is public/logo/trinity-hex.jpg. Near-black background pixels are
 * dropped so the photo sits on Void Black #070B1D. The wordmark is Panchang
 * 600 (scripts/fonts/Panchang-600.ttf, the Fontshare file the site already
 * loads). The second line is copied from the meta description in index.html.
 * The background is Void Black, not parchment.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const WIDTH = 1200;
const HEIGHT = 630;
const VOID = "#070B1D";
const TYPE = "#F0EDE3";
const GOLD = "#C5A017";
const LINE = "17 public engines of self-integration.";

const fontPath = resolve(ROOT, "scripts/fonts/Panchang-600.ttf");
readFileSync(fontPath);
const fontHref = fontPath.split("\\").join("/");

const mark = await sharp(resolve(ROOT, "public/logo/trinity-hex.jpg"))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const pixels = mark.data;
for (let i = 0; i < pixels.length; i += 4) {
  if (pixels[i] < 18 && pixels[i + 1] < 18 && pixels[i + 2] < 18) pixels[i + 3] = 0;
}

const markPng = await sharp(pixels, {
  raw: { width: mark.info.width, height: mark.info.height, channels: 4 },
})
  .resize({ height: 520, fit: "inside" })
  .png()
  .toBuffer();

const textSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="630">
  <defs>
    <style>
      @font-face {
        font-family: "Panchang";
        src: url("file://${fontHref}") format("truetype");
        font-weight: 600;
        font-style: normal;
      }
      .word { font-family: "Panchang", sans-serif; font-weight: 600; font-size: 68px; fill: ${TYPE}; letter-spacing: -0.5px; }
      .line { font-family: "Panchang", sans-serif; font-weight: 600; font-size: 22px; fill: ${GOLD}; }
    </style>
  </defs>
  <text class="word" x="0" y="250">TRYAMBAKAM</text>
  <text class="word" x="0" y="330">NOESIS</text>
  <rect x="0" y="358" width="72" height="2" fill="${GOLD}" />
  <text class="line" x="0" y="404">${LINE}</text>
</svg>`;

const textPng = await sharp(Buffer.from(textSvg)).png().toBuffer();

const card = await sharp({
  create: { width: WIDTH, height: HEIGHT, channels: 4, background: VOID },
})
  .composite([
    { input: markPng, left: 48, top: 55 },
    { input: textPng, left: 560, top: 0 },
  ])
  .jpeg({ quality: 80, mozjpeg: true })
  .toBuffer();

const out = resolve(ROOT, "public/og/trinity-hex-card.jpg");
await sharp(card).toFile(out);
const meta = await sharp(card).metadata();
console.log(`${out} ${meta.width}x${meta.height} ${card.length} bytes`);
if (meta.width !== WIDTH || meta.height !== HEIGHT) {
  throw new Error(`expected ${WIDTH}x${HEIGHT}, got ${meta.width}x${meta.height}`);
}
if (card.length > 300 * 1024) {
  console.warn(`card is ${card.length} bytes, above the 300 KB target`);
}

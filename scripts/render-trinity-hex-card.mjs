/**
 * Rebuild public/og/trinity-hex-card.jpg from the approved mark.
 *
 *   npm run render:og-card
 *
 * The mark is public/logo/trinity-hex.jpg. Near-black background pixels are
 * dropped so the photo sits on Void Black #070B1D. Wordmark and tagline are
 * Panchang 600 outlines from scripts/fonts/Panchang-600.ttf (the Fontshare
 * file the site already loads). Glyphs are converted to SVG paths with
 * opentype.js because sharp's SVG renderer ignores @font-face file URLs.
 * The tagline is copied from the meta description in index.html.
 * The background is Void Black, not parchment.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const WIDTH = 1200;
const HEIGHT = 630;
const VOID = "#070B1D";
const TYPE = "#F0EDE3";
const GOLD = "#C5A017";
const LINE = "17 public engines of self-integration.";
const WORD_A = "TRYAMBAKAM";
const WORD_B = "NOESIS";

const fontPath = resolve(ROOT, "scripts/fonts/Panchang-600.ttf");

function loadPanchang(path) {
  const bytes = readFileSync(path);
  if (bytes.length < 1000) {
    throw new Error(`${path} is not a loaded font file (${bytes.length} bytes)`);
  }
  let font;
  try {
    font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  } catch (error) {
    throw new Error(`${path} did not parse as a font: ${error.message}`);
  }
  const family = font.getEnglishName("fontFamily") || "";
  if (!/panchang/i.test(family)) {
    throw new Error(`expected Panchang, parsed "${family}" from ${path}`);
  }
  const em = font.unitsPerEm;
  const m = font.charToGlyph("M");
  if (!m || m.name === ".notdef" || !m.path || m.path.commands.length === 0) {
    throw new Error("Panchang M has no outline; font outlines were not loaded");
  }
  // Panchang 600 is a wide display face: M is about 1.4em. A substituted
  // narrow sans would fail this.
  if (m.advanceWidth / em < 1.2) {
    throw new Error(`loaded face is not wide Panchang (M advance ${m.advanceWidth}/${em})`);
  }
  return font;
}

function assertGlyphs(font, text) {
  for (const ch of text) {
    if (ch === " ") continue;
    const glyph = font.charToGlyph(ch);
    if (!glyph || glyph.name === ".notdef" || !glyph.path || glyph.path.commands.length === 0) {
      throw new Error(`Panchang has no loaded outline for "${ch}"`);
    }
  }
}

function textToPath(font, text, x, y, fontSize, fill) {
  assertGlyphs(font, text);
  const path = font.getPath(text, x, y, fontSize);
  const d = path.toPathData(2);
  const box = path.getBoundingBox();
  if (!d || !Number.isFinite(box.x1) || box.x2 - box.x1 < fontSize * 0.5) {
    throw new Error(`Panchang path for "${text}" was empty`);
  }
  return { d, box, width: font.getAdvanceWidth(text, fontSize) };
}

const font = loadPanchang(fontPath);

const mark = await sharp(resolve(ROOT, "public/logo/trinity-hex.jpg"))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const pixels = mark.data;
for (let i = 0; i < pixels.length; i += 4) {
  if (pixels[i] < 18 && pixels[i + 1] < 18 && pixels[i + 2] < 18) pixels[i + 3] = 0;
}

const markHeight = 500;
const markPng = await sharp(pixels, {
  raw: { width: mark.info.width, height: mark.info.height, channels: 4 },
})
  .resize({ height: markHeight, fit: "inside" })
  .png()
  .toBuffer();
const markMeta = await sharp(markPng).metadata();

const marginLeft = 28;
const marginRight = 48;
const gap = 36;
const textX = marginLeft + markMeta.width + gap;
const maxText = WIDTH - marginRight - textX;
if (maxText < 360) throw new Error(`text column is only ${maxText}px`);

let wordSize = 72;
while (wordSize > 28 && font.getAdvanceWidth(WORD_A, wordSize) > maxText) wordSize -= 1;
const wordWidth = font.getAdvanceWidth(WORD_A, wordSize);
if (wordWidth > maxText) {
  throw new Error(`TRYAMBAKAM at ${wordSize}px is ${Math.round(wordWidth)}px, wider than ${maxText}px`);
}

let lineSize = 22;
while (lineSize > 14 && font.getAdvanceWidth(LINE, lineSize) > maxText) lineSize -= 1;

const lineGap = Math.round(wordSize * 0.92);
const ruleGap = Math.round(wordSize * 0.38);
const blockHeight = lineGap + ruleGap + lineSize;
const textTop = Math.round((HEIGHT - blockHeight) / 2);
const baselineA = textTop + Math.round(wordSize * 0.78);
const baselineB = baselineA + lineGap;
const ruleY = baselineB + Math.round(wordSize * 0.22);
const baselineLine = ruleY + lineSize + 10;

const wordA = textToPath(font, WORD_A, textX, baselineA, wordSize, TYPE);
const wordB = textToPath(font, WORD_B, textX, baselineB, wordSize, TYPE);
const line = textToPath(font, LINE, textX, baselineLine, lineSize, GOLD);

if (wordA.box.x2 > WIDTH - marginRight + 1 || line.box.x2 > WIDTH - marginRight + 1) {
  throw new Error("Panchang text overflows the card");
}

const textSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <path fill="${TYPE}" d="${wordA.d}" />
  <path fill="${TYPE}" d="${wordB.d}" />
  <rect x="${textX}" y="${ruleY}" width="72" height="2" fill="${GOLD}" />
  <path fill="${GOLD}" d="${line.d}" />
</svg>`;

const textPng = await sharp(Buffer.from(textSvg)).png().toBuffer();
const markTop = Math.round((HEIGHT - markMeta.height) / 2);

const card = await sharp({
  create: { width: WIDTH, height: HEIGHT, channels: 4, background: VOID },
})
  .composite([
    { input: markPng, left: marginLeft, top: markTop },
    { input: textPng, left: 0, top: 0 },
  ])
  .jpeg({ quality: 80, mozjpeg: true })
  .toBuffer();

const out = resolve(ROOT, "public/og/trinity-hex-card.jpg");
await sharp(card).toFile(out);
const meta = await sharp(out).metadata();
const bytes = (await sharp(out).toBuffer()).length;
console.log(
  `${out} ${meta.width}x${meta.height} ${bytes} bytes; Panchang ${wordSize}px wordmark, ${lineSize}px tagline`,
);
if (meta.width !== WIDTH || meta.height !== HEIGHT) {
  throw new Error(`expected ${WIDTH}x${HEIGHT}, got ${meta.width}x${meta.height}`);
}
if (bytes > 300 * 1024) {
  throw new Error(`card is ${bytes} bytes, above the 300 KB target`);
}

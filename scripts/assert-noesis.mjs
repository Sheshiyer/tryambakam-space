/**
 * Guard for the static Noesis lexicon. Runs after `prerender-noesis.mjs`.
 *
 * Fails the build if a lexicon page is missing, loses its self-canonical, goes
 * thin, drifts from `src/data/frameworks.ts`, states an engine count, or if a
 * moved brand image no longer matches an engine.
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const DATA = join(ROOT, "node_modules/.tmp/tryambakam-noesis/data.mjs");
const { NOESIS_ORIGIN, LEXICON_PATH, frameworks, termPath } = await import(pathToFileURL(DATA));

const failures = [];
const fail = (message) => failures.push(message);
const bodyOf = (html) => html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const words = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;
const graphOf = (html, where) => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) {
    fail(`${where} has no JSON-LD block`);
    return [];
  }
  try {
    return JSON.parse(match[1])["@graph"] ?? [];
  } catch (error) {
    fail(`${where} JSON-LD is not valid JSON: ${error.message}`);
    return [];
  }
};

// 1) The sitemap lists the lexicon and every term, and nothing that does not exist.
const sitemap = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const expected = [LEXICON_PATH, ...frameworks.map((term) => termPath(term.slug))];
for (const path of expected) {
  if (!locs.includes(`${NOESIS_ORIGIN}${path}`)) fail(`sitemap is missing ${path}`);
}

// 2) Every sitemap URL resolves to a file with a matching self-canonical.
const pages = new Map();
for (const loc of locs) {
  if (!loc.startsWith(`${NOESIS_ORIGIN}/`)) {
    fail(`sitemap URL is off-origin: ${loc}`);
    continue;
  }
  const path = loc.slice(NOESIS_ORIGIN.length);
  const file = join(DIST, path, "index.html");
  if (!existsSync(file)) {
    fail(`no file for sitemap URL ${loc}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (!html.includes(`<link rel="canonical" href="${loc}"`)) fail(`${path} is missing its self-canonical`);
  pages.set(path, html);
}

// 3) The index links to every term and carries the term set.
const index = pages.get(LEXICON_PATH) ?? "";
for (const term of frameworks) {
  if (!index.includes(`href="${termPath(term.slug)}"`)) fail(`lexicon index does not link to ${term.slug}`);
}
const indexGraph = graphOf(index, LEXICON_PATH);
const termSet = indexGraph.find((node) => node["@type"] === "DefinedTermSet");
if (!termSet) fail("lexicon index has no DefinedTermSet");
else if ((termSet.hasDefinedTerm ?? []).length !== frameworks.length) {
  fail(`DefinedTermSet lists ${(termSet.hasDefinedTerm ?? []).length} terms, expected ${frameworks.length}`);
}

// 4) Each term page: non-thin body, visible definition, schema equal to the data.
for (const term of frameworks) {
  const path = termPath(term.slug);
  const html = pages.get(path);
  if (!html) continue;
  if (words(bodyOf(html)) < 60) fail(`${path} body is thin (<60 words)`);
  if (!html.includes(`<h1>${term.title}</h1>`)) fail(`${path} is missing its term heading`);
  const defined = graphOf(html, path).find((node) => node["@type"] === "DefinedTerm");
  if (!defined) fail(`${path} has no DefinedTerm`);
  else {
    if (defined.name !== term.title) fail(`${path} DefinedTerm name differs from frameworks.ts`);
    if (defined.description !== term.body) fail(`${path} DefinedTerm description differs from frameworks.ts`);
    if (defined.url !== `${NOESIS_ORIGIN}${path}`) fail(`${path} DefinedTerm url is not its own URL`);
  }
}

// 5) Lexicon copy states no engine count and names no agent label.
for (const [path, html] of pages) {
  if (!path.startsWith(LEXICON_PATH)) continue;
  const text = bodyOf(html).replace(/<[^>]+>/g, " ");
  const count = text.match(/\b\d+\+?\s+(?:public\s+)?engines?\b/i);
  if (count) fail(`${path} states an engine count: "${count[0]}"`);
  const label = text.match(/\b(?:Aletheios|Aletheos|Pichet)\b/);
  if (label) fail(`${path} names an agent label: "${label[0]}"`);
}

// 6) Moved brand images: every poster belongs to exactly one engine and exists.
const assets = readFileSync(join(ROOT, "src/data/brand-assets.ts"), "utf8");
const engines = readFileSync(join(ROOT, "src/data/engines.ts"), "utf8");
const engineIds = new Set([...engines.matchAll(/selemeneEngineId:\s*"([^"]+)"/g)].map((match) => match[1]));
for (const [, src] of assets.matchAll(/src:\s*"(\/brand\/[^"]+)"/g)) {
  if (!existsSync(join(DIST, src))) fail(`brand image is missing from the build: ${src}`);
  const poster = src.match(/^\/brand\/engines\/(.+)\.webp$/);
  if (poster && !engineIds.has(poster[1])) fail(`engine poster matches no engine id: ${src}`);
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `assert-noesis: FAIL — ${failure}`).join("\n"));
  process.exit(1);
}

console.log(
  `assert-noesis: OK — ${locs.length} sitemap URLs resolve with self-canonicals; ${frameworks.length} terms match frameworks.ts`
);

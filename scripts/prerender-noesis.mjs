/**
 * Static Noesis lexicon.
 *
 * Runs after `vite build`. The canvas keeps its hash routing; this writes plain
 * HTML pages that need no JavaScript, so the lexicon can be crawled, cited and
 * linked:
 *
 *   dist/noesis/index.html           the lexicon, manifesto and lineage
 *   dist/noesis/<slug>/index.html    one page per term
 *   dist/sitemap.xml                 every real URL on this site
 *   dist/llms-full.txt               the same wording for language models
 *
 * Everything is read from `src/data/*`, so the pages cannot drift from the wings.
 * `scripts/assert-noesis.mjs` checks the result.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const TMP = join(ROOT, "node_modules/.tmp/tryambakam-noesis");
const TODAY = new Date().toISOString().slice(0, 10);

// ---- load the data contracts ------------------------------------------------
rmSync(TMP, { recursive: true, force: true });
const entry = join(TMP, "entry.ts");
mkdirSync(TMP, { recursive: true });
writeFileSync(
  entry,
  [
    `export * from ${JSON.stringify(join(ROOT, "src/data/frameworks.ts"))};`,
    `export * from ${JSON.stringify(join(ROOT, "src/data/lineage.ts"))};`,
    `export { sourceImages } from ${JSON.stringify(join(ROOT, "src/data/brand-assets.ts"))};`,
    `export { WINGS } from ${JSON.stringify(join(ROOT, "src/wing-page/data.ts"))};`,
  ].join("\n")
);
await build({
  entryPoints: [entry],
  outfile: join(TMP, "data.mjs"),
  bundle: true,
  format: "esm",
  platform: "node",
  logLevel: "silent",
});
const { NOESIS_ORIGIN, LEXICON_PATH, surface, frameworks, manifesto, termPath, lineage, lineageEssay, sourceImages, WINGS } =
  await import(pathToFileURL(join(TMP, "data.mjs")));

// ---- helpers ----------------------------------------------------------------
const AUTHOR = { "@type": "Person", name: "Shesh Narayan Iyer" };
const PUBLISHER = { "@type": "Organization", name: "Tryambakam Noesis", url: `${NOESIS_ORIGIN}/` };
const SET_NAME = "Tryambakam Noesis";
const SET_URL = `${NOESIS_ORIGIN}${LEXICON_PATH}`;

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
for (const term of frameworks) {
  if (!WINGS.some((wing) => wing.slug === term.wing)) {
    throw new Error(`prerender-noesis: framework "${term.slug}" points at missing wing "${term.wing}"`);
  }
}
const essayDate = new Date(`${lineageEssay.published}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const CSS = `
  :root{color-scheme:dark;--void:#070b1d;--surface:#0e1428;--text:#f0ede3;--muted:#8a9ba8;--gold:#c5a017;--line:rgba(255,255,255,.1)}
  *{box-sizing:border-box}
  body{margin:0;background:var(--void);color:var(--text);font:17px/1.65 "Satoshi",-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
  .wrap{max-width:760px;margin:0 auto;padding:40px 24px 96px}
  a{color:var(--gold);text-underline-offset:3px}
  a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
  h1,h2,h3{font-family:"Panchang","Satoshi",sans-serif;font-weight:600;line-height:1.15}
  h1{font-size:clamp(1.9rem,6vw,2.7rem);letter-spacing:-.02em;margin:.2em 0 .4em}
  h2{font-size:1.2rem;margin:2.6em 0 .7em}
  h3{font-size:1.05rem;margin:0 0 .4em}
  p{margin:.8em 0}
  nav.top{display:flex;flex-wrap:wrap;gap:6px 22px;margin-bottom:40px;font:500 .78rem/1 "SF Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
  nav.top a{display:inline-flex;align-items:center;min-height:44px;color:var(--text);text-decoration:none}
  nav.top a:hover{color:var(--gold)}
  .eyebrow,.crumbs{font:500 .74rem/1.5 "SF Mono",ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
  .crumbs a{color:var(--muted)}
  .mark{display:block;width:100%;height:auto;margin:0 0 28px;border:1px solid var(--line)}
  .lead{font-size:1.2rem;line-height:1.6;border-left:2px solid var(--gold);padding-left:18px;margin:1.2em 0}
  .card{border:1px solid var(--line);background:var(--surface);padding:20px 22px;margin:16px 0}
  .card p{margin:0;color:rgba(240,237,227,.85)}
  .card h3 a{text-decoration:none}
  .card h3 a:hover{text-decoration:underline}
  .stanza{margin:1.4em 0;font:600 .95rem/1.6 "Panchang","Satoshi",sans-serif;letter-spacing:.02em}
  .stanza p{margin:.3em 0}
  ul.plain{list-style:none;margin:0;padding:0}
  ul.lineage li{padding:14px 0;border-top:1px solid var(--line)}
  ul.lineage b{display:block}
  ul.lineage small{display:block;color:var(--muted);font:500 .74rem/1.5 "SF Mono",ui-monospace,monospace;margin-top:4px}
  ul.siblings{display:flex;flex-wrap:wrap;gap:8px 22px}
  .essay{display:block;border:1px solid rgba(197,160,23,.45);padding:18px 20px;margin:16px 0;text-decoration:none;color:var(--text)}
  .essay b{display:block;font:600 1.1rem/1.3 "Panchang","Satoshi",sans-serif;color:var(--gold);margin:6px 0}
  footer{margin-top:72px;border-top:1px solid var(--line);padding-top:22px;font-size:.9rem;color:var(--muted)}
  footer a{margin-right:20px}
`;

const topNav = `<nav class="top" aria-label="Site">
    <a href="/">Tryambakam Noesis</a>
    <a href="${LEXICON_PATH}">Lexicon</a>
    <a href="/?linear=1">Linear view</a>
  </nav>`;

const footer = `<footer>
    <p>${esc(surface.tagline)}</p>
    <p><a href="/">Enter the canvas</a><a href="${LEXICON_PATH}">The lexicon</a><a href="${esc(lineageEssay.href)}">${esc(lineageEssay.title)}</a></p>
  </footer>`;

function doc({ path, title, desc, body, schemas }) {
  const canonical = `${NOESIS_ORIGIN}${path}`;
  const graph = JSON.stringify({ "@context": "https://schema.org", "@graph": schemas });
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index,follow" />
  <meta name="theme-color" content="#070B1D" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Tryambakam Noesis" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${NOESIS_ORIGIN}/og/trinity-hex-card.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${NOESIS_ORIGIN}/og/trinity-hex-card.jpg" />
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin />
  <link href="https://api.fontshare.com/v2/css?f[]=panchang@600&amp;f[]=satoshi@400,500,700&amp;display=swap" rel="stylesheet" />
  <style>${CSS}</style>
  <script type="application/ld+json">${graph}</script>
</head>
<body>
  <div class="wrap">
  ${topNav}
  <main>
${body}
  </main>
  ${footer}
  </div>
</body>
</html>
`;
}

function writePage(path, html) {
  const dir = join(DIST, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html, "utf8");
  return path;
}

const crumbs = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${NOESIS_ORIGIN}${item.path}`,
  })),
});

const lineageHtml = `<a class="essay" href="${esc(lineageEssay.href)}">
      <span class="eyebrow">Essay · ${esc(lineageEssay.publication)} · <time datetime="${lineageEssay.published}">${essayDate}</time></span>
      <b>${esc(lineageEssay.title)}</b>
      ${esc(lineageEssay.line)}
    </a>
    <ul class="plain lineage">
${lineage
  .map(
    (entry) =>
      `      <li><b>${esc(entry.thinker)}</b>${esc(entry.contribution)}<small>${esc(entry.load)}</small></li>`
  )
  .join("\n")}
    </ul>`;

// ---- pages ------------------------------------------------------------------
function emitIndex() {
  const image = sourceImages.stainedGlassLogo;
  const body = `    <img class="mark" src="${image.src}" alt="${esc(image.alt)}" width="800" height="447" />
    <p class="eyebrow">${esc(surface.eyebrow)}</p>
    <h1>Tryambakam Noesis — The Lexicon</h1>
    <p class="lead">${esc(surface.tagline)} A coined vocabulary, defined at source.</p>

    <h2 id="terms">Terms</h2>
${frameworks
  .map(
    (term) => `    <article class="card">
      <h3><a href="${termPath(term.slug)}">${esc(term.title)}</a></h3>
      <p>${esc(term.body)}</p>
    </article>`
  )
  .join("\n")}

    <h2 id="manifesto">Manifesto</h2>
${manifesto
  .map((stanza) => `    <div class="stanza">${stanza.map((line) => `<p>${esc(line)}</p>`).join("")}</div>`)
  .join("\n")}

    <h2 id="lineage">Lineage</h2>
    <p>Where the ideas come from. The essay is the way in; the thinkers below are what it stands on.</p>
    ${lineageHtml}`;

  const schemas = [
    {
      "@type": "DefinedTermSet",
      "@id": `${SET_URL}#lexicon`,
      name: SET_NAME,
      description: surface.tagline,
      url: SET_URL,
      author: AUTHOR,
      publisher: PUBLISHER,
      hasDefinedTerm: frameworks.map((term) => ({
        "@type": "DefinedTerm",
        name: term.title,
        description: term.body,
        url: `${NOESIS_ORIGIN}${termPath(term.slug)}`,
      })),
    },
    crumbs([
      { name: "Tryambakam Noesis", path: "/" },
      { name: "Lexicon", path: LEXICON_PATH },
    ]),
  ];

  return writePage(
    LEXICON_PATH,
    doc({
      path: LEXICON_PATH,
      title: "Tryambakam Noesis — Self-Consciousness as Technology",
      desc: "The Tryambakam Noesis lexicon: self-consciousness as technology, the Kha-Ba-La triad, symbolic tools, the Quine — defined at source.",
      body,
      schemas,
    })
  );
}

function emitTerm(term) {
  const path = termPath(term.slug);
  const siblings = frameworks.filter((other) => other.slug !== term.slug);
  const question = `What is ${term.title}?`;
  const isFounding = term.slug === "self-consciousness-as-technology";
  const body = `    <p class="crumbs"><a href="/">Tryambakam Noesis</a> › <a href="${LEXICON_PATH}">Lexicon</a> › ${esc(term.title)}</p>
    <h1>${esc(term.title)}</h1>
    <p class="eyebrow">Tryambakam Noesis — a coined term, defined at source</p>
    <p class="lead">${esc(term.body)}</p>

    <h2>Where it lives</h2>
    <p>This term is worked out in the <a href="/#${term.wing}">${esc(term.wingLabel)}</a> wing of the canvas. The canvas needs WebGL; the <a href="/?linear=1#${term.wing}">linear view</a> opens the same wing without it.</p>
${
  isFounding
    ? `
    <h2 id="lineage">Lineage</h2>
    <p>Where the idea comes from. The essay is the way in; the thinkers below are what it stands on.</p>
    ${lineageHtml}
`
    : ""
}
    <h2>Related terms</h2>
    <ul class="plain siblings">
${siblings.map((other) => `      <li><a href="${termPath(other.slug)}">${esc(other.title)}</a></li>`).join("\n")}
    </ul>
    <p><a href="${LEXICON_PATH}">← The full lexicon</a></p>`;

  const schemas = [
    {
      "@type": "DefinedTerm",
      "@id": `${NOESIS_ORIGIN}${path}#term`,
      name: term.title,
      description: term.body,
      url: `${NOESIS_ORIGIN}${path}`,
      inDefinedTermSet: { "@type": "DefinedTermSet", "@id": `${SET_URL}#lexicon`, name: SET_NAME, url: SET_URL },
      creator: AUTHOR,
    },
    {
      "@type": "FAQPage",
      mainEntity: [{ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: term.body } }],
    },
    crumbs([
      { name: "Tryambakam Noesis", path: "/" },
      { name: "Lexicon", path: LEXICON_PATH },
      { name: term.title, path },
    ]),
  ];

  return writePage(
    path,
    doc({ path, title: `${term.title} — Tryambakam Noesis`, desc: term.body.slice(0, 200), body, schemas })
  );
}

function emitSitemap(paths) {
  const urls = ["/", ...paths];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${NOESIS_ORIGIN}${path}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`;
  writeFileSync(join(DIST, "sitemap.xml"), xml, "utf8");
}

function emitLlmsFull() {
  const text = [
    "# Tryambakam Noesis — full context for language models",
    "",
    `> ${surface.tagline}`,
    "",
    "Generated at build from this site's own data. Public thesis only.",
    "",
    "## The lexicon",
    "",
    surface.eyebrow,
    "",
    ...frameworks.flatMap((term) => [
      `### ${term.title}`,
      "",
      term.body,
      "",
      `Defined at: ${NOESIS_ORIGIN}${termPath(term.slug)}`,
      "",
    ]),
    "## Manifesto",
    "",
    ...manifesto.flatMap((stanza) => [stanza.join("\n"), ""]),
    "## Lineage",
    "",
    `Entry point: "${lineageEssay.title}" (${lineageEssay.publication}, ${lineageEssay.published}) — ${lineageEssay.href}`,
    "",
    ...lineage.map((entry) => `- **${entry.thinker}** — ${entry.contribution} Carried forward: ${entry.load}.`),
    "",
    "## Pages",
    "",
    `- Canvas: ${NOESIS_ORIGIN}/`,
    `- Lexicon: ${SET_URL}`,
    "",
  ].join("\n");
  writeFileSync(join(DIST, "llms-full.txt"), text, "utf8");
}

// ---- run --------------------------------------------------------------------
try {
  readFileSync(join(DIST, "index.html"));
} catch {
  throw new Error("prerender-noesis: dist/index.html not found. Run `vite build` first.");
}

const emitted = [emitIndex(), ...frameworks.map(emitTerm)];
emitSitemap(emitted);
emitLlmsFull();
console.log(`prerender-noesis: wrote ${emitted.length} pages, sitemap.xml and llms-full.txt`);
for (const path of emitted) console.log(`  ${path}`);

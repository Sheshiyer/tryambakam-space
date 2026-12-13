import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const FIXTURE_PATH = join(ROOT, "scripts/fixtures/selemene-engine-registry.json");

// Names the wing catalog sentence must include, one per pinned public id.
// The live matrix has no engine_name field. Financial Biosensor is the
// ENGINE_NAME constant in crates/engine-financial-biosensor/src/engine.rs.
const PUBLIC_ENGINE_NAMES = [
  "Panchanga",
  "Vimshottari",
  "Human Design",
  "Gene Keys",
  "Numerology",
  "Biorhythm",
  "Vedic Clock",
  "Biofield",
  "Face Reading",
  "NadaBrahman",
  "Planetary Transits",
  "Sigil Forge",
  "I-Ching",
  "Enneagram",
  "Sacred Geometry",
  "Tarot",
  "Raaga",
  "Financial Biosensor",
];

const registry = JSON.parse(readFileSync(FIXTURE_PATH, "utf8"));
const checkModules = join(ROOT, "node_modules/.tmp/tryambakam-check");
const { ENGINES } = await import(pathToFileURL(join(checkModules, "engines.mjs")));
const { PRODUCTS } = await import(pathToFileURL(join(checkModules, "products.mjs")));

const failures = [];
const expected = new Set(registry.public_engine_ids);
const actual = new Set(ENGINES.map((engine) => engine.selemeneEngineId));
const rustCount = ENGINES.filter((engine) => engine.category === "Rust Core").length;
const tsCount = ENGINES.filter((engine) => engine.category === "TS Bridge").length;
const total = registry.counts.total_engines;
const rustExpected = registry.counts.rust_engines;
const tsExpected = registry.counts.ts_engines;

if (total !== 18 || rustExpected !== 12 || tsExpected !== 6) {
  failures.push(
    `Pinned counts must be total 18, Rust 12, TypeScript 6. Found ${total} / ${rustExpected} / ${tsExpected}.`,
  );
}
if (expected.size !== total || registry.public_engine_ids.length !== total) {
  failures.push(`Pinned catalog must list ${total} public engine ids.`);
}
if (!registry.public_engine_ids.includes("financial-biosensor")) {
  failures.push("Pinned public catalog must include financial-biosensor.");
}
if (registry.supporting_capability_ids.length !== 1 || registry.supporting_capability_ids[0] !== "biofield-capture") {
  failures.push("Pinned catalog must keep only biofield-capture out of the public catalog.");
}
if (registry.supporting_capability_ids.includes("financial-biosensor")) {
  failures.push("financial-biosensor is a public engine, not a supporting id.");
}
if (PUBLIC_ENGINE_NAMES.length !== expected.size) {
  failures.push("Public engine name list must cover every pinned public id.");
}
if (actual.size !== ENGINES.length) failures.push("App catalog contains duplicate Selemene IDs.");
for (const id of expected) if (!actual.has(id)) failures.push(`App catalog is missing public engine ${id}.`);
for (const id of actual) if (!expected.has(id)) failures.push(`App catalog has an id outside the pinned public catalog: ${id}.`);
if (new Set(ENGINES.map((engine) => engine.id)).size !== ENGINES.length) {
  failures.push("App catalog contains duplicate UI IDs.");
}
const financial = ENGINES.find((engine) => engine.selemeneEngineId === "financial-biosensor");
if (!financial || financial.category !== "Rust Core" || financial.kind !== "composed-surface") {
  failures.push("financial-biosensor must be a Rust Core composed-surface catalog entry.");
}
if (rustCount !== rustExpected || tsCount !== tsExpected || ENGINES.length !== total) {
  failures.push(
    `App catalog must stay ${rustExpected} Rust engines and ${tsExpected} TypeScript lenses (${total} public engines). Found ${rustCount} / ${tsCount} / ${ENGINES.length}.`,
  );
}

const wingCopy = readFileSync(join(ROOT, "src/wing-page/data.ts"), "utf8");
const directedCount = ENGINES.filter((engine) => engine.compassDirection).length;
const compassClaim = `4 × ${directedCount} = ${directedCount * 4}`;
if (financial?.compassDirection) {
  failures.push("financial-biosensor has no compass direction, so it is outside the 4 × N product.");
}
if (directedCount !== total - 1) {
  failures.push(
    `Compass product must count catalog entries that have a direction. Found ${directedCount}; expected ${total - 1}.`,
  );
}

const requiredClaims = [
  `${total} public engines`,
  `${rustExpected} Rust engines`,
  `${tsExpected} TypeScript lenses`,
  `${total} Public`,
  compassClaim,
];

for (const claim of requiredClaims) {
  if (!wingCopy.includes(claim)) failures.push(`Wing copy is missing registry-backed claim: ${claim}`);
}

const productCount = PRODUCTS.length;
if (!wingCopy.includes(`${productCount} Products`)) {
  failures.push(`Wing copy product range must match products.ts (${productCount}).`);
}

for (const name of PUBLIC_ENGINE_NAMES) {
  if (!wingCopy.includes(name)) failures.push(`Wing copy does not name registered engine "${name}".`);
}

const staleClaims = [
  "Temporal Mapping",
  "Kosha Integration",
  "HD Gate Synthesis",
  "HRV Coherence",
  "Tattva Cycles",
  "Nakshatra Navigation",
  "Sonic Entrainment",
  "Purusha Witness",
  "Meridian Clock",
];

for (const staleClaim of staleClaims) {
  if (wingCopy.includes(staleClaim)) failures.push(`Wing copy still contains non-registry engine claim "${staleClaim}".`);
}

// Phrases Selemene contradicts. Scanned on live copy only, so a historical
// audit note can still quote the old wording.
const stalePhrases = [
  "sub-millisecond",
  "<1ms",
  "4 × 18 = 72",
  "acoustic synthesis",
  "acoustic frequency synthesis",
  "organ health",
  "pip install noesis-tui",
  "12 Products",
  "12 products",
];
const staleTokens = [/\bEDA\b/, /\bGSR\b/];

function collectLiveCopyFiles() {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|txt|json|md)$/.test(entry.name)) files.push(full);
    }
  };
  walk(join(ROOT, "src"));
  files.push(join(ROOT, "public/llms.txt"), join(ROOT, "public/openclaw-crawlable.json"), join(ROOT, "README.md"));
  return files;
}

for (const file of collectLiveCopyFiles()) {
  const text = readFileSync(file, "utf8");
  const lowered = text.toLowerCase();
  for (const phrase of stalePhrases) {
    if (lowered.includes(phrase.toLowerCase())) {
      failures.push(`Live copy ${file.slice(ROOT.length + 1)} still contains contradicted phrase "${phrase}".`);
    }
  }
  for (const token of staleTokens) {
    if (token.test(text)) {
      failures.push(`Live copy ${file.slice(ROOT.length + 1)} still contains contradicted token ${token}.`);
    }
  }
}

const llms = readFileSync(join(ROOT, "public/llms.txt"), "utf8");
if (!llms.includes(compassClaim)) failures.push(`llms.txt is missing compass claim ${compassClaim}.`);
if (!llms.includes(`${productCount} products`)) {
  failures.push(`llms.txt product count must match products.ts (${productCount}).`);
}

const openclaw = JSON.parse(readFileSync(join(ROOT, "public/openclaw-crawlable.json"), "utf8"));
const openclawEngines = openclaw?.entities?.engines ?? [];
if (!openclawEngines.some((engine) => engine.id === 18)) {
  failures.push("openclaw-crawlable.json must include E-18.");
}
if (openclawEngines.length !== total) {
  failures.push(`openclaw-crawlable.json must list ${total} engines. Found ${openclawEngines.length}.`);
}
const openclawProducts = openclaw?.entities?.products ?? [];
if (openclawProducts.length !== productCount) {
  failures.push(`openclaw-crawlable.json lists ${openclawProducts.length} products; products.ts has ${productCount}.`);
}
if (!JSON.stringify(openclaw).includes(compassClaim)) {
  failures.push(`openclaw-crawlable.json is missing compass claim ${compassClaim}.`);
}

const matrixSource = readFileSync(join(ROOT, "src/wing-page/templates/EngineMatrixTemplate.tsx"), "utf8");
if (!matrixSource.includes("engine.compassDirection")) {
  failures.push("Engine matrix compass count must be derived from entries that have a direction.");
}
if (matrixSource.includes("publicCount * 4") || matrixSource.includes("ENGINES.length * 4")) {
  failures.push("Engine matrix must not multiply the full catalog length by 4.");
}
if (matrixSource.includes("v1.0")) {
  failures.push("Engine matrix must not advertise a v1.0 the Selemene catalog does not use.");
}

const workspaceSource = readFileSync(join(ROOT, "src/wing-page/templates/WorkspaceTemplate.tsx"), "utf8");
if (!workspaceSource.includes("cargo install noesis-tui")) {
  failures.push("Workspace install command must be the Selemene-documented cargo install noesis-tui.");
}
if (!workspaceSource.includes("16 engine consultations")) {
  failures.push("Workspace consultation count must match the 16 engines noesis-tui lists.");
}

// Optional sibling readback. Never required for a standalone build.
// Matrix (18 engines, including financial-biosensor):
// SELEMENE_REGISTRY_SOURCE=../Selemene-engine/docs/baseline/engine-matrix.json
// Orchestrator ID list (18 public ids plus biofield-capture):
// SELEMENE_REGISTRY_SOURCE=../Selemene-engine/crates/noesis-orchestrator/src/lib.rs
if (process.env.SELEMENE_REGISTRY_SOURCE) {
  const sourcePath = resolve(ROOT, process.env.SELEMENE_REGISTRY_SOURCE);
  const source = readFileSync(sourcePath);
  const text = source.toString();
  let asJson = null;
  try {
    asJson = JSON.parse(text);
  } catch {
    asJson = null;
  }

  if (asJson && (Array.isArray(asJson.rust_engines) || Array.isArray(asJson.ts_engines))) {
    const digest = createHash("sha256").update(source).digest("hex");
    if (digest !== registry.source_sha256) {
      failures.push("Pinned matrix hash differs; review source changes before refreshing the fixture.");
    }
    const counts = asJson.counts ?? {};
    if (counts.total_engines !== total || counts.rust_engines !== rustExpected || counts.ts_engines !== tsExpected) {
      failures.push(
        `Sibling matrix counts ${counts.total_engines}/${counts.rust_engines}/${counts.ts_engines} do not match the pinned 18/12/6 catalog.`,
      );
    }
    const rustIds = new Set((asJson.rust_engines ?? []).map((engine) => engine.engine_id));
    const tsIds = new Set((asJson.ts_engines ?? []).map((engine) => engine.engine_id));
    const registryIds = new Set([...rustIds, ...tsIds]);
    if (rustIds.size !== rustExpected || tsIds.size !== tsExpected || registryIds.size !== total) {
      failures.push(
        `Sibling matrix lists ${rustIds.size} Rust and ${tsIds.size} TypeScript ids (${registryIds.size} unique).`,
      );
    }
    if (!rustIds.has("financial-biosensor")) {
      failures.push("Sibling matrix must list financial-biosensor among rust_engines.");
    }
    for (const id of expected) {
      if (!registryIds.has(id)) failures.push(`Sibling registry is missing public engine ${id}.`);
    }
    for (const id of registry.supporting_capability_ids) {
      if (registryIds.has(id)) failures.push(`Sibling matrix includes supporting id ${id}.`);
    }
    for (const engine of ENGINES) {
      if (!registryIds.has(engine.selemeneEngineId)) {
        failures.push(`Engine ${engine.id} (${engine.name}) references unknown Selemene id "${engine.selemeneEngineId}".`);
      }
      if (engine.category === "Rust Core" && !rustIds.has(engine.selemeneEngineId)) {
        failures.push(`Engine ${engine.selemeneEngineId} is marked Rust Core but is not in rust_engines.`);
      }
      if (engine.category === "TS Bridge" && !tsIds.has(engine.selemeneEngineId)) {
        failures.push(`Engine ${engine.selemeneEngineId} is marked TS Bridge but is not in ts_engines.`);
      }
    }
  } else {
    const digest = createHash("sha256").update(source).digest("hex");
    if (digest !== registry.orchestrator_sha256) {
      failures.push("Pinned orchestrator hash differs; review source changes before refreshing the fixture.");
    }
    const match = text.match(/pub const SUPPORTED_ENGINE_IDS:.*?= \[([\s\S]*?)\];/);
    const sourceIds = new Set(match ? [...match[1].matchAll(/"([a-z-]+)"/g)].map((entry) => entry[1]) : []);
    const pinnedIds = new Set([...expected, ...registry.supporting_capability_ids]);
    if (sourceIds.size !== pinnedIds.size || [...pinnedIds].some((id) => !sourceIds.has(id))) {
      failures.push("Pinned IDs differ from SUPPORTED_ENGINE_IDS.");
    }
  }
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

const sourceNote = registry.source_commit.slice(0, 12);
console.log(
  `Verified ${ENGINES.length} public engines (${rustCount} Rust, ${tsCount} TypeScript) against pinned Selemene ${sourceNote}, with wing copy claims kept.`,
);

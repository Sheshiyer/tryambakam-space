import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const FIXTURE_PATH = join(ROOT, "scripts/fixtures/selemene-engine-registry.json");

// Names the wing catalog sentence must include, one per pinned public id.
// The live sibling matrix no longer carries engine_name, so this list keeps
// main's "wing copy names every registered engine" check without that file.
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
];

const registry = JSON.parse(readFileSync(FIXTURE_PATH, "utf8"));
const { ENGINES } = await import(pathToFileURL(join(ROOT, "node_modules/.tmp/tryambakam-check", "engines.mjs")));

const failures = [];
const expected = new Set(registry.public_lens_ids);
const actual = new Set(ENGINES.map((engine) => engine.selemeneEngineId));
const rustCount = ENGINES.filter((engine) => engine.category === "Rust Core").length;
const tsCount = ENGINES.filter((engine) => engine.category === "TS Bridge").length;

if (expected.size !== 17 || registry.supporting_capability_ids.length !== 2) {
  failures.push("Pinned catalog must list 17 public engine ids and 2 ids kept out of the public catalog.");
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
if (rustCount !== 11 || tsCount !== 6 || ENGINES.length !== 17) {
  failures.push(
    `App catalog must stay 11 Rust engines and 6 TypeScript lenses (17 public engines). Found ${rustCount} / ${tsCount} / ${ENGINES.length}.`,
  );
}

const wingCopy = readFileSync(join(ROOT, "src/wing-page/data.ts"), "utf8");
// Approved public wording. These stay literal: the live sibling matrix counts
// composed surfaces inside total_engines (18) and rust_engines (12), which
// would demand "4 × 18 = 72" and "12 Rust engines" and cannot sit beside
// "17 public engines" and "4 × 17 = 68".
const requiredClaims = [
  "17 public engines",
  `${rustCount} Rust engines`,
  `${tsCount} TypeScript lenses`,
  "17 Public",
  "4 × 17 = 68",
];

for (const claim of requiredClaims) {
  if (!wingCopy.includes(claim)) failures.push(`Wing copy is missing registry-backed claim: ${claim}`);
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

// Optional sibling readback. Never required for a standalone build.
// Source receipt: SELEMENE_REGISTRY_SOURCE=../Selemene-engine/crates/noesis-orchestrator/src/lib.rs
// Matrix with engine_name, when a checkout still has one:
// SELEMENE_REGISTRY_SOURCE=../Selemene-engine/docs/baseline/engine-matrix.json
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
    const registryEngines = [...(asJson.rust_engines ?? []), ...(asJson.ts_engines ?? [])];
    const registryIds = new Set(registryEngines.map((engine) => engine.engine_id));
    for (const id of expected) {
      if (!registryIds.has(id)) failures.push(`Sibling registry is missing public engine ${id}.`);
    }
    for (const engine of ENGINES) {
      if (!registryIds.has(engine.selemeneEngineId)) {
        failures.push(`Engine ${engine.id} (${engine.name}) references unknown Selemene id "${engine.selemeneEngineId}".`);
      }
    }
    for (const name of registryEngines.map((engine) => engine.engine_name).filter(Boolean)) {
      if (!wingCopy.includes(name)) failures.push(`Wing copy does not name registered engine "${name}".`);
    }
  } else {
    const digest = createHash("sha256").update(source).digest("hex");
    if (digest !== registry.source_sha256) {
      failures.push("Pinned source hash differs; review source changes before refreshing the fixture.");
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
  `Verified ${ENGINES.length} public engines against pinned Selemene ${sourceNote} source, with wing copy claims kept.`,
);

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const registry = JSON.parse(readFileSync(join(ROOT, "scripts/fixtures/selemene-engine-registry.json"), "utf8"));
const { ENGINES } = await import(pathToFileURL(join(ROOT, "node_modules/.tmp/tryambakam-check", "engines.mjs")));
const expected = new Set(registry.public_lens_ids);
const actual = new Set(ENGINES.map((engine) => engine.selemeneEngineId));
const failures = [];

if (expected.size !== 17 || registry.supporting_capability_ids.length !== 2) {
  failures.push("Pinned catalog must distinguish 17 public lenses from 2 supporting capabilities.");
}
if (actual.size !== ENGINES.length) failures.push("App catalog contains duplicate Selemene IDs.");
for (const id of expected) if (!actual.has(id)) failures.push(`App catalog is missing public lens ${id}.`);
for (const id of actual) if (!expected.has(id)) failures.push(`App catalog has an unknown or supporting-only ID: ${id}.`);
if (new Set(ENGINES.map((engine) => engine.id)).size !== ENGINES.length) failures.push("App catalog contains duplicate UI IDs.");

// Optional source readback, never a dependency of standalone builds.
// Example: SELEMENE_REGISTRY_SOURCE=../Selemene-engine/crates/noesis-orchestrator/src/lib.rs npm run check:engine-registry
if (process.env.SELEMENE_REGISTRY_SOURCE) {
  const source = readFileSync(resolve(ROOT, process.env.SELEMENE_REGISTRY_SOURCE));
  const digest = createHash("sha256").update(source).digest("hex");
  if (digest !== registry.source_sha256) failures.push("Pinned source hash differs; review source changes before refreshing the fixture.");
  const match = source.toString().match(/pub const SUPPORTED_ENGINE_IDS:.*?= \[([\s\S]*?)\];/);
  const sourceIds = new Set(match ? [...match[1].matchAll(/"([a-z-]+)"/g)].map((entry) => entry[1]) : []);
  const pinnedIds = new Set([...expected, ...registry.supporting_capability_ids]);
  if (sourceIds.size !== pinnedIds.size || [...pinnedIds].some((id) => !sourceIds.has(id))) failures.push("Pinned IDs differ from SUPPORTED_ENGINE_IDS.");
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}
console.log(`Verified ${actual.size} unique public lenses and ${registry.supporting_capability_ids.length} separate capabilities against pinned Selemene ${registry.source_commit.slice(0, 12)} source.`);

# Noesis migration from 10869.space

On 23 Dec 2026 the Tryambakam Noesis material left 10869.space, which is now a Thoughtseed-only site, and moved here. This records what moved, where it landed, and what was left alone.

Base commit: `580ec37` on `main`. Branch: `migration/noesis`.

## What moved

| From 10869.space | Lands in | Read by |
|---|---|---|
| `src/content/source.ts` | `src/data/frameworks.ts` | The hero, first-rule, three-pillars and engines wings; the linear view; the static lexicon |
| `src/content/registry/lineage.ts` | `src/data/lineage.ts` | The first-rule wing, the linear view, the lexicon index and the founding term page |
| Noesis acts and artifacts in `src/content/story.ts` | `src/data/story.ts` | Nothing yet. It also holds the crosswalk for old links |
| Seven Tryambakam registry projects | [NOESIS-PROJECT-MAP.md](NOESIS-PROJECT-MAP.md) | The Begin Journey access cards |
| `/noesis/` and four term pages | `scripts/prerender-noesis.mjs` | Writes `dist/noesis/…`, `dist/sitemap.xml`, `dist/llms-full.txt` |
| 16 engine posters | `public/brand/engines/<engine id>.webp` | `src/data/brand-assets.ts`. Not rendered in a gallery |
| 3 source images | `public/brand/source/` | The lexicon index uses the stained-glass wordmark |

`npm run build` now runs the prerender and then `scripts/assert-noesis.mjs`, which fails the build if a lexicon page is missing, thin, off-canonical, out of step with `frameworks.ts`, or states an engine count.

## Founder decisions, 23 Dec 2026

1. **Engine framing.** The lexicon term stays "Engines, One Grammar" with no number. Wing copy keeps its audited "18 public engines".
2. **Lineage essay.** "The Source Code Has Authors" is featured in the first-rule wing, the linear view and the lexicon, and links to its one copy on Synchronocities.
3. **Old `#thoughtseed/*` links.** Each lands on the closest wing. See `legacyHashCrosswalk` in `src/data/story.ts`.
4. **Unmatched engine art.** The older `public/engines/EC-*` cards stay where they are, unrendered.

## Wording now canonical

- **Kha-Ba-La:** "Kha sees the pattern. Ba walks it. La is the friction that makes the walking real."
- **The Quine:** results are interpretations to examine; the system succeeds when you no longer need it.
- Canonical origin is `https://www.tryambakam.space`, as in `index.html`. The apex host redirects to it.

## Held back

- Two source posters, for Vimshottari Dasha and Nakshatra, carry a printed caption reading "The 13 Engines". That count is superseded and Nakshatra is not an engine id, so they were not copied. They remain in the 10869.space repository history under `public/brand/source/`.
- The old 10869 terminal, mirror gate and reticle were deleted there before this migration and were not ported. `TerminalEgg` remains the one terminal, with its one `trigger-init` event.
- The old source-layer shell, fonts and video beds were retired, not moved.

## Left for a later pass

These predate the migration and were not changed:

- "Kha (Spirit)" and "Spirit" labels in the witness-yourself, three-pillars and witness-agents wings.
- The agent names in the witness-agents wing and `public/llms.txt`, including the spelling of the second name.
- `public/openclaw-crawlable.json` and the Selemene pages under `public/selemene/`, which have no canonical link and are not in the sitemap.

## Redirects

10869.space sends `/noesis` and `/noesis/:slug` here with permanent redirects. Keep every slug in `frameworks.ts` permanent: each is the target of a redirect and of search results.

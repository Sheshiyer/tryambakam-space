# tryambakam-space — Project Status

> Auto-generated project snapshot · last scanned 2026-07-28 · regenerable via `_scan_projects.py` + `_generate_status.py`

## 🔗 Links

- **GitHub repo:** https://github.com/Sheshiyer/tryambakam-space
- **Issues / roadmap board:** https://github.com/Sheshiyer/tryambakam-space/issues

## 📍 Where the project is at (git state)

- **Branch:** `main`
- **Last commit:** `0335941` · 2026-03-15 · feat: easter egg images trigger terminal with free Selemene API key
- **Uncommitted changes:** 42 file(s)
- **Package:** `tryambakam-noesis-infinite-canvas` (node) — 13-wing interactive consciousness architecture — infinite 3D canvas with bespoke templates, modals, WCAG AA, and code splitting

## 🧠 CLAUDE.md — current context

_No CLAUDE.md found — project has no agent-context file yet._

## ♻️ PAI workflow state

- No PAI artifacts (`.prd/`, `.planning/`, `MEMORY/WORK/`) — project not yet under PAI Algorithm tracking.

## ✅ Suggested next actions

- [ ] Commit or stash 42 uncommitted change(s)
- [ ] Add a CLAUDE.md so agents can pick up context
- [ ] Add a ROADMAP.md (or link the GitHub Project board here)
- [ ] Create a PRD if this project re-enters active development

## 📅 13 Dec 2026

Manual log. The auto-generated snapshot above was not regenerated.

- **PR #21** ("Port catalog, preview-id, price, and registry fixes from 23f2f9c") was squash-merged into `main` on 13 Dec 2026 at 18:22 IST as `2b3d4ba7`. It is not deployed. Production still serves the 12 Dec 2026 15:50 IST deployment (`b5f9bdd`); the production build from `main` was canceled by the Ignored Build Step.
- Catalog: engine 16 is Tarot (`tarot`) instead of a duplicate Sigil Forge.
- Terminal: the `tn_free_` value is a preview id that grants no access. `TerminalEgg` is also mounted in linear mode.
- Prices: replaced with "Not available to reserve" in products, the hero modal, and `public/openclaw-crawlable.json`.
- Registry: `scripts/verify-engine-registry.mjs` uses the pinned fixture `scripts/fixtures/selemene-engine-registry.json` (Selemene `1ea9fd7`) by default. The wing-copy claim checks are kept.
- **#10** is in progress (verify wing claims against the Selemene registry). On 13 Dec 2026 Mage decided the public catalog follows `docs/baseline/engine-matrix.json` `total_engines` 18 and `rust_engines` 12, adding `financial-biosensor`. Site copy then said "18 public engines", "12 Rust engines", "6 TypeScript lenses", and "4 × 18 = 72". The check reads the pinned fixture at Selemene `c50595b`. Any "CI check" criterion means a local check (`npm run check`); this repo does not use GitHub Actions. The issue stays open.
- **Contradicted claims.** Checked the same day against Selemene `c50595b`. Face Reading and Biofield are described as previews. NadaBrahman is a raga recommendation with no audio. Sigil Forge does not generate vector geometry. Raga Resonance looks up a chosen melakarta. Panchanga is the five calendar limbs, without auspiciousness or muhurta. Speed lines were removed. Compass views are `4 × 17 = 68` because Financial Biosensor has no direction. The apothecary range matches the 6 products in `products.ts`. The workspace install line is `cargo install noesis-tui`, and the consultation count is the 16 engines that TUI lists. Related to #10. Not merged and not deployed.
- **#11** is unchanged.
- **#15** stays open. `public/llms.txt` now says 12 Rust and 6 TypeScript, matching `ts_engines`. The issue's separate request to bind a `15+ Active` floor is not the current copy.

## 📅 23 Dec 2026

Manual log. The auto-generated snapshot above was not regenerated.

- **PR #25** (Noesis lexicon migration) merged into `main` on 23 Dec 2026 at 22:51 IST (`683acfd3`). Remote branch `migration/noesis` was deleted, and follow-up items (lexicon dialog `Escape` bubbling in `src/source/FrameworkNote.tsx:62` and Playwright visual snapshot refresh) are tracked in **#26**.
- **PR #27** ("Build main when a merge changes more than documents") merged into `main` on 23 Dec 2026 at 23:45 IST (`f0a0fd9e`). Added `ignoreCommand` to `vercel.json` so Vercel builds `main` whenever a merge changes anything outside `docs/` and `*.md`, superseding the 13 Dec note that `main` builds were canceled by the Ignored Build Step. Commit `f0a0fd9e` deployed cleanly on Vercel (`Vercel: success`), and remote branch `deploy/build-rule` was deleted.
- **Issues:** All 12 open issues (`#1`–`#7`, `#9`–`#11`, `#15`, `#26`) remain open.

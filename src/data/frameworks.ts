/**
 * Noesis source surface, lexicon frameworks and manifesto.
 *
 * Moved here from 10869.space (`src/content/source.ts`) on 23 Dec 2026. This file is
 * the only source of truth for this wording: the wings, the linear view, the static
 * `/noesis/` pages and their schema all read from it.
 *
 * Public thesis only. The engine term carries no number on purpose; the engine
 * catalog and its count live in `engines.ts`.
 */

/** Canonical public origin, as set in `index.html`. */
export const NOESIS_ORIGIN = "https://www.tryambakam.space";

/** Root of the crawlable lexicon. Directory routes always end in a slash. */
export const LEXICON_PATH = "/noesis/";

export interface SourceSurface {
  /** Entity phrase used for crawlable headings. */
  title: string;
  /** One-line thesis shown beside the title. */
  eyebrow: string;
  /** Three-part tagline. */
  tagline: string;
  wordmark: string;
}

export type FrameworkSlug =
  | "self-consciousness-as-technology"
  | "sixteen-engines-one-grammar"
  | "kha-ba-la-triad"
  | "quine";

export interface Framework {
  /** Term-route slug: the page lives at `/noesis/<slug>/`. Slugs are permanent. */
  slug: FrameworkSlug;
  title: string;
  /** The definition. Schema descriptions must match this text exactly. */
  body: string;
  /** Slug of the wing that renders this framework. */
  wing: "first-rule" | "sixteen-engines" | "three-pillars" | "hero";
  /** How lexicon pages name that wing. Kept free of counts, unlike wing titles. */
  wingLabel: string;
}

export const surface: SourceSurface = {
  title: "Self-Consciousness as Technology",
  eyebrow: "Consciousness is a given. Self-consciousness is a practice.",
  tagline: "Self-Consciousness as Technology. Body as Medium. Breath as Interface.",
  wordmark: "Noesis",
};

export const frameworks: readonly Framework[] = [
  {
    slug: "self-consciousness-as-technology",
    title: "Self-Consciousness as Technology",
    body: "Consciousness is a given — it happens to you, like weather. Self-consciousness is a practice: the technology that lets you examine the examiner. Inherited patterns run as legacy code — culture, conditioning, default. The work is reading that code at source, and beginning to write it.",
    wing: "first-rule",
    wingLabel: "The First Rule",
  },
  {
    // The slug keeps the indexed route. The title deliberately carries no number.
    slug: "sixteen-engines-one-grammar",
    title: "Engines, One Grammar",
    body: "Symbolic-computational tools bring several traditions into a shared framework. Each is a lens with its own assumptions. The work is examining the grammar behind a tool, what it makes visible and what it leaves out.",
    wing: "sixteen-engines",
    wingLabel: "Engines",
  },
  {
    slug: "kha-ba-la-triad",
    title: "The Kha-Ba-La Triad",
    body: "The governing grammar — architecture, not metaphor. Kha sees the pattern. Ba walks it. La is the friction that makes the walking real. All Kha is philosophy; all Ba is exercise; all La is stuck. The triad co-arises, or it does not arise at all.",
    wing: "three-pillars",
    wingLabel: "Three Pillars",
  },
  {
    slug: "quine",
    title: "The Quine",
    body: "The software explores symbolic frameworks as tools for reflection. Its results are interpretations to examine, with assumptions to question. The design aim is independence: the system succeeds when you no longer need it.",
    wing: "hero",
    wingLabel: "Tryambakam Noesis",
  },
];

/** Manifesto stanzas, in order. Each stanza is a list of lines. */
export const manifesto: readonly (readonly string[])[] = [
  ["CONSCIOUSNESS IS A GIVEN.", "SELF-CONSCIOUSNESS IS A PRACTICE.", "INHERITED PATTERNS RUN AS LEGACY CODE."],
  ["YOU HAVE OPTIMIZED EVERYTHING EXCEPT THE THING DOING THE OPTIMIZING.", "EVERY SYSTEM POSITIONS YOU AS USER. NOT AUTHOR."],
  [
    "MANY LENSES. ONE GOVERNING GRAMMAR. KHA SEES. BA WALKS. LA GIVES IT FORM.",
    "THE SYSTEM SUCCEEDS WHEN YOU NO LONGER NEED IT.",
  ],
];

/** Site-relative path of a term page, with its trailing slash. */
export function termPath(slug: FrameworkSlug): string {
  return `${LEXICON_PATH}${slug}/`;
}

export function getFramework(slug: FrameworkSlug): Framework {
  const found = frameworks.find((framework) => framework.slug === slug);
  if (!found) throw new Error(`Unknown framework slug: ${slug}`);
  return found;
}

export function getFrameworkForWing(wing: Framework["wing"]): Framework | undefined {
  return frameworks.find((framework) => framework.wing === wing);
}

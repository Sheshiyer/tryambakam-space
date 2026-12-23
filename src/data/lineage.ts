/**
 * Lineage: the public intellectual influences behind Tryambakam Noesis.
 *
 * Moved here from 10869.space (`src/content/registry/lineage.ts`) on 23 Dec 2026.
 * It records where the ideas come from. It holds no private practice material.
 */

export interface LineageEntry {
  slug: string;
  thinker: string;
  /** What this thinker contributed. */
  contribution: string;
  /** What the work carries forward from it. */
  load: string;
}

export interface LineageEssay {
  title: string;
  /** ISO date of first publication. */
  published: string;
  /** Where the essay is published. This is its one canonical copy. */
  publication: string;
  href: string;
  line: string;
}

/** The entry point for authorship and lineage. */
export const lineageEssay: LineageEssay = {
  title: "The Source Code Has Authors",
  published: "2025-06-15",
  publication: "Synchronocities",
  href: "https://synchronocities.tryambakam.space/posts/the-source-code-has-authors/",
  line: "Every system runs on code someone wrote. Some of it is yours.",
};

export const lineage: readonly LineageEntry[] = [
  {
    slug: "jean-gebser",
    thinker: "Jean Gebser",
    contribution: "Structures of consciousness as mutation, not linear stages.",
    load: "Growth is mutation, not improvement",
  },
  {
    slug: "alfred-north-whitehead",
    thinker: "Alfred North Whitehead",
    contribution: "Process philosophy and prehension — reality as events, not substances.",
    load: "Process over substance",
  },
  {
    slug: "rupert-sheldrake",
    thinker: "Rupert Sheldrake",
    contribution: "Morphic resonance — habits over laws.",
    load: "Patterns repeat and can be re-patterned",
  },
  {
    slug: "otto-rank",
    thinker: "Otto Rank",
    contribution: "Birth trauma and the Artist type as integration.",
    load: "The artist as integrated response to separation",
  },
  {
    slug: "michael-tsarion",
    thinker: "Michael Tsarion",
    contribution: "Symbolic lens; Tarot as a diagnostic instrument.",
    load: "Symbol as a reading instrument",
  },
  {
    slug: "grs-mead",
    thinker: "G.R.S. Mead",
    contribution: "Gnostic architecture — the esoteric map of inner structure.",
    load: "The hidden runtime, mapped",
  },
];

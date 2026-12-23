/**
 * Brand images moved from 10869.space on 23 Dec 2026.
 *
 * Engine posters are filed by `selemeneEngineId` from `engines.ts`, which is the
 * identifier authority. Every poster matches exactly one engine. Engines with no
 * poster are simply absent here. Nothing in this file is rendered in a gallery yet.
 *
 * The older `public/engines/EC-*` card set is left where it is and is not listed
 * here: nine of its sixteen names match no engine.
 */

export interface BrandImage {
  src: string;
  alt: string;
}

/** Posters keyed by `selemeneEngineId`. */
export const enginePosters: Readonly<Record<string, BrandImage>> = {
  panchanga: {
    src: "/brand/engines/panchanga.webp",
    alt: "Copper armillary rings engraved with script, standing on a terrazzo plinth: the Panchanga engine poster.",
  },
  vimshottari: {
    src: "/brand/engines/vimshottari.webp",
    alt: "Copper orrery with nested rings and gears on a terrazzo plinth: the Vimshottari Dasha engine poster.",
  },
  transits: {
    src: "/brand/engines/transits.webp",
    alt: "Tilted copper astrolabe disc floating above a terrazzo plinth: the Transits engine poster.",
  },
  "human-design": {
    src: "/brand/engines/human-design.webp",
    alt: "Faceted copper diamond built from smaller pyramids above a terrazzo plinth: the Human Design engine poster.",
  },
  "gene-keys": {
    src: "/brand/engines/gene-keys.webp",
    alt: "Copper double helix rising from a terrazzo plinth: the Gene Keys engine poster.",
  },
  biofield: {
    src: "/brand/engines/biofield.webp",
    alt: "Glowing copper ring with a faint readout panel above it: the Biofield engine poster.",
  },
  biorhythm: {
    src: "/brand/engines/biorhythm.webp",
    alt: "Three interwoven copper wave bands above a terrazzo plinth: the Biorhythm engine poster.",
  },
  "vedic-clock": {
    src: "/brand/engines/vedic-clock.webp",
    alt: "Engraved copper clock face with a single hand above a terrazzo plinth: the Vedic Clock engine poster.",
  },
  nadabrahman: {
    src: "/brand/engines/nadabrahman.webp",
    alt: "Engraved copper gong disc with a raised centre above a terrazzo plinth: the Nadabrahman engine poster.",
  },
  "face-reading": {
    src: "/brand/engines/face-reading.webp",
    alt: "Copper mask of a face marked with measuring lines: the Face Reading engine poster.",
  },
  tarot: {
    src: "/brand/engines/tarot.webp",
    alt: "Three engraved copper card panels in an ornate frame above a terrazzo plinth: the Tarot engine poster.",
  },
  "i-ching": {
    src: "/brand/engines/i-ching.webp",
    alt: "Stack of engraved copper bars floating above a round terrazzo plinth: the I Ching engine poster.",
  },
  enneagram: {
    src: "/brand/engines/enneagram.webp",
    alt: "Copper star with engraved points above a round terrazzo plinth: the Enneagram engine poster.",
  },
  numerology: {
    src: "/brand/engines/numerology.webp",
    alt: "Copper spiral ribbon rising from a round terrazzo plinth: the Numerology engine poster.",
  },
  "sacred-geometry": {
    src: "/brand/engines/sacred-geometry.webp",
    alt: "Interlocking copper triangles forming a star solid on a round plinth: the Sacred Geometry engine poster.",
  },
  "sigil-forge": {
    src: "/brand/engines/sigil-forge.webp",
    alt: "Small copper press machine on a round terrazzo plinth: the Sigil Forge engine poster.",
  },
};

/** Source-surface images, keyed by a stable name. */
export const sourceImages: Readonly<Record<"stainedGlassLogo" | "copperSeal" | "conservatory", BrandImage>> = {
  stainedGlassLogo: {
    src: "/brand/source/stained-glass-logo.webp",
    alt: "The words Tryambakam Noesis drawn as copper-edged stained glass on a dark blue ground.",
  },
  copperSeal: {
    src: "/brand/source/copper-seal.webp",
    alt: "Round copper seal reading Tryambakam Noesis, with three stems ending in amber, blue and green glass.",
  },
  conservatory: {
    src: "/brand/source/art-nouveau-plumber.webp",
    alt: "A figure seen from behind in an iron-and-glass conservatory, facing a tall standing spine among green plants.",
  },
};

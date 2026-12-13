export type CompassDirection = "N" | "E" | "S" | "W";
export type CompassLabel = "STABILIZE" | "HEAL" | "CREATE" | "MUTATE";
export type EngineCategory = "Rust Core" | "TS Bridge";
export type KoshaLayer = "Annamaya" | "Pranamaya" | "Manomaya" | "Vijnanamaya" | "Anandamaya";

export interface Engine {
  id: number;
  selemeneEngineId: string;
  name: string;
  category: EngineCategory;
  whatItComputes: string;
  compassDirection?: CompassDirection;
  compassLabel?: CompassLabel;
  koshaLayer?: KoshaLayer;
  /** Present when Selemene records a kind other than a tradition lens. */
  kind?: "composed-surface";
}

export const ENGINES: Engine[] = [
  {
    id: 1,
    selemeneEngineId: "panchanga",
    name: "Temporal Grammar",
    category: "Rust Core",
    whatItComputes: "Five limbs of the Vedic calendar: tithi, nakshatra, yoga, karana, and vara",
    compassDirection: "N",
    compassLabel: "STABILIZE",
    koshaLayer: "Annamaya",
  },
  {
    id: 2,
    selemeneEngineId: "vimshottari",
    name: "Chronofield",
    category: "Rust Core",
    whatItComputes: "120-year planetary period mapping — which chapter of your life is open",
    compassDirection: "E",
    compassLabel: "HEAL",
    koshaLayer: "Pranamaya",
  },
  {
    id: 3,
    selemeneEngineId: "human-design",
    name: "Energetic Authority",
    category: "Rust Core",
    whatItComputes: "Bodygraph mechanics — how your specific wiring makes choices",
    compassDirection: "S",
    compassLabel: "CREATE",
    koshaLayer: "Manomaya",
  },
  {
    id: 4,
    selemeneEngineId: "gene-keys",
    name: "Gift-Shadow Spectrum",
    category: "Rust Core",
    whatItComputes: "Shadow → Gift → Activated State developmental arc",
    compassDirection: "W",
    compassLabel: "MUTATE",
    koshaLayer: "Vijnanamaya",
  },
  {
    id: 5,
    selemeneEngineId: "numerology",
    name: "Numeric Architecture",
    category: "Rust Core",
    whatItComputes: "Archetypal number patterns encoded in birth data",
    compassDirection: "N",
    compassLabel: "STABILIZE",
    koshaLayer: "Annamaya",
  },
  {
    id: 6,
    selemeneEngineId: "biorhythm",
    name: "Three-Wave Cycle",
    category: "Rust Core",
    whatItComputes: "Physical / Emotional / Intellectual biorhythm mapping",
    compassDirection: "E",
    compassLabel: "HEAL",
    koshaLayer: "Pranamaya",
  },
  {
    id: 7,
    selemeneEngineId: "vedic-clock",
    name: "Circadian Cartography",
    category: "Rust Core",
    whatItComputes: "Organ activation mapped to time-of-day",
    compassDirection: "S",
    compassLabel: "CREATE",
    koshaLayer: "Annamaya",
  },
  {
    id: 8,
    selemeneEngineId: "biofield",
    name: "Bioelectric Field",
    category: "Rust Core",
    whatItComputes: "Preview of simulated biofield readings. This crate does not read PIP hardware.",
    compassDirection: "W",
    compassLabel: "MUTATE",
    koshaLayer: "Pranamaya",
  },
  {
    id: 9,
    selemeneEngineId: "face-reading",
    name: "Physiognomic Mapping",
    category: "Rust Core",
    whatItComputes: "Preview. Stub analysis that returns mock data.",
    compassDirection: "N",
    compassLabel: "STABILIZE",
    koshaLayer: "Annamaya",
  },
  {
    id: 10,
    selemeneEngineId: "nadabrahman",
    name: "Resonance Architecture",
    category: "Rust Core",
    whatItComputes: "Recommends a Melakarta raga from time of day, dosha, mood, and chakra. No audio input or output.",
    compassDirection: "E",
    compassLabel: "HEAL",
    koshaLayer: "Anandamaya",
  },
  {
    id: 11,
    selemeneEngineId: "transits",
    name: "Active Planetary Weather",
    category: "Rust Core",
    whatItComputes: "Current planetary positions relative to natal chart",
    compassDirection: "S",
    compassLabel: "CREATE",
    koshaLayer: "Vijnanamaya",
  },
  {
    id: 12,
    selemeneEngineId: "sigil-forge",
    name: "Sigil Forge",
    category: "TS Bridge",
    whatItComputes: "Guides a glyph you draw. It does not generate vector geometry.",
    compassDirection: "W",
    compassLabel: "MUTATE",
    koshaLayer: "Vijnanamaya",
  },
  {
    id: 13,
    selemeneEngineId: "i-ching",
    name: "Hexagram Navigation",
    category: "TS Bridge",
    whatItComputes: "64-state pattern recognition oracle",
    compassDirection: "N",
    compassLabel: "STABILIZE",
    koshaLayer: "Manomaya",
  },
  {
    id: 14,
    selemeneEngineId: "enneagram",
    name: "Nine-Point Architecture",
    category: "TS Bridge",
    whatItComputes: "9-type fixation-to-essence movement",
    compassDirection: "E",
    compassLabel: "HEAL",
    koshaLayer: "Manomaya",
  },
  {
    id: 15,
    selemeneEngineId: "sacred-geometry",
    name: "Geometric Resonance",
    category: "TS Bridge",
    whatItComputes: "Mathematical symmetries underlying reality",
    compassDirection: "S",
    compassLabel: "CREATE",
    koshaLayer: "Anandamaya",
  },
  {
    id: 16,
    selemeneEngineId: "tarot",
    name: "Tarot",
    category: "TS Bridge",
    whatItComputes: "Card draws and spread interpretations for reflection",
    compassDirection: "W",
    compassLabel: "MUTATE",
    koshaLayer: "Anandamaya",
  },
  {
    id: 17,
    selemeneEngineId: "raaga",
    name: "Raga Resonance",
    category: "TS Bridge",
    whatItComputes: "Looks up a chosen melakarta and returns its profile for rendering — 72 Melakarta maps",
    compassDirection: "W",
    compassLabel: "MUTATE",
    koshaLayer: "Anandamaya",
  },
  {
    id: 18,
    selemeneEngineId: "financial-biosensor",
    name: "Financial Biosensor",
    category: "Rust Core",
    kind: "composed-surface",
    whatItComputes:
      "Decision-reflection surface. Composes five registered engines and one optional biometric sample into a reading. It reports what its sources register; it does not decide, and it does not forecast.",
  },
];

export function getEngineById(id: number): Engine | undefined {
  return ENGINES.find((engine) => engine.id === id);
}

export function getEngineBySelemeneId(selemeneEngineId: string): Engine | undefined {
  return ENGINES.find((engine) => engine.selemeneEngineId === selemeneEngineId);
}

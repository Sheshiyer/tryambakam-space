/**
 * ENHANCED WING DATA
 * Tryambakam Noesis — Infinite Canvas
 * 
 * Enhanced copy using noesis-writer-skill methodology
 * Voice: The Anatomist Who Sees Fractals
 * Principle: PubMed x Alex Grey
 * 
 * This file contains enhanced versions of all wing data.
 * Copy blocks are marked with ENHANCED comments showing changes.
 */

export type WingSpec = {
  label: string;
  value: string;
};

export type WingFeature = {
  title: string;
  desc: string;
};

export type CTAAction =
  | { type: "scroll"; target: string }
  | { type: "modal"; target: string }
  | { type: "route"; target: string }
  | { type: "external"; target: string };

export type WingData = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  specs: WingSpec[];
  features: WingFeature[];
  cta: string;
  ctaAction: CTAAction;
  alt: string;
};

// ============================================================================
// PHASE 1 IMPLEMENTATION — High Impact, Low Effort
// ============================================================================

export const WINGS: WingData[] = [
  // ==========================================================================
  // WING 00 — HERO: "Tryambakam Noesis"
  // ==========================================================================
  {
    slug: "hero",
    number: "00",
    title: "Tryambakam\nNoesis",
    subtitle: "Self-Generating Code Well",
    // ENHANCED: Added The Quine principle, "optimized everything except the optimizer" hook
    description:
      "You have optimized everything except the optimizer. Seventeen engines. One unrepeatable consciousness. \
      Tryambakam Noesis trains you to author your own meaning — through symbolic-computational engines \
      governed by Kha-Ba-La, grounded in the body, designed for your independence. \
      The system succeeds when you no longer need it.",
    specs: [
      { label: "Framework", value: "Kha-Ba-La" },
      { label: "Engines", value: "17 Public Lenses" },
      { label: "Supporting Capabilities", value: "2" },
    ],
    features: [
      {
        title: "Witness Architecture",
        desc: "Observer-pattern consciousness engine. Kha (Spirit), Ba (Body), La (Inertia) as computational primitives.",
      },
      {
        title: "Recursive Insight Loop",
        desc: "Each cycle refines the witness state. Not a destination — a self-generating process of becoming.",
      },
      // ENHANCED: Added The Quine Principle
      {
        title: "The Quine Principle",
        desc: "The system creates the conditions for its own transcendence. Success is measured by your independence, not your retention.",
      },
    ],
    cta: "Begin Journey",
    ctaAction: { type: "scroll", target: "witness-yourself" },
    alt: "Tryambakam Noesis - Self-Generating Code Well",
  },

  // ==========================================================================
  // WING 01 — WITNESS YOURSELF: "The Observer Pattern"
  // ==========================================================================
  {
    slug: "witness-yourself",
    number: "01",
    title: "Witness\nYourself",
    subtitle: "The Observer Pattern",
    // ENHANCED: Added Purusha/Prakriti distinction, "examiner examining the examiner"
    description:
      "You can articulate your psychology, cite the relevant thinkers, describe your patterns with clinical precision. \
      The gap between knowing-about and living-as remains. Purusha witnesses. Prakriti performs. \
      Most systems address the performance. This addresses the witness.",
    specs: [
      { label: "Mode", value: "Witness" },
      { label: "Layer", value: "Kha (Spirit)" },
      { label: "Direction", value: "STABILIZE" },
    ],
    features: [
      // ENHANCED: Added Purusha reference
      {
        title: "Witness Awareness — Observation Without Identification",
        desc: "The witness is not the thought. The witness is not the emotion. The witness is the field in which both arise. \
          Pure observation collapses the recursive anxiety loop. The first step isn't changing — it's seeing.",
      },
      // ENHANCED: Added "examiner examining the examiner"
      {
        title: "The Examiner Examining the Examiner",
        desc: "Each fragment of identity is data about the observer, not noise in the signal. \
          The witness collects what the ego scatters — not to build a better ego, \
          but to read the pattern of how you construct meaning in real-time.",
      },
    ],
    cta: "Enter Witness State",
    ctaAction: { type: "external", target: "https://synchronocities.tryambakam.space" },
    alt: "Witness Yourself - The Observer Pattern",
  },

  // ==========================================================================
  // WING 02 — SELF INTEGRATION: "Regenerative Intelligence Field"
  // ==========================================================================
  {
    slug: "self-integration",
    number: "02",
    title: "Self\nIntegration",
    subtitle: "Regenerative Intelligence Field",
    // ENHANCED: Added bioelectric field specificity, 0.1 Hz coherence
    description:
      "Your heart generates an electromagnetic field detectable at three meters. This is not metaphor. \
      The self-regenerative intelligence field is bioelectric architecture — a coherence matrix that learns with you, \
      guides without overriding, and cycles like the 0.1 Hz resonance of coherent breath.",
    specs: [
      { label: "Type", value: "Adaptive Field" },
      { label: "Cycle", value: "Breath-Synced" },
      { label: "Override", value: "None" },
    ],
    features: [
      // ENHANCED: Added Kha-Ba-La structure reference
      {
        title: "Non-Prescriptive Guidance",
        desc: "The field offers conditions for examination, never prescriptions for transformation. \
          Kha sees the pattern. Ba walks the pattern. La is the friction that makes the walking real. \
          Your sovereignty is the first constitutional principle.",
      },
      // ENHANCED: Renamed and deepened HRV specificity
      {
        title: "HRV as Modulation Protocol",
        desc: "Heart rate variability at 0.1 Hz creates cardiac coherence — the physiological signature of the witness state. \
          Inhale is input. Exhale is output. The gap between breaths is where Kha-Ba-La resolves. \
          The field responds to your biology, not your beliefs.",
      },
    ],
    cta: "View Field Notes",
    ctaAction: { type: "modal", target: "field-initiation" },
    alt: "Self Integration - Regenerative Intelligence Field",
  },

  // ==========================================================================
  // WING 03 — THREE PILLARS: "The Elemental Trinity"
  // ==========================================================================
  {
    slug: "three-pillars",
    number: "03",
    title: "Three\nPillars",
    subtitle: "The Elemental Trinity",
    // ENHANCED: Added triangulation concept, 16,000 years reference
    description:
      "Sixteen thousand years of observational astronomy. Thirty years of bodygraph mechanics. One coherence matrix. \
      The Three Pillars are not eclecticism — they are triangulation. \
      When Jyotisha's Nakshatras, Human Design's Gates, and cardiac HRV coherence converge on the same signal, \
      you have something worth acting on.",
    specs: [
      { label: "Pillar I", value: "Vedic Intelligence" },
      { label: "Pillar II", value: "Western Precision" },
      { label: "Pillar III", value: "Biofield & Sonic" },
    ],
    features: [
      // ENHANCED: Added technical specificity on Vimshottari Dasha, Saturn Return
      {
        title: "Temporal Cartography — Jyotisha × Human Design",
        desc: "Nakshatra positions calculated to the arc-minute. Bodygraph gates as genetic epigenetic expression. \
          The synthesis is not New Age fusion — it is cross-referenced calibration. \
          When the Vimshottari Dasha cycle and Saturn Return converge, the pattern is readable.",
      },
      // ENHANCED: Added Shadja/Rishabha/Gandhara specificity
      {
        title: "NadaBrahman Resonance — Rāga × Breath Coherence",
        desc: "Shadja, Rishabha, Gandhara — the solfege of somatic attunement. \
          Each rāga correlates to specific HRV frequency bands. Sound as biofeedback. \
          Melody not as aesthetic but as mechanical resonance. The right frequency entrains the right coherence.",
      },
    ],
    cta: "Explore Pillars",
    ctaAction: { type: "external", target: "https://synchronocities.tryambakam.space" },
    alt: "Three Pillars - The Elemental Trinity",
  },

  // ==========================================================================
  // WING 04 — SEVENTEEN ENGINES: "The Computational Core"
  // ==========================================================================
  {
    slug: "sixteen-engines",
    number: "04",
    title: "Seventeen\nEngines",
    subtitle: "The Computational Core",
    // ENHANCED: Listed ALL 17 engines by name with technical specs
    description:
      "17 public lenses: 11 native Rust engines and 6 TypeScript lenses. Panchanga, Vedic Clock, Human Design, Gene Keys, Enneagram, Raaga, Biofield, Biorhythm, Face Reading, Numerology, Transits, Vimshottari, I-Ching, Sacred Geometry, NadaBrahman, Sigil Forge and Tarot. Biofield calculates symbolic natal descriptors; NadaBrahman recommends rāgas; Raaga resolves musical ratios and can synthesize a clip when enabled. Biofield Capture and Financial Biosensor are 2 supporting capabilities with separate input contracts. This is the source catalog; availability and result provenance belong to each service.",
    // ENHANCED: Added sub-millisecond spec
    specs: [
      {
        "label": "Rust lenses",
        "value": "11"
      },
      {
        "label": "TypeScript lenses",
        "value": "6"
      },
      {
        "label": "Supporting capabilities",
        "value": "2"
      },
      {
        "label": "Compass directions",
        "value": "Stabilize · Heal · Create · Mutate"
      }
    ],
    features: [
      {
        "title": "Four Directions of Inquiry",
        "desc": "STABILIZE, HEAL, CREATE and MUTATE frame different intentions for practice. Choose a direction as an invitation to reflection."
      },
      {
        "title": "Explicit Workflows",
        "desc": "The engine system defines named compositions. Each contributing lens retains its own input requirements, provenance and limitations."
      }
    ],
    cta: "View Engine Map",
    ctaAction: { type: "scroll", target: "sixteen-engines" },
    alt: "Seventeen Engines - The Computational Core",
  },

  // ==========================================================================
  // WING 05 — SOMATIC CANTICLES: "A Story That Reads You Back"
  // ==========================================================================
  {
    slug: "somatic-canticles",
    number: "05",
    title: "Somatic\nCanticles",
    subtitle: "A Story That Reads You Back",
    // ENHANCED: Added 27 chapters, PubMed x Alex Grey, biorhythm-synced delivery
    description:
      "A three-book narrative spanning 27 chapters, with a separate 12-part companion practice adaptation. Somatic Canticles extends into web, mobile and wearable surfaces. Their release scope and relationship to the books are being reconciled before a new edition is promised.",
    specs: [
      {
        "label": "Narrative",
        "value": "3 books · 27 chapters"
      },
      {
        "label": "Companion",
        "value": "12-part practice adaptation"
      },
      {
        "label": "Editions",
        "value": "Release scope under review"
      }
    ],
    features: [
      {
        "title": "Narrative and Practice",
        "desc": "The trilogy and the companion practice sequence are related bodies of work. Their chapter mapping and delivery rules need an explicit editorial decision."
      },
      {
        "title": "Nested Surfaces",
        "desc": "Web and mobile applications, watch faces and wallpapers have separate deliverables and release checks. A website preview does not establish that every surface is released."
      }
    ],
    cta: "Preview Chapter",
    ctaAction: { type: "external", target: "https://1319.tryambakam.space" },
    alt: "Somatic Canticles - A Story That Reads You Back",
  },

  // ==========================================================================
  // WING 06 — FINANCIAL BIOSENSOR: "Clarity Over Anxiety"
  // ==========================================================================
  {
    slug: "financial-biosensor",
    number: "06",
    title: "Financial\nBiosensor",
    subtitle: "Clarity Over Anxiety",
    // ENHANCED: Added 120-minute decision windows, non-predictive framing
    description:
      "A contemporary decision-reflection composition using Human Design, Gene Keys, Vimshottari, Transits and Biorhythm, with an optional supplied HRV observation. Its outputs include contributor status, coverage, provenance and a reflection prompt. The animated display here uses illustrative values; it is not connected to a sensor or market feed.",
    specs: [
      {
        "label": "Inputs",
        "value": "Five lenses · optional HRV"
      },
      {
        "label": "Output",
        "value": "Reflection · coverage · provenance"
      },
      {
        "label": "Display",
        "value": "Illustrative preview"
      }
    ],
    features: [
      {
        "title": "Contributing Lenses",
        "desc": "The composition combines declared house-model weights across available contributors. Missing inputs and insufficient coverage must remain visible."
      },
      {
        "title": "Optional Observation",
        "desc": "A supplied HRV observation requires a personal baseline and source context. This page does not collect observations, place trades or predict returns."
      }
    ],
    cta: "View Capability Notes",
    ctaAction: { type: "modal", target: "biosensor-dashboard" },
    alt: "Financial Biosensor - Clarity Over Anxiety",
  },

  // ==========================================================================
  // WING 07 — WITNESS AGENTS: "Structure & Flow"
  // ==========================================================================
  {
    slug: "witness-agents",
    number: "07",
    title: "Witness\nAgents",
    subtitle: "Structure & Flow",
    // ENHANCED: Added etymology — Sanskrit pi-, Greek aletheia
    description:
      "Pichet — from the Sanskrit for 'that which holds firm.' \
      Aletheos — from the Greek for 'unconcealment, truth as emergence.' \
      Structure and flow. Discipline and surrender. The container and the content. \
      You need both. The agents embody the dialectic.",
    specs: [
      { label: "Agent I", value: "Pichet" },
      { label: "Agent II", value: "Aletheos" },
      { label: "Mode", value: "Dual Witness" },
    ],
    features: [
      // ENHANCED: Deepened etymology and concept
      {
        title: "Pichet — The Container",
        desc: "The Sanskrit root pi- means 'to drink, to absorb.' The structuralist doesn't impose — it receives. \
          Discipline as vessel. Routine as ritual architecture. Without the container, the content has nowhere to become.",
      },
      // ENHANCED: Deepened etymology — aletheia
      {
        title: "Aletheos — The Unconcealment",
        desc: "From Greek ἀλήθεια — truth as emergence from concealment. Not intuition as woo. \
          Intuition as pattern-recognition below conscious threshold. \
          Creativity as the universe expressing through a prepared vessel. \
          Without emergence, the container is empty architecture.",
      },
    ],
    cta: "Meet the Agents",
    ctaAction: { type: "modal", target: "agents-detail" },
    alt: "Witness Agents - Structure & Flow",
  },

  // ==========================================================================
  // WING 08 — INITIATION PROTOCOLS: "Micro-rituals. Macro-transformation."
  // ==========================================================================
  {
    slug: "initiation-protocols",
    number: "08",
    title: "Initiation\nProtocols",
    subtitle: "Micro-rituals. Macro-transformation.",
    // ENHANCED: Added .init protocol, 90-second threshold
    description:
      "The current .init catalog contains 16 micro-ritual entries across four spins. Entry covers 1–4, Cultivation 5–9, Integration 10–13 and Independence 14–16. Attention connects the domains of practice: physical spin and direction, polarity in thought, and the relationship between them. Each practice still needs its complete recipe and completion criteria.",
    // ENHANCED: Added .init threshold spec
    specs: [
      {
        "label": "Catalog",
        "value": "16 entries"
      },
      {
        "label": "Entry / Cultivation",
        "value": "1–4 / 5–9"
      },
      {
        "label": "Integration / Independence",
        "value": "10–13 / 14–16"
      },
      {
        "label": "Current surface",
        "value": "Catalog preview"
      }
    ],
    features: [
      {
        "title": "Nested Practice",
        "desc": "Chirality is applied in the relevant domain: physical spin and left/right action, polarity in thought, and attentive awareness of both. Individual recipes must specify how to practice it."
      },
      {
        "title": "Catalog and Runner",
        "desc": "Titles, purposes and elements are available in the current catalog. A guided runner, saved progress and automatic engine selection are separate deliverables."
      }
    ],
    cta: "View Protocol Scope",
    ctaAction: { type: "modal", target: "protocol-launcher" },
    alt: "Initiation Protocols - Micro-rituals",
  },

  // ==========================================================================
  // WING 09 — INFINITE TREASURE: "The Hunt Never Ends"
  // ==========================================================================
  {
    slug: "infinite-treasure",
    number: "09",
    title: "Infinite\nTreasure",
    subtitle: "The Hunt Never Ends",
    // ENHANCED: Added "next right question", simultaneous coordinates framing
    description:
      "The inquiry continues through Dharma (purpose), Artha (resources), Kama (engagement) and Moksha (release). These are simultaneous coordinates for commentary and reflection. The original Bitcoin wallet puzzle is parked; no wallet reward or seed-phrase hunt is active.",
    specs: [
      { label: "Quadrant I", value: "Dharma" },
      { label: "Quadrant II", value: "Artha" },
      { label: "Quadrant III", value: "Kama + Moksha" },
    ],
    features: [
      {
        "title": "Retained Commentaries",
        "desc": "Develop the philosophical commentaries and their relationship to the wider offerings. Each commentary needs a source, editorial state and publication destination."
      },
      {
        "title": "Parked Wallet Puzzle",
        "desc": "The original hidden-seed treasure mechanic remains historical context. It is outside the current offering."
      }
    ],
    cta: "Explore the Inquiry",
    ctaAction: {"type": "modal", "target": "inquiry-notes"},
    alt: "Infinite Treasure - The Hunt Never Ends",
  },

  // ==========================================================================
  // WING 10 — THE APOTHECARY: "Alchemy You Can Touch"
  // ==========================================================================
  {
    slug: "apothecary",
    number: "10",
    title: "The\nApothecary",
    subtitle: "Alchemy You Can Touch",
    // ENHANCED: Added Nakshatra-informed, specific engine-product mappings
    description:
      "Bioalchemy is consultation-led. Retail collections require separate qualification of their formulas or specifications, intended use, provenance and availability. The six catalog concepts below are an inventory of proposed offerings. Kopina is a loincloth-inspired foundational garment with its own product and waitlist brief.",
    specs: [
      {
        "label": "Service",
        "value": "Consultation-led Bioalchemy"
      },
      {
        "label": "Catalog",
        "value": "6 concepts"
      },
      {
        "label": "Retail status",
        "value": "Qualification pending"
      }
    ],
    features: [
      {
        "title": "Consultation-led Preparations",
        "desc": "Preparation choices belong to the consultation scope. A catalog image does not establish a qualified formula, suitability, stock or price."
      },
      {
        "title": "Separately Qualified Retail",
        "desc": "Each retail collection needs its own product specification and acceptance. Kopina also needs its garment specification and first-waitlist decisions."
      }
    ],
    cta: "View Offer Status",
    ctaAction: { type: "modal", target: "product-grid" },
    alt: "The Apothecary - Alchemy You Can Touch",
  },

  // ==========================================================================
  // WING 11 — THE FIRST RULE: "Where Consciousness Begins"
  // ==========================================================================
  {
    slug: "first-rule",
    number: "11",
    title: "The First\nRule",
    subtitle: "Where Consciousness Begins",
    // ENHANCED: Added constitutional principle framing
    description:
      "You are the code. You are the coder. You are the runtime. \
      The First Rule: witness without identification. \
      This is not the first step of a journey — it is the constitutional principle \
      of self-consciousness as technology. Everything else builds from here.",
    specs: [
      { label: "Principle", value: "Non-Identification" },
      { label: "Stance", value: "Witness" },
      { label: "Loop", value: "Recursive" },
    ],
    features: [
      // ENHANCED: Renamed and deepened trinity explanation
      {
        title: "The Self-Modifying Codebase",
        desc: "Runtime — the witness field that observes. Code — the patterns, beliefs, behaviors that execute. \
          Coder — the authorship capacity that edits. Most systems optimize the code. Some examine the coder. \
          Few recognize the runtime as the substrate of both. This is the trinity of self-consciousness.",
      },
      {
        title: "Witnessing Without Attachment",
        desc: "Not dissociation — presence. The observer and the observed collapse into a single recursive field.",
      },
    ],
    cta: "Understand the Rule",
    ctaAction: { type: "external", target: "https://synchronocities.tryambakam.space" },
    alt: "The First Rule - Where Consciousness Begins",
  },

  // ==========================================================================
  // WING 12 — BEGIN JOURNEY: "The Noesis Awaits"
  // ==========================================================================
  {
    slug: "begin-journey",
    number: "12",
    title: "Begin\nJourney",
    subtitle: "The Noesis Awaits",
    // ENHANCED: Added The Quine principle, "not the beginning of a journey"
    description:
      "No prerequisites. No preparation required. The witness is already watching. \
      The system succeeds when you no longer need it. \
      This is not the beginning of a journey — it is the recognition of what has always been running. \
      The noesis awaits.",
    specs: [
      { label: "Status", value: "Ready" },
      { label: "Entry Point", value: "Witness" },
      { label: "Duration", value: "∞" },
    ],
    features: [
      {
        title: "No Prerequisites",
        desc: "You don't need to prepare. You don't need to be ready. The witness is already watching.",
      },
      // ENHANCED: Deepened with Ouroboros architecture reference
      {
        title: "The Recursive Return",
        desc: "Every ending is a beginning. Every beginning was preceded by an ending you didn't notice. \
          The Ouroboros architecture — not linear progress but recursive deepening. \
          Each cycle returns you to the same point at a different altitude. \
          The witness observes the recursion. The recursion transforms the witness.",
      },
    ],
    cta: "View Access Notes",
    ctaAction: { type: "modal", target: "access-points" },
    alt: "Begin Journey - The Noesis Awaits",
  },
];

// ============================================================================
// Utility Functions (Unchanged)
// ============================================================================

/** Map media URL → wing index. Returns -1 for supplementary images. */
export function getWingIndex(mediaUrl: string): number {
  // Handle new webp naming: B-00-hero-well-v1.webp (batch format)
  const batchMatch = mediaUrl.match(/B-(\d+)-/);
  if (batchMatch) {
    const num = Number.parseInt(batchMatch[1], 10);
    if (num >= 0 && num < WINGS.length) return num;
    return -1;
  }
  // Handle old PNG naming: WG-00-hero-v1.png
  const wgMatch = mediaUrl.match(/WG-(\d+)-/);
  if (wgMatch) {
    const num = Number.parseInt(wgMatch[1], 10);
    if (num >= 0 && num < WINGS.length) return num;
    return -1;
  }
  return -1;
}

// ============================================================================
// Export Comparison Helpers
// ============================================================================

/**
 * Quality Gate Checklist — Verify each wing before implementation:
 * 
 * - [ ] Brand voice: Reads as The Anatomist Who Sees Fractals
 * - [ ] Kha-Ba-La structural: Triad appears as architecture
 * - [ ] Source depth: Vault sources referenced internally
 * - [ ] No vault references: Zero "vault", "indexed", "filed in" in copy
 * - [ ] Vocabulary clean: No AVOID list words
 * - [ ] Non-pitch closure: Ending is structural/philosophical
 * - [ ] PubMed x Alex Grey: Clinical precision + visionary artistry
 */

export const QUALITY_GATES = {
  voice: "The Anatomist Who Sees Fractals",
  tone: ["grounded", "direct", "respectful-challenging"],
  principle: "PubMed x Alex Grey",
  framework: "Kha-Ba-La",
  avoid: [
    "journey",
    "path",
    "healing",
    "manifesting",
    "vibration",
    "authentic self",
    "higher self",
    "optimization",
    "hacks",
    "tribe",
    "community",
  ],
};

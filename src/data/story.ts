/**
 * Noesis story acts, public artifacts and the legacy-link crosswalk.
 *
 * Moved here from 10869.space (`src/content/story.ts`) on 23 Dec 2026. There these
 * records were filed under a `thoughtseed` mode and reached through `#thoughtseed/*`
 * links. That label belongs to the studio, so this realm is named `noesis` and every
 * link now points at a wing or at the lexicon.
 *
 * Public thesis and interface level only. Nothing here is rendered yet; the crosswalk
 * is the reference for the redirects kept on 10869.space.
 */

import { LEXICON_PATH } from "./frameworks";

export type StoryActId = "threshold" | "proof" | "method" | "origin" | "cabinet" | "invite";

export interface StoryAct {
  act: StoryActId;
  realm: "noesis";
  eyebrow: string;
  titleLines: readonly string[];
  bodyBeats: readonly string[];
  /** One-line thesis for the act. */
  signal: string;
  cta: { label: string; href: string };
}

export type SourceArtifactType = "manifesto" | "interactive-tool" | "identity-protocol";

export interface SourceArtifact {
  slug: string;
  project: string;
  thesis: string;
  publicArtifactType: SourceArtifactType;
  link: { label: string; href: string };
  privacyNote: string;
}

/**
 * Where each old `#thoughtseed/<act>` link on 10869.space lands here.
 * Anything not listed lands on the lexicon index.
 */
export const legacyHashCrosswalk: Readonly<Record<StoryActId, string>> = {
  threshold: "/#hero",
  proof: LEXICON_PATH,
  method: "/#first-rule",
  origin: "/#first-rule",
  cabinet: LEXICON_PATH,
  invite: "/#begin-journey",
};

export const legacyHashFallback = LEXICON_PATH;

export const storyActs: readonly StoryAct[] = [
  {
    act: "threshold",
    realm: "noesis",
    eyebrow: "Source threshold",
    titleLines: ["Identity", "Is Software"],
    bodyBeats: [
      "The source layer opens as a protocol for reading patterns clearly.",
      "Its public surface is symbolic, technical, and careful about what it reveals.",
    ],
    signal: "Identity is software.",
    cta: { label: "Enter source", href: legacyHashCrosswalk.threshold },
  },
  {
    act: "proof",
    realm: "noesis",
    eyebrow: "Public artifacts",
    titleLines: ["Signals", "Not Secrets"],
    bodyBeats: [
      "The proof is in public language systems, interactive surfaces, and reusable frames.",
      "Artifacts should reveal thesis and craft without exposing editorial backstory.",
    ],
    signal: "Artifacts can prove the thesis without over-disclosing.",
    cta: { label: "View artifacts", href: legacyHashCrosswalk.proof },
  },
  {
    act: "method",
    realm: "noesis",
    eyebrow: "Witness method",
    titleLines: ["Debug", "Then Rewrite"],
    bodyBeats: [
      "The method treats inherited patterns as readable systems.",
      "The public version stays at the level of model, protocol, and practice.",
    ],
    signal: "Observation becomes authorship.",
    cta: { label: "Read method", href: legacyHashCrosswalk.method },
  },
  {
    act: "origin",
    realm: "noesis",
    eyebrow: "Origin map",
    titleLines: ["Map", "Territory", "Witness"],
    bodyBeats: [
      "The origin story is framed as a map-making practice.",
      "It keeps the personal signal poetic and public-safe.",
    ],
    signal: "The map is public; the interior stays bounded.",
    cta: { label: "Trace origin", href: legacyHashCrosswalk.origin },
  },
  {
    act: "cabinet",
    realm: "noesis",
    eyebrow: "Source cabinet",
    titleLines: ["Motifs", "Frameworks", "Tools"],
    bodyBeats: [
      "The cabinet holds public motifs, research lanes, and artifact references.",
      "It is an index for future modules, not a disclosure surface.",
    ],
    signal: "The cabinet holds motifs, tools, and references.",
    cta: { label: "Open cabinet", href: legacyHashCrosswalk.cabinet },
  },
  {
    act: "invite",
    realm: "noesis",
    eyebrow: "Careful contact",
    titleLines: ["Bring", "A Real Question"],
    bodyBeats: [
      "The close invites inquiry without turning the source layer into a spectacle.",
      "The call to action stays calm, deliberate, and bounded.",
    ],
    signal: "Inquiry stays bounded and careful.",
    cta: { label: "Begin inquiry", href: legacyHashCrosswalk.invite },
  },
];

export const sourceArtifacts: readonly SourceArtifact[] = [
  {
    slug: "identity-is-software",
    project: "Tryambakam Noesis",
    thesis: "Identity can be treated as readable and rewritable software.",
    publicArtifactType: "manifesto",
    link: { label: "The lexicon", href: LEXICON_PATH },
    privacyNote: "Public thesis language only.",
  },
  {
    slug: "noesis-terminal",
    project: "Noesis OS",
    thesis: "A command surface can make the source layer navigable without over-explaining it.",
    publicArtifactType: "interactive-tool",
    link: { label: "Begin Journey", href: "/#begin-journey" },
    privacyNote: "Interface behavior and public copy only.",
  },
  {
    slug: "consciousness-handshake",
    project: "Tryambakam Noesis",
    thesis: "An AI can address an archetypal profile when the profile is modeled as protocol.",
    publicArtifactType: "identity-protocol",
    link: { label: "The First Rule", href: "/#first-rule" },
    privacyNote: "Protocol framing only.",
  },
];

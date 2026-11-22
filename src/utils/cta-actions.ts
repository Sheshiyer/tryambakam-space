import type { CTAAction } from "../wing-page/data";

export interface CTACallbacks {
  openModal?: (modalId: string) => void;
  navigate?: (route: string) => void;
  onClose?: () => void;
}

export const CTA_MODAL_CONTENT = {
  "field-initiation": {
    title: "Field Initiation",
    body: "Begin with a 90-second breath check, then choose the engine lens that best matches your current state.",
  },
  "biosensor-dashboard": {
    title: "Financial Biosensor — Capability Notes",
    body: "A source-defined composition of five lenses with optional supplied HRV. This page uses illustrative values and does not connect to a sensor or market feed. Product access and input qualification remain under review.",
  },
  "agents-detail": {
    title: "Witness Agents",
    body: "Pichet holds the container. Aletheos surfaces what is concealed. The pair turns structure and flow into practice.",
  },
  "protocol-launcher": {
    title: "Protocol Scope",
    body: "The catalog has 16 entries: Entry 1–4, Cultivation 5–9, Integration 10–13 and Independence 14–16. Full practice recipes and a guided progression runner are separate deliverables. This note does not start a protocol.",
  },
  "product-grid": {
    title: "Offer Status",
    body: "Bioalchemy is consultation-led, with separately qualified retail collections. The six catalog concepts do not establish stock, prices or availability. Kopina is a loincloth-inspired foundational garment; its first waitlist is intended for Generators and Manifesting Generators. No reservation is created here.",
  },
  "inquiry-notes": {
    title: "The Retained Inquiry",
    body: "Commentary on Dharma, Artha, Kama and Moksha continues. The original Bitcoin wallet puzzle is parked. No wallet access or reward is offered here; the next deliverable is an editorial map of the commentaries.",
  },
  "access-points": {
    title: "Access Points",
    body: "Open the engine map, read Somatic Canticles, enter the Noesis terminal, or return to the writing archive.",
  },
} as const;

export type CTAModalId = keyof typeof CTA_MODAL_CONTENT;

export function isCTAModalId(value: string): value is CTAModalId {
  return Object.prototype.hasOwnProperty.call(CTA_MODAL_CONTENT, value);
}

export function getCTAHref(action: CTAAction): string {
  if (action.type === "external") return action.target;
  return `#${action.target}`;
}

export function openCTAModal(modalId: string): void {
  window.dispatchEvent(new CustomEvent("tn:cta-modal", { detail: { modalId } }));
}

export function navigateToRoute(route: string): void {
  window.location.hash = route.startsWith("#") ? route.slice(1) : route;
}

export function createCTACallbacks(onClose?: () => void): CTACallbacks {
  return {
    openModal: openCTAModal,
    navigate: navigateToRoute,
    onClose,
  };
}

export function dispatchCTA(action: CTAAction, callbacks: CTACallbacks = createCTACallbacks()): void {
  switch (action.type) {
    case "modal":
      (callbacks.openModal ?? openCTAModal)(action.target);
      break;
    case "route":
      if (callbacks.navigate) {
        callbacks.navigate(action.target);
      } else {
        navigateToRoute(action.target);
      }
      break;
    case "external":
      window.open(action.target, "_blank", "noopener,noreferrer");
      break;
    case "scroll": {
      const el = document.getElementById(action.target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (callbacks.navigate) {
        callbacks.navigate(action.target);
      } else {
        navigateToRoute(action.target);
      }
      break;
    }
  }
}

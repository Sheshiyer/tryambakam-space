export interface Product {
  id: string;
  category: string;
  engineConnection: string;
  description: string;
  materials: string;
  availability: string;
  imageUrl: string | null;
}

export const PRODUCTS: Product[] = [
  {
    id: "sacred-burnables",
    category: "Sacred Burnables",
    engineConnection: "Consultation-led Bioalchemy — candidate preparation",
    description:
      "A proposed collection of botanicals and incense for ritual practice. Preparation, intended use and any retail eligibility require separate qualification.",
    materials: "Proposed: herbs, resins and woods",
    availability: "Not available to reserve",
    imageUrl: "/artworks/products/product-sacred-burnables.png",
  },
  {
    id: "kopina-phasion",
    category: "Kopina",
    engineConnection: "Foundational garment — first waitlist in planning",
    description:
      "A loincloth-inspired foundational garment. The first waitlist is intended for Generators and Manifesting Generators; garment specifications and launch details remain under review.",
    materials: "Garment specification under review",
    availability: "Not available to reserve",
    imageUrl: null,
  },
  {
    id: "essential-oil-attars",
    category: "Essential Oil Attars",
    engineConnection: "Ritual practice — candidate collection",
    description:
      "A proposed attar and oil collection. Formula, intended use, sourcing and retail suitability remain to be qualified.",
    materials: "Proposed: essential oils and attar preparations",
    availability: "Not available to reserve",
    imageUrl: "/artworks/products/product-attars.png",
  },
  {
    id: "orgonite-pyramids",
    category: "Orgonite Pyramids",
    engineConnection: "Contemplative objects — candidate collection",
    description:
      "A proposed collection of pyramidal ritual objects. The concept does not establish a measurable effect on the body or its surroundings.",
    materials: "Proposed: resin, metal and crystals",
    availability: "Not available to reserve",
    imageUrl: "/artworks/products/product-orgonite.png",
  },
  {
    id: "crystal-arrays",
    category: "Crystal Arrays",
    engineConnection: "Geometry and attention — candidate collection",
    description:
      "A proposed arrangement of crystals and geometric forms for attention and contemplation. Final designs, materials and availability remain under review.",
    materials: "Proposed: crystals, wood and brass",
    availability: "Not available to reserve",
    imageUrl: "/artworks/products/product-crystals.png",
  },
  {
    id: "resonance-pendants",
    category: "Resonance Pendants",
    engineConnection: "Ritual practice — candidate collection",
    description:
      "A proposed wearable reminder of practice using symbolic forms. Final design, material specification and availability remain under review.",
    materials: "Proposed: metal, cord and engraved symbol",
    availability: "Not available to reserve",
    imageUrl: "/artworks/products/product-pendants.png",
  },
];

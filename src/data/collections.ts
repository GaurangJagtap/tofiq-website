export interface Collection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  coverImage: string;
  room: "living" | "bedroom" | "dining" | "heritage" | "modular";
}

export const collections: Collection[] = [
  {
    id: "living-room-suite",
    name: "Living Room Showcase",
    slug: "living-room",
    tagline: "The Heart of the Contemporary Home",
    description: "An immersive ensemble of handcrafted sheesham sofas, brass-studded TV media credenzas, and ornate console tables curated for refined entertainment and relaxed living.",
    coverImage: "/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg",
    room: "living",
  },
  {
    id: "royal-maharaja-jhulas",
    name: "Royal Maharaja Swings",
    slug: "royal-swings",
    tagline: "Regal Heritage & Suspended Comfort",
    description: "Grand indoor swings sculpted from solid sheesham timbers with floral architraves and solid cast brass suspension chains, evoking the courtyards of royal havelis.",
    coverImage: "/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png",
    room: "heritage",
  },
  {
    id: "brass-inlaid-artisan-series",
    name: "Brass Inlaid & Tile Artisan Series",
    slug: "brass-inlaid",
    tagline: "Fine Metalwork Meets Seasoned Timber",
    description: "Handcrafted storage cabinets and entertainment credenzas marrying hand-hammered brass sheeting, painted ceramic tiles, and natural wood grain.",
    coverImage: "/furniture/Cabinet/Cabinets brass design Shisham wood Size 78 inch length 36 inch height 16 inch depth.png",
    room: "living",
  },
  {
    id: "bedroom-sanctuary",
    name: "Sanctuary Bedroom Suite",
    slug: "bedroom-sanctuary",
    tagline: "Commanding Warmth & Restful Quietude",
    description: "Substantial king-size beds with hydraulic lift storage paired with 72-inch tall solid timber wardrobes, providing architectural elegance and functional quietude.",
    coverImage: "/furniture/Bed/Bed king size hydraulic Size 72x78.png",
    room: "bedroom",
  },
  {
    id: "dining-crockery-curations",
    name: "Dining & Crockery Displays",
    slug: "dining-displays",
    tagline: "Celebrating Heirloom Hospitality",
    description: "Stately 72-inch tall glass-fronted display dressers hand-crafted in seasoned teak and sheesham to showcase precious chinaware and curated home accessories.",
    coverImage: "/furniture/Crockery unit/Crockery unit brass design Teak wood Size 72 inch height 36 inch length 16 inch depth.png",
    room: "dining",
  },
  {
    id: "modular-interiors",
    name: "Modular Interiors",
    slug: "modular-interiors",
    tagline: "Precision-Fitted Contemporary Spaces",
    description: "Custom-measured modular kitchens, floor-to-ceiling loft wardrobes, and backlit vanity dressing units engineered for sleek functionality and clean modern aesthetics.",
    coverImage: "/furniture/Modular/contemporary-two-tone-modular-kitchen-navy-blue-white.png",
    room: "modular",
  },
];

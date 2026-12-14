export interface Category {
  id: string;
  name: string;
  slug: string;
  room: "living" | "bedroom" | "dining" | "decor" | "modular" | "all";
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: "sofas",
    name: "Sofas & Seating",
    slug: "sofas",
    room: "living",
    tagline: "The Anchor of Your Living Room",
    description: "Hand-carved sheesham wood sofas, brass tile insets, Roman daybeds, and plush 3+1+1 seating suites designed for commanding living rooms.",
    image: "/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg",
    itemCount: 7,
    featured: true,
  },
  {
    id: "tv-units",
    name: "TV & Entertainment Units",
    slug: "tv-units",
    room: "living",
    tagline: "Architectural Media Consoles",
    description: "Solid sheesham entertainment credenzas featuring intricate hand-carved panels, ceramic tile inlays, and antiqued brass drawer hardware.",
    image: "/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png",
    itemCount: 6,
    featured: true,
  },
  {
    id: "cabinets",
    name: "Cabinets & Sideboards",
    slug: "cabinets",
    room: "living",
    tagline: "Heritage Storage Centerpieces",
    description: "Magnificent solid wood credenzas, cane-front cupboards, and brass-embellished storage units in versatile 39\" to 78\" proportions.",
    image: "/furniture/Cabinet/Cabinets brass design Shisham wood Size 78 inch length 36 inch height 16 inch depth.png",
    itemCount: 9,
    featured: true,
  },
  {
    id: "console-tables",
    name: "Console & Accent Tables",
    slug: "console-tables",
    room: "living",
    tagline: "Entryway & Living Accents",
    description: "Slender solid sheesham console tables with brass ornamentation, designed to elevate foyers, hallways, and living room vignettes.",
    image: "/furniture/Consol table/Consol table brass design Shisham wood Size 60 inch length 30 inch height 20 inch depth.png",
    itemCount: 3,
    featured: true,
  },
  {
    id: "jhulas",
    name: "Jhulas & Royal Swings",
    slug: "jhulas",
    room: "living",
    tagline: "Grand Rajasthani Courtyard Luxury",
    description: "Regal sheesham wood indoor swings with full artisan hand-carvings and heavy solid brass suspension chains.",
    image: "/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png",
    itemCount: 3,
    featured: true,
  },
  {
    id: "beds",
    name: "Beds & Bedroom Suites",
    slug: "beds",
    room: "bedroom",
    tagline: "Sanctuary of Restful Luxury",
    description: "Commanding 72x78 king-size solid sheesham wood beds featuring integrated hydraulic lift storage and hand-rubbed timber finishes.",
    image: "/furniture/Bed/Bed king size hydraulic Size 72x78.png",
    itemCount: 3,
    featured: true,
  },
  {
    id: "wardrobes",
    name: "Wardrobes & Almirahs",
    slug: "wardrobes",
    room: "bedroom",
    tagline: "Grand Architectural Armoires",
    description: "Substantial 72-inch tall solid wood armoires with traditional joint construction, hanging rails, and internal drawers.",
    image: "/furniture/Wardrobe/Wardrobe 72 inch height 36 inch length 16 inch depth.png",
    itemCount: 4,
    featured: true,
  },
  {
    id: "crockery-units",
    name: "Crockery & Dining Displays",
    slug: "crockery-units",
    room: "dining",
    tagline: "Curated Dining Showcases",
    description: "Tall glass and wood display units crafted in teak and sheesham wood with brass inlays, honoring heirloom dining collections.",
    image: "/furniture/Crockery unit/Crockery unit brass design Teak wood Size 72 inch height 36 inch length 16 inch depth.png",
    itemCount: 4,
    featured: true,
  },
  {
    id: "mandirs",
    name: "Home Mandirs & Sacred Spaces",
    slug: "mandirs",
    room: "living",
    tagline: "Devotional Craftsmanship",
    description: "Sacred prayer sanctuaries sculpted in solid sheesham wood with relief carvings, bell-brass accents, and ceremonial storage drawers.",
    image: "/furniture/Mandir/Mandir tiles brass design Shisham wood Size 72 inch height 36 inch length 16 inch depth.png",
    itemCount: 3,
    featured: true,
  },
  {
    id: "mirrors",
    name: "Mirrors & Architectural Decor",
    slug: "mirrors",
    room: "decor",
    tagline: "Reflective Focal Points",
    description: "Substantial carved timber mirror frames with vintage haveli moldings, adding light, depth, and character to any wall.",
    image: "/furniture/Mirror/Mirror frame.png",
    itemCount: 1,
    featured: false,
  },
  {
    id: "dining-tables",
    name: "Dining Tables & Sets",
    slug: "dining-tables",
    room: "dining",
    tagline: "Heirloom Family Dining",
    description: "Solid Sheesham wood dining tables with ceramic tile inlays in 4-seater, 6-seater, and 8-seater configurations for festive gatherings.",
    image: "/furniture/Dining Table/Dining table tiles design Shisham wood six seater Size 60x36x30.png",
    itemCount: 3,
    featured: true,
  },
  {
    id: "bar-units",
    name: "Bar Units & Cabinets",
    slug: "bar-units",
    room: "living",
    tagline: "Compact Entertainer's Bar",
    description: "Solid Sheesham wood fold-out bar cabinets with dedicated wine bottle racks, stemware glass holders, and expandable serving counters.",
    image: "/furniture/Bar unit/Bar unit shisham wood Close size 42 inch height 36 inch length 20 inch depth Open size 41 inch height 71 inch length.png",
    itemCount: 1,
    featured: true,
  },
  {
    id: "center-tables",
    name: "Center & Coffee Tables",
    slug: "center-tables",
    room: "living",
    tagline: "Conversational Living Anchors",
    description: "Handcrafted coffee tables and nesting stool tables in solid Sheesham timber adorned with traditional ceramic tile inlays.",
    image: "/furniture/Center Table/Center table tiles design shisham wood Size 24x36 inch.png",
    itemCount: 2,
    featured: true,
  },
  {
    id: "modular-furniture",
    name: "Modular Furniture",
    slug: "modular-furniture",
    room: "modular",
    tagline: "Tailored Contemporary Living Spaces",
    description: "Custom-engineered modular kitchens, floor-to-ceiling wardrobes, and backlit vanity dressing units designed for sleek organization and modern everyday living.",
    image: "/furniture/Modular/contemporary-two-tone-modular-kitchen-navy-blue-white.png",
    itemCount: 4,
    featured: true,
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((c) => c.slug === slug);
};

export const getCategoriesByRoom = (room: "living" | "bedroom" | "dining" | "decor" | "modular"): Category[] => {
  return categories.filter((c) => c.room === room);
};

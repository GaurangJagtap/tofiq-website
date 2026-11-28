export type AvailabilityStatus = "Available" | "Reserved" | "Sold" | "Made to Order" | "Enquiry Only";

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: string; // e.g. "antique-furniture", "wooden-cabinets", etc.
  categoryName: string;
  collection: string; // e.g. "royal-collection", "heritage-collection", etc.
  collectionName: string;
  price?: number;
  priceFormatted?: string;
  currency: string;
  availability: AvailabilityStatus;
  shortDescription: string;
  description: string;
  images: string[];
  material: string;
  colour: string;
  finish: string;
  dimensions: string;
  weight?: string;
  origin?: string;
  condition?: string;
  careInstructions?: string;
  featured?: boolean;
  isNewArrival?: boolean;
  createdAt: string;
}

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "royal-carved-wooden-cabinet",
    name: "Royal Carved Wooden Cabinet",
    sku: "ANT-CAB-0101",
    category: "wooden-cabinets",
    categoryName: "Wooden Cabinets & Almirahs",
    collection: "royal-collection",
    collectionName: "Royal Collection",
    price: 145000,
    priceFormatted: "₹1,45,000",
    currency: "INR",
    availability: "Available",
    shortDescription: "Majestic reclaimed teakwood cabinet with hand-carved floral lattice motifs and original brass fittings.",
    description: "A commanding statement piece hand-sculpted by regional woodcarvers using seasoned solid teakwood. This architectural cabinet features dual lattice carved doors, aged iron latching mechanisms, and spacious internal shelving. Preserving its natural wood grain with an organic beeswax finish, it acts as an anchor in both traditional and warm modern interiors.",
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Seasoned Reclaimed Teakwood & Cast Brass",
    colour: "Warm Honey & Walnut Tone",
    finish: "Hand-rubbed Natural Beeswax Finish",
    dimensions: "78\" H x 46\" W x 20\" D",
    weight: "82 kg approx.",
    origin: "Rajasthan, India",
    condition: "Restored antique condition with charming natural patina",
    careInstructions: "Dust regularly with a dry microfibre cloth. Avoid direct sun exposure and harsh chemical cleaners. Periodic waxing with natural clear beeswax preserves the luster.",
    featured: true,
    isNewArrival: false,
    createdAt: "2026-01-15",
  },
  {
    id: "prod-002",
    slug: "vintage-heritage-lounge-chair",
    name: "Vintage Heritage Lounge Chair",
    sku: "VNT-CHR-0102",
    category: "chairs-seating",
    categoryName: "Chairs & Seating",
    collection: "vintage-collection",
    collectionName: "Vintage Collection",
    price: 38000,
    priceFormatted: "₹38,000",
    currency: "INR",
    availability: "Available",
    shortDescription: "Mid-century inspired plantation lounge chair with woven natural cane backing and solid sheesham frame.",
    description: "Designed for leisure and timeless grace, this armchair pairs solid turned sheesham woodwork with hand-woven octagonal rattan caning. The gently contoured armrests and reclined ergonomic stance create an inviting seat that complements minimalist neutral living rooms.",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580481077195-c99981452296?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Solid Sheesham Wood & Natural Woven Rattan",
    colour: "Earthy Taupe Wood Grain",
    finish: "Matte Organic Polyurethane",
    dimensions: "34\" H x 26\" W x 30\" D (Seat Height: 16\")",
    weight: "14 kg",
    origin: "India",
    condition: "Exquisitely restored structure with freshly woven rattan",
    careInstructions: "Wipe with a damp cloth followed by a soft dry cloth. Keep rattan protected from prolonged direct rain or water soaking.",
    featured: true,
    isNewArrival: true,
    createdAt: "2026-02-10",
  },
  {
    id: "prod-003",
    slug: "traditional-wooden-jharokha-mirror",
    name: "Traditional Wooden Jharokha Mirror",
    sku: "ART-MIR-0103",
    category: "home-decor",
    categoryName: "Home Decor & Objects",
    collection: "artisan-collection",
    collectionName: "Artisan Collection",
    price: 24500,
    priceFormatted: "₹24,500",
    currency: "INR",
    availability: "Available",
    shortDescription: "Architectural wall mirror framed inside a hand-carved heritage balcony window with closing shutters.",
    description: "Reimagined from traditional architectural fenestration, this wall feature mirrors the grace of historical Indian balconies. Intricately carved architraves, functional wooden folding shutter doors, and a beveled center glass create an artistic conversation piece for hallways and foyers.",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Carved Sal Wood & High-clarity Silver Mirror Glass",
    colour: "Weathered Distressed Greige",
    finish: "Subtle Distressed Patina",
    dimensions: "38\" H x 24\" W x 4.5\" D",
    weight: "9 kg",
    origin: "Jodhpur, Rajasthan",
    condition: "Refurbished vintage architectural salvage",
    careInstructions: "Clean glass with gentle mirror spray. Clean wooden frame with soft bristle brush.",
    featured: true,
    isNewArrival: false,
    createdAt: "2026-01-20",
  },
  {
    id: "prod-004",
    slug: "antique-reclaimed-coffee-table",
    name: "Antique Reclaimed Wood Coffee Table",
    sku: "ANT-TBL-0104",
    category: "tables-desks",
    categoryName: "Antique Tables & Desks",
    collection: "heritage-collection",
    collectionName: "Heritage Collection",
    price: 52000,
    priceFormatted: "₹52,000",
    currency: "INR",
    availability: "Available",
    shortDescription: "Substantial low coffee table built from vintage structural timber beams with forged iron studding.",
    description: "Rooted in authentic character, this table is constructed using thick antique solid timbers salvaged from centuries-old architectural estates. The tabletop proudly exhibits honest distressing, natural cracks, mortise-and-tenon joins, and vintage hand-forged corner iron brackets.",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Salvaged Old-growth Teak & Hand-hammered Wrought Iron",
    colour: "Deep Natural Teak & Muted Charcoal Iron",
    finish: "Hand-buffed Oil Wax",
    dimensions: "18\" H x 48\" L x 28\" W",
    weight: "44 kg",
    origin: "India",
    condition: "Original rustic timber with treated sealed surface",
    careInstructions: "Use coasters for hot or moist beverages. Treat occasionally with mineral oil or natural teak wax.",
    featured: true,
    isNewArrival: false,
    createdAt: "2026-01-05",
  },
  {
    id: "prod-005",
    slug: "handcrafted-brass-studded-haveli-door",
    name: "Handcrafted Brass-Studded Haveli Door",
    sku: "HAV-DOR-0105",
    category: "heritage-doors",
    categoryName: "Heritage Doors & Archways",
    collection: "royal-collection",
    collectionName: "Royal Collection",
    price: 195000,
    priceFormatted: "₹1,95,000",
    currency: "INR",
    availability: "Enquiry Only",
    shortDescription: "Monumental antique double entryway door featuring relief-carved geometric panels and solid brass medallions.",
    description: "An extraordinary artifact of grand architectural stature. This double door ensemble features deep chamfered panels, defensive brass spiked studs (kheel), heavy iron strap hinges, and floral lintel crest carvings. Ideal as an opulent main entryway or framed as monumental wall art.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Old-growth Shorea Wood & Cast Solid Brass",
    colour: "Dark Aged Amber & Antiqued Brass",
    finish: "Preserved Architectural Patina",
    dimensions: "88\" H x 54\" W x 5\" D (Frame included)",
    weight: "115 kg",
    origin: "Shekhawati, Rajasthan",
    condition: "Original architectural condition, structurally fortified",
    careInstructions: "Dust regularly. Brass elements may be treated with brass polish if higher shine is preferred or left alone for aged patina.",
    featured: true,
    isNewArrival: true,
    createdAt: "2026-02-01",
  },
  {
    id: "prod-006",
    slug: "vintage-fluted-sideboard-credenza",
    name: "Vintage Fluted Sideboard Credenza",
    sku: "VNT-CRD-0106",
    category: "wooden-cabinets",
    categoryName: "Wooden Cabinets & Almirahs",
    collection: "vintage-collection",
    collectionName: "Vintage Collection",
    price: 86000,
    priceFormatted: "₹86,000",
    currency: "INR",
    availability: "Available",
    shortDescription: "Low-profile transitional credenza with fluted timber door faces and warm brass hardware.",
    description: "Blending vintage rhythm with contemporary low-slung lines, this four-door console offers ample dining or media storage. The textured vertical fluting creates dynamic light and shadow across the warm wooden facade.",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Seasoned Mango Wood & Antique Brass Hardware",
    colour: "Natural Bleached Oak & Greige Undertone",
    finish: "Protective Satin Matte Sealant",
    dimensions: "32\" H x 68\" W x 18\" D",
    weight: "58 kg",
    origin: "India",
    condition: "Artisan-built using seasoned vintage timber",
    careInstructions: "Wipe with dry cotton cloth. Avoid acidic spillages.",
    featured: true,
    isNewArrival: false,
    createdAt: "2026-01-28",
  },
  {
    id: "prod-007",
    slug: "artisan-carved-pillar-pedestal",
    name: "Artisan Carved Pillar Pedestal",
    sku: "ART-PED-0107",
    category: "home-decor",
    categoryName: "Home Decor & Objects",
    collection: "artisan-collection",
    collectionName: "Artisan Collection",
    price: 18500,
    priceFormatted: "₹18,500",
    currency: "INR",
    availability: "Available",
    shortDescription: "Salvaged palace courtyard pillar base repurposed as a sculptural display stand or plant plinth.",
    description: "Carved with lotus blossom motifs at the capital and ribbed geometric facets along the shaft, this solid wooden pillar pedestal adds vertical interest to corners and displays art vessels with timeless prominence.",
    images: [
      "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Solid Hardwood",
    colour: "Muted Weathered Ash & Grey",
    finish: "Wire-brushed Raw Texture",
    dimensions: "36\" H x 12\" Diameter",
    weight: "16 kg",
    origin: "Rajasthan, India",
    condition: "Authentic aged salvage piece",
    careInstructions: "Dust with dry cloth.",
    featured: false,
    isNewArrival: true,
    createdAt: "2026-02-12",
  },
  {
    id: "prod-008",
    slug: "colonial-cane-dining-chairs-set",
    name: "Colonial Cane Dining Chairs (Set of 2)",
    sku: "COL-CHR-0108",
    category: "chairs-seating",
    categoryName: "Chairs & Seating",
    collection: "heritage-collection",
    collectionName: "Heritage Collection",
    price: 46000,
    priceFormatted: "₹46,000",
    currency: "INR",
    availability: "Available",
    shortDescription: "Pair of colonial plantation dining chairs with curved crest rails and fine woven cane seating.",
    description: "Evoking the refined proportions of Anglo-Indian salon seating, these chairs feature saber legs, gently curved back supports, and woven natural cane seats that offer breathable comfort for elevated dining settings.",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Solid Rosewood & Natural Cane",
    colour: "Warm Rich Walnut",
    finish: "Hand-polished French Shellac",
    dimensions: "37\" H x 21\" W x 22\" D (Each)",
    weight: "8 kg each",
    origin: "India",
    condition: "Carefully restored joinery and freshly re-caned",
    careInstructions: "Dust regularly. Use felt floor protectors under chair legs.",
    featured: false,
    isNewArrival: false,
    createdAt: "2026-01-18",
  },
  {
    id: "prod-009",
    slug: "traditional-brass-cladded-chest",
    name: "Traditional Brass-Cladded Chest (Damchiya)",
    sku: "DAM-CST-0109",
    category: "wooden-cabinets",
    categoryName: "Wooden Cabinets & Almirahs",
    collection: "royal-collection",
    collectionName: "Royal Collection",
    price: 112000,
    priceFormatted: "₹1,12,000",
    currency: "INR",
    availability: "Reserved",
    shortDescription: "Historic dowry chest with embossed repoussé brass sheets and hand-hammered iron studs.",
    description: "A remarkable collector's piece historically given as bridal dowry furniture. Every surface is clad in floral and avian embossed brass sheeting over a massive timber foundation, standing upon carved zoomorphic feet.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    material: "Solid Teak & Hand-embossed Brass Metalwork",
    colour: "Antiqued Brass with Deep Teak Trim",
    finish: "Aged Metal Patina",
    dimensions: "36\" H x 44\" W x 26\" D",
    weight: "56 kg",
    origin: "Gujarat / Rajasthan Border",
    condition: "Historical piece with original brass ornamentation intact",
    careInstructions: "Wipe with a soft dry cloth. Avoid moisture on metal panels.",
    featured: false,
    isNewArrival: false,
    createdAt: "2026-01-08",
  },
];

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.featured);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getRelatedProducts = (currentProductId: string, category: string, limit = 4): Product[] => {
  return products
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, limit);
};

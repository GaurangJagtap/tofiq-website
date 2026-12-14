export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: string; // e.g. "sofas", "tv-units", "cabinets", "beds", etc.
  categoryName: string;
  room: "living" | "bedroom" | "dining" | "decor" | "modular";
  collection: string;
  collectionName: string;
  description: string;
  shortDescription: string;
  images: string[];
  
  // Specifications extracted truthfully from filenames / existing sources
  material?: string;
  dimensions?: string;
  size?: string;
  colour?: string;
  finish?: string;
  feature?: string;
  
  featured?: boolean;
  isLivingHero?: boolean;
}

export const products: Product[] = [
  // ==========================================
  // SOFAS & LIVING ROOM SEATING (7 Products)
  // ==========================================
  {
    id: "tofiq-sofa-01",
    slug: "sheesham-wood-carved-sofa",
    name: "Artisan Hand-Carved Sheesham Wood Sofa",
    sku: "TF-SOF-001",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Majestic solid sheesham wood sofa with deep hand-carved floral crestings, contoured armrests, and heirloom proportions.",
    description: "Anchor your living space with this commanding hand-carved solid sheesham wood sofa. Master woodworkers shape each floral relief and contoured cresting by hand, highlighting the organic beauty and warm tonal gradients of solid Indian rosewood. Perfectly paired with neutral linens or velvet upholstery for a sophisticated, enduring living room statement.",
    images: [
      "/furniture/Sofa/gemini-2.5-flash-image_Create_a_premium_photorealistic_interior_lifestyle_photograph_featuring_this_tra-0.jpg.jpeg",
      "/furniture/Sofa/Sofa carving sheesham wood.png"
    ],
    material: "Solid Sheesham Wood",
    feature: "Hand-Carved Artisan Woodwork",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-sofa-02",
    slug: "sofa-set-three-plus-one-plus-one",
    name: "Classic Living Room Sofa Suite (3+1+1 Set)",
    sku: "TF-SOF-002",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Complete five-seater living room sofa suite featuring a three-seater sofa paired with two matching single-seater armchairs.",
    description: "Designed for comfortable family gatherings and gracious hosting, this 3+1+1 sofa suite combines generous seating dimensions with supportive back cushions, two coordinated single-seater armchairs, and balanced wooden detailing. Its cohesive design creates an immediate sense of harmony in modern living rooms and formal sitting lounges.",
    images: [
      "/furniture/Sofa/sofa-set-3-1-1.jpeg"
    ],
    size: "3+1+1 Seater Suite (5 Seats Total)",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-sofa-03",
    slug: "roman-sofa-tiles-brass-design-sheesham",
    name: "Roman Daybed Sofa with Ceramic Tiles & Brass Accents",
    sku: "TF-SOF-003",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Sculptural Roman chaise daybed in solid sheesham wood ornamented with decorative tile panels and embossed brasswork.",
    description: "Inspired by classical Roman chaise silhouettes, this low-profile daybed sofa is built from rich solid sheesham timber. Ornamental ceramic tile inserts and gleaming brass embellishments along the apron and arm facets elevate it into a singular artistic focal point for bay windows, drawing rooms, or master dressing suites.",
    images: [
      "/furniture/Sofa/Roman sofa tiles brass design Sheesham wood.png"
    ],
    material: "Solid Sheesham Wood, Brass & Ceramic Tiles",
    feature: "Tile Inlay & Brass Embellishments",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-sofa-04",
    slug: "roman-sofa-sheesham-wood-simple",
    name: "Roman Daybed Sofa in Natural Sheesham Wood",
    sku: "TF-SOF-004",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Clean-lined Roman daybed highlighting the honest beauty, flowing grain, and warm amber tones of solid sheesham timber.",
    description: "A tribute to understated timber craftsmanship, this simple Roman daybed features clean geometric lines and a contoured backrest that puts the natural swirl and depth of Indian rosewood on full display. Ideal as a versatile secondary seating lounge in minimalist living rooms or sunlit reading nooks.",
    images: [
      "/furniture/Sofa/Roman sofa sheesham wood simple design.png"
    ],
    material: "Solid Sheesham Wood",
    featured: false,
    isLivingHero: true,
  },
  {
    id: "tofiq-sofa-05",
    slug: "couch-tiles-design-45-inch",
    name: "Compact Accent Couch with Hand-Painted Tiles",
    sku: "TF-SOF-005",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "45-inch solid wood accent couch featuring decorative ceramic tile insets and ergonomically proportioned armrests.",
    description: "Crafted for intimate spaces, foyers, or bedroom seating, this 45-inch bench sofa pairs solid timber construction with colorful glazed tile inserts. Its comfortable 16-inch seating height and supportive 24-inch armrests provide both visual charm and cozy daily comfort.",
    images: [
      "/furniture/Sofa/Couch tiles design Size 45 inch length sitting height 16 inch hand rest height 24 inch Depth 18 inch.png"
    ],
    dimensions: "45\" Length x 18\" Depth | Seat Height: 16\" | Armrest: 24\"",
    feature: "Ceramic Tile Accent Inlay",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-sofa-06",
    slug: "sheesham-wood-carving-sofa-individual",
    name: "Artisan Hand-Carved Sheesham Single Seater",
    sku: "TF-SOF-006",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Traditional solid sheesham armchair with deep floral crestings and turned legs for statement living room seating.",
    description: "An individually sculpted accent chair designed to coordinate with the carved sheesham living room collection. Solid turned legs, shaped back splats, and hand-rubbed timber polish bring tactile luxury to your living room seating group.",
    images: [
      "/furniture/Sofa/Sofa carving sheesham wood.png"
    ],
    material: "Solid Sheesham Wood",
    featured: false,
    isLivingHero: true,
  },
  {
    id: "tofiq-sofa-07",
    slug: "traditional-low-lounge-settee",
    name: "Heritage Low-Profile Living Room Settee",
    sku: "TF-SOF-007",
    category: "sofas",
    categoryName: "Sofas & Seating",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Low-slung wooden settee showcasing warm aged wood tones and traditional Indian mortise joinery.",
    description: "Rooted in authentic haveli lounge aesthetics, this low settee offers deep comfort and relaxed seating. Handcrafted from dense solid hardwood and hand-finished with organic wax, it creates an inviting atmosphere in formal and casual living spaces alike.",
    images: [
      "/furniture/Sofa/1795850868958.png"
    ],
    material: "Solid Hardwood",
    featured: false,
    isLivingHero: false,
  },

  // ==========================================
  // TV & MEDIA ENTERTAINMENT UNITS (6 Products)
  // ==========================================
  {
    id: "tofiq-tv-01",
    slug: "tv-unit-shisham-wood-brass-design-72",
    name: "Grand Sheesham Wood TV Console with Brass Design (72\")",
    sku: "TF-TV-001",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "72-inch wide solid sheesham entertainment credenza embellished with hand-embossed brass sheets and dual media shelves.",
    description: "Command your home entertainment wall with this 72-inch solid sheesham TV unit. Intricate repoussé brass sheets adorn the cupboard doors, offering concealed storage for components and wires, while the expansive timber top comfortably supports ultra-wide television screens.",
    images: [
      "/furniture/TV unit/TV unit shisham wood brass design 72x24x16.png"
    ],
    material: "Solid Sheesham Wood & Embossed Brass",
    dimensions: "72\" Length x 24\" Height x 16\" Depth",
    feature: "Embossed Brass Door Panels",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-tv-02",
    slug: "tv-unit-shisham-wood-tiles-brass-72",
    name: "Artisan TV Credenza with Tiles & Brass Design (72\")",
    sku: "TF-TV-002",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "72-inch solid sheesham media sideboard featuring a curated combination of hand-painted tiles and polished brass accents.",
    description: "A masterwork of mixed materials, this 72-inch TV console pairs rich sheesham timber with vibrant ceramic tile medallions and brass studding. Spacious internal shelving and dedicated wire cutouts ensure seamless modern functionality behind an artisan facade.",
    images: [
      "/furniture/TV unit/TV unit shisham wood tiles brass design Size 72L H 24 D 16.png"
    ],
    material: "Solid Sheesham Wood, Ceramic Tiles & Brass",
    dimensions: "72\" Length x 24\" Height x 16\" Depth",
    feature: "Ceramic Tiles & Brass Trim",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-tv-03",
    slug: "tv-unit-shisham-wood-carving-60",
    name: "Carved Sheesham Wood Media Unit (60\")",
    sku: "TF-TV-003",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "60-inch solid sheesham TV unit adorned with delicate floral relief carvings across its storage fronts.",
    description: "Designed for mid-to-large living rooms, this 60-inch console features hand-chiseled floral friezes across solid sheesham door faces. The natural wood grain is sealed with a protective matte coat that resists heat and daily wear while highlighting the rich grain.",
    images: [
      "/furniture/TV unit/Tv unit shisham wood Carving design Size 60x24x16.png"
    ],
    material: "Solid Sheesham Wood",
    dimensions: "60\" Length x 24\" Height x 16\" Depth",
    feature: "Hand-Carved Relief Design",
    featured: false,
    isLivingHero: true,
  },
  {
    id: "tofiq-tv-04",
    slug: "tv-unit-shisham-wood-tiles-brass-60",
    name: "Sheesham Media Console with Tiles & Brass (60\")",
    sku: "TF-TV-004",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "60-inch low-profile entertainment unit featuring brass corners and ceramic tile paneling.",
    description: "This 60-inch TV console brings character to contemporary spaces through hand-fitted brass straps and artistic tiles. Its 24-inch viewing height is optimized for ergonomic television viewing from any living room sofa.",
    images: [
      "/furniture/TV unit/TV unit shisham wood tiles brass 60x24x16.png"
    ],
    material: "Solid Sheesham Wood, Brass & Ceramic Tiles",
    dimensions: "60\" Length x 24\" Height x 16\" Depth",
    featured: false,
    isLivingHero: true,
  },
  {
    id: "tofiq-tv-05",
    slug: "tv-unit-shisham-wood-tiles-design-60",
    name: "Sheesham Media Console with Ceramic Tiles (60\")",
    sku: "TF-TV-005",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "60-inch solid sheesham TV stand with colorful ceramic tile inserts and generous central media niches.",
    description: "An elegant blend of wood and ceramics, this 60-inch unit provides dedicated open compartments for media streaming devices along with closed cabinets for organizing cables and accessories.",
    images: [
      "/furniture/TV unit/TV unit shisham wood tiles design 60x24x16.png"
    ],
    material: "Solid Sheesham Wood & Ceramic Tiles",
    dimensions: "60\" Length x 24\" Height x 16\" Depth",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-tv-06",
    slug: "tv-unit-tall-tiles-brass-design-60",
    name: "Tall Sheesham TV Credenza with Tiles & Brass (60x36\")",
    sku: "TF-TV-006",
    category: "tv-units",
    categoryName: "TV & Entertainment Units",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Stately 36-inch high sheesham TV credenza with ample storage capacity, decorative tiles, and brass embellishments.",
    description: "Standing at a stately 36 inches high, this versatile entertainment credenza serves beautifully as a high-mounted TV base, dining room buffet, or living room storage centerpiece. Features deep internal cabinets and decorative brass medallions.",
    images: [
      "/furniture/TV unit/Tv unit tiles brass design shisham wood Size 60 inch length 36 inch height 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood, Brass & Ceramic Tiles",
    dimensions: "60\" Length x 36\" Height x 16\" Depth",
    featured: true,
    isLivingHero: true,
  },

  // ==========================================
  // CABINETS & SIDEBOARDS (9 Products)
  // ==========================================
  {
    id: "tofiq-cab-01",
    slug: "cabinets-brass-design-shisham-wood-78",
    name: "Grand Sheesham Wood Cabinet with Brass Inlay (78\")",
    sku: "TF-CAB-001",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "Magnificent 78-inch wide multi-door credenza hand-crafted in solid sheesham wood with brass relief detailing.",
    description: "An extraordinary anchor for expansive living spaces and dining halls. Spanning 78 inches in width, this grand cabinet combines massive solid sheesham timbers with hand-beaten brass sheeting and forged hardware. Provides cavernous internal shelving behind four solid doors.",
    images: [
      "/furniture/Cabinet/Cabinets brass design Shisham wood Size 78 inch length 36 inch height 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood & Cast Brass",
    dimensions: "78\" Length x 36\" Height x 16\" Depth",
    feature: "Hand-Embossed Brass Design",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-cab-02",
    slug: "cabinets-brass-design-shisham-wood-72",
    name: "Deep Sheesham Wood Cabinet with Brass Work (72x18\")",
    sku: "TF-CAB-002",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "Substantial 72-inch long sheesham sideboard with extra 18-inch depth and ornate brass facade ornamentation.",
    description: "With its deep 18-inch profile and 72-inch width, this substantial sideboard accommodates large tableware, linens, or media components with ease. Hand-applied brass panels catch and reflect room lighting with warm golden highlights.",
    images: [
      "/furniture/Cabinet/Cabinets brass design shisham wood size 72 inch length 36 inch height 18 inch depth.jpeg"
    ],
    material: "Solid Sheesham Wood & Brass",
    dimensions: "72\" Length x 36\" Height x 18\" Depth",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-cab-03",
    slug: "cabinets-tiles-brass-design-shisham-wood-72",
    name: "Sheesham Credenza with Tiles & Brass Work (72x39\")",
    sku: "TF-CAB-003",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "39-inch tall statement credenza in solid sheesham wood featuring colorful tile insets and antiqued brass studs.",
    description: "Crafted at a commanding 39-inch height, this 72-inch long credenza makes an impressive statement in living spaces. Hand-painted ceramic tiles provide delicate color contrast against the dark honey wood grain, reinforced with brass strapping.",
    images: [
      "/furniture/Cabinet/Cabinets tiles brass design shisham wood Size 72 inch length 39 inch height 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood, Ceramic Tiles & Brass",
    dimensions: "72\" Length x 39\" Height x 16\" Depth",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-cab-04",
    slug: "cabinets-brass-design-shisham-wood-60",
    name: "Sheesham Wood Storage Cabinet with Brass Inlay (60\")",
    sku: "TF-CAB-004",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "Versatile 60-inch solid sheesham storage cabinet featuring geometric brass inlays and hand-rubbed timber finish.",
    description: "A balanced 60-inch sideboard that fits effortlessly into mid-size dining rooms and living spaces. The solid sheesham woodwork is complemented by geometric brass metalwork, offering both hidden storage and a refined display surface.",
    images: [
      "/furniture/Cabinet/Cabinets brass design shisham wood Size 60 inch length 36 inch height 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood & Brass",
    dimensions: "60\" Length x 36\" Height x 16\" Depth",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-cab-05",
    slug: "cabinets-tiles-brass-shisham-wood-60",
    name: "Sheesham Cabinet with Tiles & Brass Medallions (60\")",
    sku: "TF-CAB-005",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "60-inch credenza combining solid sheesham wood, hand-painted ceramic tiles, and decorative brass hardware.",
    description: "Four panel doors embellished with floral ceramic tiles and hand-hammered brass fittings open to reveal spacious double-tier storage compartments, combining utilitarian capacity with heritage aesthetic warmth.",
    images: [
      "/furniture/Cabinet/Cabinets tiles brass shisham wood Size 60 inch length 36 inch height 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood, Brass & Ceramic Tiles",
    dimensions: "60\" Length x 36\" Height x 16\" Depth",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-cab-06",
    slug: "cabinets-carving-cane-door-shisham-wood-55",
    name: "Carved Sheesham Cabinet with Natural Cane Doors (55\")",
    sku: "TF-CAB-006",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "55-inch transitional cabinet featuring woven natural cane door panels, floral carved borders, and solid sheesham frame.",
    description: "A celebration of texture and natural materials, this 55-inch sideboard pairs solid sheesham wood carving with breathable, hand-woven octagonal cane doors. Its airy, organic aesthetic bridges contemporary minimalism with vintage Indian craftsmanship.",
    images: [
      "/furniture/Cabinet/Cabinets carving can door shisham wood Size 55 inch length 36 inch height 15 inch depth.png"
    ],
    material: "Solid Sheesham Wood & Woven Natural Cane",
    dimensions: "55\" Length x 36\" Height x 15\" Depth",
    feature: "Natural Cane Woven Doors",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-cab-07",
    slug: "cabinets-tiles-design-41",
    name: "Artisan Tile-Inset Sheesham Cabinet (41\")",
    sku: "TF-CAB-007",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "41-inch compact storage cabinet with decorative ceramic tiles, ideal for entryways, dining nooks, or bedrooms.",
    description: "Compact yet visually captivating, this 41-inch twin-door cabinet provides generous storage for smaller living rooms or entrance hallways. Ceramic tile inserts lend artistic charm to the solid sheesham frame.",
    images: [
      "/furniture/Cabinet/Cabinets tiles design Size 41 inch length 36 inch height 16 inch depth.png"
    ],
    dimensions: "41\" Length x 36\" Height x 16\" Depth",
    feature: "Ceramic Tile Accent Doors",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-cab-08",
    slug: "cabinets-tiles-design-39",
    name: "Artisan Tile-Inset Accent Cabinet (39\")",
    sku: "TF-CAB-008",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "39-inch compact sideboard with hand-fitted tile fronts and solid wood construction.",
    description: "Proportioned for space-conscious apartments or stylish hallway storage, this 39-inch unit offers full functional utility with artisan hand-painted tile door inserts.",
    images: [
      "/furniture/Cabinet/Cabinets tiles design Size 39 inch length 36 inch height 16 inch depth.png"
    ],
    dimensions: "39\" Length x 36\" Height x 16\" Depth",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-cab-09",
    slug: "heritage-carved-wooden-almirah-showcase",
    name: "Heritage Double-Door Carved Wooden Armoire",
    sku: "TF-CAB-009",
    category: "cabinets",
    categoryName: "Cabinets & Sideboards",
    room: "living",
    collection: "brass-inlaid",
    collectionName: "Brass Inlaid & Tile Artisan Series",
    shortDescription: "Stately double-door carved timber cabinet with authentic brass ironmongery and architectural pediment.",
    description: "An authentic architectural centerpiece sculpted from seasoned solid timber. Dual carved doors open to spacious shelved storage, anchored by solid plinth feet and aged metal latch hardware.",
    images: [
      "/furniture/Cabinet/IMG-20261123-WA0007.jpg.jpeg"
    ],
    material: "Solid Timber & Brass Hardware",
    featured: false,
    isLivingHero: false,
  },

  // ==========================================
  // CONSOLE TABLES (3 Products)
  // ==========================================
  {
    id: "tofiq-con-01",
    slug: "consol-table-brass-design-shisham-wood-60",
    name: "Sheesham Wood Console Table with Brass Inlay (60\")",
    sku: "TF-CON-001",
    category: "console-tables",
    categoryName: "Console & Accent Tables",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "60-inch slender solid sheesham entryway console table adorned with brass inlay work and tapered legs.",
    description: "A refined welcome for your entryway, hallway, or living room sofa vignette. This 60-inch console table features solid sheesham woodwork ornamented with delicate brass sheet inlays and tapered legs, offering an elegant surface for art pieces, lamps, and decorative mirrors.",
    images: [
      "/furniture/Consol table/Consol table brass design Shisham wood Size 60 inch length 30 inch height 20 inch depth.png"
    ],
    material: "Solid Sheesham Wood & Brass",
    dimensions: "60\" Length x 30\" Height x 20\" Depth",
    feature: "Brass Inlay & Tapered Legs",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-con-02",
    slug: "rustic-carved-console-table",
    name: "Heritage Carved Accent Console Table",
    sku: "TF-CON-002",
    category: "console-tables",
    categoryName: "Console & Accent Tables",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Hand-hewn solid timber console table with carved apron and warm distressed natural patina.",
    description: "Built with structural mortise-and-tenon joins, this accent console table brings historic architectural warmth to living rooms and entrance galleries. Pairs perfectly beneath large decorative mirrors or wall tapestries.",
    images: [
      "/furniture/Consol table/1795873538199.png"
    ],
    material: "Solid Timber",
    featured: false,
    isLivingHero: true,
  },
  {
    id: "tofiq-con-03",
    slug: "sheesham-console-table-carved-mirror-set",
    name: "Carved Sheesham Console Table & Oval Mirror Ensemble",
    sku: "TF-CON-003",
    category: "console-tables",
    categoryName: "Console & Accent Tables",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Hand-carved solid sheesham entryway console table featuring brass-embossed drawer panels paired with an ornate oval wall mirror.",
    description: "An architectural foyer and living room statement pairing solid seasoned sheesham craftsmanship with delicate hand-engraved brass drawer fronts, scrolled floral apron carving, tapered fluted legs, and a matching hand-carved oval wall mirror frame.",
    images: [
      "/furniture/Consol table/sheesham-console-table-carved-mirror-set.jpg"
    ],
    material: "Solid Sheesham Wood, Embossed Brass & Mirror Glass",
    feature: "Carved Apron, Brass Drawers & Oval Mirror",
    featured: true,
    isLivingHero: true,
  },

  // ==========================================
  // ROYAL JHULAS & SWINGS (3 Products)
  // ==========================================
  {
    id: "tofiq-jhu-01",
    slug: "maharaja-jhula-shisham-wood-full-carving",
    name: "Maharaja Royal Sheesham Jhula with Full Carving (94\")",
    sku: "TF-JHU-001",
    category: "jhulas",
    categoryName: "Jhulas & Royal Swings",
    room: "living",
    collection: "royal-swings",
    collectionName: "Royal Maharaja Swings",
    shortDescription: "Monumental 94-inch freestanding royal indoor swing in solid sheesham wood with elaborate full relief carvings and heavy brass chains.",
    description: "The crown jewel of Indian interior luxury. Spanning 94 inches in length and standing 87 inches high, this Maharaja Jhula is fully hand-chiseled from dense sheesham timbers with peacocks, floral vines, and architectural architraves. Suspended on heavy solid cast-brass link chains with peacock hooks, it brings regal serenity and tactile wonder to your main living hall.",
    images: [
      "/furniture/Jhula/Maharaja jhula shisham wood full carving design brass chain Size length 94 inch depth 46 inch height 87 inch.png"
    ],
    material: "Solid Sheesham Wood & Cast Solid Brass Chains",
    dimensions: "94\" Length x 46\" Depth x 87\" Height",
    feature: "Full Relief Carving & Brass Chains",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-jhu-02",
    slug: "jhula-shisham-wood-carving-brass-chain-65",
    name: "Carved Sheesham Wood Indoor Jhula with Brass Chains (65\")",
    sku: "TF-JHU-002",
    category: "jhulas",
    categoryName: "Jhulas & Royal Swings",
    room: "living",
    collection: "royal-swings",
    collectionName: "Royal Maharaja Swings",
    shortDescription: "65-inch indoor swing in solid sheesham wood featuring hand-carved floral crestings and polished brass suspension links.",
    description: "A beautifully proportioned 65-inch swing tailored for living room lounges, covered verandas, or formal sitting rooms. Carved sheesham timber side pillars and contoured swing plank support restful lounging, complemented by gleaming brass chain links.",
    images: [
      "/furniture/Jhula/Jhula shisham wood carving design brass chain Size 65 inch length 36 inch depth 60 inch height.png"
    ],
    material: "Solid Sheesham Wood & Solid Brass Chains",
    dimensions: "65\" Length x 36\" Depth x 60\" Height",
    feature: "Hand-Carved & Brass Suspension",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-jhu-03",
    slug: "brass-inlaid-standing-sheesham-jhula",
    name: "Royal Standing Sheesham Jhula with Brass Sheet Inlays",
    sku: "TF-JHU-003",
    category: "jhulas",
    categoryName: "Jhulas & Royal Swings",
    room: "living",
    collection: "royal-swings",
    collectionName: "Royal Maharaja Swings",
    shortDescription: "Freestanding solid sheesham indoor swing adorned with embossed brass pillar cladding, turned wooden finials, heavy brass chains, and a cushioned seat.",
    description: "Designed as an architectural centerpiece for grand living halls and covered courtyards, this solid sheesham wood swing unites traditional brass repoussé metalwork along each pillar and crossbar with turned wooden finials, cast brass link chains, and tailored upholstered comfort.",
    images: [
      "/furniture/Jhula/brass-inlaid-standing-jhula.png"
    ],
    material: "Solid Sheesham Wood, Embossed Brass & Cast Brass Chains",
    feature: "Brass Pillar Inlays & Cushioned Seat",
    featured: true,
    isLivingHero: true,
  },

  // ==========================================
  // BEDS & BEDROOM SUITES (3 Products)
  // ==========================================
  {
    id: "tofiq-bed-01",
    slug: "bed-king-size-hydraulic-storage-72x78",
    name: "King Size Hydraulic Storage Bed in Solid Timber (72x78\")",
    sku: "TF-BED-001",
    category: "beds",
    categoryName: "Beds & Bedroom Suites",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Commanding 72x78 king-size wooden bed with integrated effortless hydraulic lift storage and robust solid frame.",
    description: "Transform your master bedroom into a luxurious sanctuary. This 72x78 king-size bed combines architectural solid wood presence with effortless heavy-duty hydraulic lift storage, offering dust-free space for bedding and seasonal duvets beneath a smooth, noise-free platform.",
    images: [
      "/furniture/Bed/Bed king size hydraulic Size 72x78.png"
    ],
    material: "Solid Wood & Heavy-Duty Hydraulic Mechanism",
    dimensions: "72\" Width x 78\" Length (King Size)",
    size: "King Size (72x78)",
    feature: "Easy-Lift Hydraulic Storage",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-bed-02",
    slug: "bed-king-size-shisham-wood-72x78",
    name: "Solid Sheesham Wood King Size Bed (72x78\")",
    sku: "TF-BED-002",
    category: "beds",
    categoryName: "Beds & Bedroom Suites",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "72x78 king-size bed crafted in dense solid sheesham wood highlighting organic timber grains and solid headboard.",
    description: "Built for lifetime durability and restful calm, this 72x78 king-size bed highlights the natural, flowing grain patterns of genuine sheesham timber. Hand-rubbed organic sealant protects the wood while highlighting warm caramel and walnut tones.",
    images: [
      "/furniture/Bed/Bed king size shisham wood Size 72x78.jpeg"
    ],
    material: "Solid Sheesham Wood",
    dimensions: "72\" Width x 78\" Length (King Size)",
    size: "King Size (72x78)",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-bed-03",
    slug: "sheesham-storage-headboard-bed",
    name: "Solid Sheesham Wood Storage Headboard Bed",
    sku: "TF-BED-003",
    category: "beds",
    categoryName: "Beds & Bedroom Suites",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Solid sheesham wood bed crafted with an architectural storage headboard featuring dual brass-latched side cabinets and an open central display niche.",
    description: "Designed for practical everyday luxury, this solid sheesham wood bed celebrates rich amber-walnut timber grain patterns alongside a built-in storage headboard featuring twin cupboard compartments with brass latches and a spacious central recess for bedside essentials.",
    images: [
      "/furniture/Bed/sheesham-storage-headboard-bed.png"
    ],
    material: "Solid Sheesham Wood & Brass Latches",
    feature: "Built-In Cabinet Storage Headboard",
    featured: true,
    isLivingHero: false,
  },

  // ==========================================
  // WARDROBES & ALMIRAHS (4 Products)
  // ==========================================
  {
    id: "tofiq-war-01",
    slug: "wardrobe-shisham-wood-72x36x16",
    name: "Solid Wood Double-Door Wardrobe (72x36x16\")",
    sku: "TF-WAR-001",
    category: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "72-inch tall solid wood armoire with twin panel doors, full-length hanging rod, and internal organizational shelves.",
    description: "An essential bedroom companion built from solid seasoned timber. Standing 72 inches tall, this double-door wardrobe provides hanging space for formal wear alongside sturdy wooden shelves for folded apparel, secured with traditional brass latching.",
    images: [
      "/furniture/Wardrobe/Wardrobe 72 inch height 36 inch length 16 inch depth.png"
    ],
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-war-02",
    slug: "heritage-carved-wooden-wardrobe-tall",
    name: "Heritage Carved Double-Door Armoire",
    sku: "TF-WAR-002",
    category: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Stately wooden almirah featuring traditional carved door frames and deep internal storage capacity.",
    description: "Crafted with time-honored joinery, this grand armoire brings architectural character to bedroom retreats. Deep shelves and thick solid wood door panels ensure reliable service for generations.",
    images: [
      "/furniture/Wardrobe/1000662203.png"
    ],
    material: "Solid Hardwood",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-war-03",
    slug: "traditional-timber-bedroom-almirah-01",
    name: "Classic Solid Timber Bedroom Almirah",
    sku: "TF-WAR-003",
    category: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Tall bedroom wardrobe with natural wood grain, chamfered corner moldings, and brass pull rings.",
    description: "A functional and aesthetic centerpiece for bedroom suites, offering ample vertical hanging space and lower shelving enclosed behind handsome solid timber doors.",
    images: [
      "/furniture/Wardrobe/1795798368799.png"
    ],
    material: "Solid Timber",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-war-04",
    slug: "traditional-timber-bedroom-almirah-02",
    name: "Artisan Bedroom Storage Wardrobe",
    sku: "TF-WAR-004",
    category: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Spacious wooden wardrobe featuring clean architectural paneling and handcrafted latch hardware.",
    description: "Built from dense, seasoned solid timber, this wardrobe combines timeless proportion with dust-proof interior shelving and smooth door operation.",
    images: [
      "/furniture/Wardrobe/1795798583847.png"
    ],
    material: "Solid Timber",
    featured: false,
    isLivingHero: false,
  },

  // ==========================================
  // CROCKERY & DINING DISPLAY UNITS (4 Products)
  // ==========================================
  {
    id: "tofiq-cro-01",
    slug: "crockery-unit-brass-design-teak-wood-72",
    name: "Solid Teak Crockery Display Unit with Brass Work (72\")",
    sku: "TF-CRO-001",
    category: "crockery-units",
    categoryName: "Crockery & Dining Displays",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "72-inch tall solid teakwood dining showcase featuring glazed upper glass doors, brass inlays, and lower storage cabinets.",
    description: "Elevate your dining room with this magnificent 72-inch tall solid teakwood crockery unit. Glass-fronted upper vitrine doors allow cherished china and glassware to shine under ambient light, while lower solid cabinets with brass repoussé artwork store serving platters and silverware out of sight.",
    images: [
      "/furniture/Crockery unit/Crockery unit brass design Teak wood Size 72 inch height 36 inch length 16 inch depth.png"
    ],
    material: "Solid Teak Wood, Glass & Brass",
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    feature: "Glass Display & Brass Artwork",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-cro-02",
    slug: "crockery-unit-shisham-wood-tiles-brass-72",
    name: "Sheesham Crockery Unit with Tiles & Brass Design (72\")",
    sku: "TF-CRO-002",
    category: "crockery-units",
    categoryName: "Crockery & Dining Displays",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "72-inch solid sheesham dining vitrine with glazed upper shelves, hand-painted tiles, and brass medallions.",
    description: "A striking dining room vitrine combining solid sheesham wood, hand-painted ceramic tile accents, and brass studded trim. Multi-tier internal shelves support substantial dinner sets with poise.",
    images: [
      "/furniture/Crockery unit/Crockery unit shisham wood tiles brass design Size 72 inch height 36 inch length 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood, Glass, Tiles & Brass",
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-cro-03",
    slug: "crockery-unit-shisham-wood-72x36x16",
    name: "Solid Sheesham Wood Crockery Almirah (72\")",
    sku: "TF-CRO-003",
    category: "crockery-units",
    categoryName: "Crockery & Dining Displays",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "72-inch solid sheesham dining almirah with traditional frame-and-panel doors and deep wooden shelving.",
    description: "Crafted specifically for the protection and presentation of family heirlooms and everyday dining essentials. The rich wood grain of solid sheesham brings warmth and organic luxury to any dining hall.",
    images: [
      "/furniture/Crockery unit/Crockery unit shisham wood Size 72 inch height 36 inch length 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood",
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-cro-04",
    slug: "crockery-unit-shisham-wood-classic",
    name: "Classic Sheesham Wood Crockery Showcase",
    sku: "TF-CRO-004",
    category: "crockery-units",
    categoryName: "Crockery & Dining Displays",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "Elegant sheesham wood display cabinet with dual glass-paneled doors and traditional wood latching.",
    description: "Providing versatile display and storage, this sheesham crockery cabinet fits gracefully into open-plan kitchens, breakfast nooks, or formal dining spaces.",
    images: [
      "/furniture/Crockery unit/Crockery unit shisham wood.png"
    ],
    material: "Solid Sheesham Wood & Glass",
    featured: false,
    isLivingHero: false,
  },

  // ==========================================
  // HOME MANDIRS & SACRED SPACES (3 Products)
  // ==========================================
  {
    id: "tofiq-man-01",
    slug: "mandir-tiles-brass-design-shisham-wood-72",
    name: "Sheesham Wood Home Mandir with Tiles & Brass (72\")",
    sku: "TF-MAN-001",
    category: "mandirs",
    categoryName: "Home Mandirs & Sacred Spaces",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "72-inch tall devotional sanctuary in solid sheesham wood featuring temple arch, painted tile inlays, and brass accents.",
    description: "Create an inspiring prayer sanctuary at home. Standing 72 inches tall, this solid sheesham mandir features a traditional temple shikhar crest, intricate wooden carving, decorative ceramic tile backsplashes, and solid brass bells and fittings. Lower drawers and cabinets keep puja accessories organized.",
    images: [
      "/furniture/Mandir/Mandir tiles brass design Shisham wood Size 72 inch height 36 inch length 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood, Ceramic Tiles & Brass",
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    feature: "Temple Shikhar & Brass Bells",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-man-02",
    slug: "mandir-carving-design-shisham-wood-72",
    name: "Carved Sheesham Wood Home Temple Mandir (72\")",
    sku: "TF-MAN-002",
    category: "mandirs",
    categoryName: "Home Mandirs & Sacred Spaces",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "72-inch hand-carved sheesham mandir with ornate floral pillar pillars, dome crest, and pull-out prasad tray.",
    description: "Every surface of this 72-inch prayer mandir is hand-carved by traditional temple artisans. Solid sheesham pillars support an ornate dome cresting, accompanied by a spacious sanctum and smooth pull-out prasad tray for devotional rituals.",
    images: [
      "/furniture/Mandir/Mandir carving design shisham wood Size 72 inch height 36 inch length 16 inch depth.png"
    ],
    material: "Solid Sheesham Wood",
    dimensions: "36\" Length x 72\" Height x 16\" Depth",
    feature: "Full Temple Relief Carving",
    featured: false,
    isLivingHero: false,
  },
  {
    id: "tofiq-man-03",
    slug: "mandir-brass-carving-design-shisham-wood",
    name: "Artisan Mandir with Brass Work & Carved Sheesham",
    sku: "TF-MAN-003",
    category: "mandirs",
    categoryName: "Home Mandirs & Sacred Spaces",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Compact prayer mandir in solid sheesham wood with polished brass sheet inlays and auspicious carvings.",
    description: "A compact home temple suited for apartments or dedicated prayer rooms. Shimmering brass embellishments complement the deep warm grain of carved sheesham wood.",
    images: [
      "/furniture/Mandir/Mandir brass carving design shisham wood.png"
    ],
    material: "Solid Sheesham Wood & Brass",
    featured: false,
    isLivingHero: false,
  },

  // ==========================================
  // MIRRORS & WALL DECOR (1 Product)
  // ==========================================
  {
    id: "tofiq-mir-01",
    slug: "architectural-carved-wooden-mirror-frame",
    name: "Architectural Carved Solid Timber Mirror Frame",
    sku: "TF-MIR-001",
    category: "mirrors",
    categoryName: "Mirrors & Architectural Decor",
    room: "decor",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Monumental hand-carved solid timber wall mirror frame inspired by traditional haveli architectural archways.",
    description: "Bring depth, reflective light, and historic presence to your living room, hallway, or entryway. This substantial mirror frame is hand-sculpted from dense solid timber with deep floral relief molding and fitted with high-clarity beveled mirror glass.",
    images: [
      "/furniture/Mirror/Mirror frame.png"
    ],
    material: "Solid Hardwood & Mirror Glass",
    feature: "Haveli Archway Molding",
    featured: true,
    isLivingHero: false,
  },

  // ==========================================
  // DINING TABLES & SUITES (3 Products)
  // ==========================================
  {
    id: "tofiq-din-01",
    slug: "dining-table-tiles-design-four-seater-shisham",
    name: "Four Seater Sheesham Dining Table with Ceramic Tiles",
    sku: "TF-DIN-001",
    category: "dining-tables",
    categoryName: "Dining Tables & Sets",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "Solid Sheesham wood four-seater dining table with vibrant ceramic tile insets across the tabletop (Size: 48x36x30\").",
    description: "Crafted in seasoned Sheesham wood, this four-seater dining table combines artisanal tile artistry with solid timber durability. Ideal for cozy dining spaces and everyday luxury family meals.",
    images: [
      "/furniture/Dining Table/Dining table tiles design four seater Shisham wood Size 48x36x30.png"
    ],
    material: "Solid Sheesham Wood & Ceramic Tiles",
    dimensions: "48\" Length x 36\" Width x 30\" Height",
    size: "4-Seater (48x36x30\")",
    feature: "Ceramic Tile Inlay Tabletop",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-din-02",
    slug: "dining-table-tiles-design-six-seater-shisham",
    name: "Six Seater Sheesham Dining Table with Ceramic Tiles",
    sku: "TF-DIN-002",
    category: "dining-tables",
    categoryName: "Dining Tables & Sets",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "Spacious solid Sheesham wood six-seater dining table with ornate multi-colored ceramic tile borders (Size: 60x36x30\").",
    description: "Generously proportioned for six diners, this solid Sheesham table features hand-fitted ceramic tiles framed by thick rosewood rails and substantial turned legs built for generations of entertaining.",
    images: [
      "/furniture/Dining Table/Dining table tiles design Shisham wood six seater Size 60x36x30.png"
    ],
    material: "Solid Sheesham Wood & Ceramic Tiles",
    dimensions: "60\" Length x 36\" Width x 30\" Height",
    size: "6-Seater (60x36x30\")",
    feature: "Hand-Crafted Ceramic Inset Art",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-din-03",
    slug: "dining-table-tiles-eight-seater-shisham",
    name: "Eight Seater Grand Sheesham Dining Table with Ceramic Tiles",
    sku: "TF-DIN-003",
    category: "dining-tables",
    categoryName: "Dining Tables & Sets",
    room: "dining",
    collection: "dining-displays",
    collectionName: "Dining & Crockery Displays",
    shortDescription: "Monumental 84-inch eight-seater solid Sheesham dining table adorned with exquisite hand-glazed tiles (Size: 84x36x30\").",
    description: "An impressive 7-foot banquet dining table built from selected solid Sheesham timber. Features continuous ceramic tile running inlays, heavy square-to-turned legs, and deep polyurethane satin finish.",
    images: [
      "/furniture/Dining Table/Dining table tiles Shisham wood 8 seater Size 84x36x30.png"
    ],
    material: "Solid Sheesham Wood & Ceramic Tiles",
    dimensions: "84\" Length x 36\" Width x 30\" Height",
    size: "8-Seater (84x36x30\")",
    feature: "Grand 84-inch Banquet Proportions",
    featured: true,
    isLivingHero: false,
  },

  // ==========================================
  // BAR UNITS & ENTERTAINING (1 Product)
  // ==========================================
  {
    id: "tofiq-bar-01",
    slug: "fold-out-bar-unit-shisham-wood",
    name: "Architectural Fold-Out Bar Cabinet in Sheesham Wood",
    sku: "TF-BAR-001",
    category: "bar-units",
    categoryName: "Bar Units & Cabinets",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Ingenious expanding Sheesham wood bar unit (Closed: 36\"L x 20\"D x 42\"H | Open: 71\"L x 41\"H) with stemware racks and bottle storage.",
    description: "A masterwork of functional joinery. Closed, it functions as a compact credenza with brass accents; fully opened, it expands to 71 inches with fold-out service counters, dedicated wine bottle racks, hanging stemware slots, and internal utility drawers.",
    images: [
      "/furniture/Bar unit/Bar unit shisham wood Close size 42 inch height 36 inch length 20 inch depth Open size 41 inch height 71 inch length.png"
    ],
    material: "Solid Sheesham Wood & Brass Fittings",
    dimensions: "Closed: 36\"L x 20\"D x 42\"H | Open: 71\"L x 41\"H",
    size: "Expandable 71\" Service Counter",
    feature: "Bi-Fold Expandable Serving Counter",
    featured: true,
    isLivingHero: true,
  },

  // ==========================================
  // CENTER & COFFEE TABLES (2 Products)
  // ==========================================
  {
    id: "tofiq-ct-01",
    slug: "center-table-tiles-design-shisham-wood",
    name: "Sheesham Wood Center Table with Ceramic Tile Top",
    sku: "TF-CT-001",
    category: "center-tables",
    categoryName: "Center & Coffee Tables",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Solid Sheesham wood coffee table featuring decorative ceramic tile mosaic inlay (Size: 24x36\").",
    description: "An elegant centerpiece for any living room sofa arrangement. Features vibrant heat-resistant ceramic tile insets framed in seasoned Sheesham rosewood with sturdy turned legs.",
    images: [
      "/furniture/Center Table/Center table tiles design shisham wood Size 24x36 inch.png"
    ],
    material: "Solid Sheesham Wood & Ceramic Tiles",
    dimensions: "36\" Length x 24\" Width",
    size: "24x36\"",
    feature: "Ceramic Mosaic Tabletop",
    featured: true,
    isLivingHero: true,
  },
  {
    id: "tofiq-ct-02",
    slug: "coffee-table-with-stool-shisham-wood",
    name: "Square Sheesham Coffee Table with Nesting Stools",
    sku: "TF-CT-002",
    category: "center-tables",
    categoryName: "Center & Coffee Tables",
    room: "living",
    collection: "living-room",
    collectionName: "Living Room Showcase",
    shortDescription: "Solid Sheesham wood square coffee table (Size: 36x36\") with tucked-in nesting ottoman stools.",
    description: "Smart living room utility paired with solid wood artistry. The 36x36-inch coffee table houses tucked seating stools underneath, providing instant entertaining capacity without cluttering your floor plan.",
    images: [
      "/furniture/Center Table/Coffee table with stool shisham wood Size 36x36.png"
    ],
    material: "Solid Sheesham Wood",
    dimensions: "36\" Length x 36\" Width",
    size: "36x36\"",
    feature: "Nesting Stools Architecture",
    featured: true,
    isLivingHero: true,
  },

  // ==========================================
  // ADDITIONAL ARCHITECTURAL WARDROBE (1 Product)
  // ==========================================
  {
    id: "tofiq-wrd-05",
    slug: "haveli-brass-inlaid-tall-wardrobe",
    name: "Haveli Brass Leaf Inlaid Tall Solid Timber Wardrobe",
    sku: "TF-WRD-005",
    category: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    room: "bedroom",
    collection: "bedroom-sanctuary",
    collectionName: "Sanctuary Bedroom Suite",
    shortDescription: "Monumental arched solid wood armoire with handcrafted brass repoussé leaf medallions and bottom chest storage.",
    description: "An extraordinary master bedroom focal point. Handcrafted from heavy seasoned timber with arched cornices, hand-hammered brass leaf crestings, and a dedicated double-door linen chest base.",
    images: [
      "/furniture/Wardrobe/Wardrobe.png"
    ],
    material: "Solid Timber & Brass Repoussé",
    feature: "Handcrafted Brass Leaf Inlays",
    featured: true,
    isLivingHero: false,
  },

  // ==========================================
  // MODULAR FURNITURE (4 Products)
  // ==========================================
  {
    id: "tofiq-mod-01",
    slug: "contemporary-two-tone-modular-kitchen-navy-blue-white",
    name: "Contemporary Two-Tone Modular Kitchen – Navy Blue & White",
    sku: "TF-MOD-001",
    category: "modular-furniture",
    categoryName: "Modular Furniture",
    room: "modular",
    collection: "modular-interiors",
    collectionName: "Modular Interiors",
    shortDescription: "Sleek two-tone L-shaped modular kitchen combining matte slate-navy base cabinetry with high-gloss white overhead loft units and fluted glass shutters.",
    description: "Engineered for modern culinary spaces, this Contemporary Two-Tone Modular Kitchen pairs deep matte navy lower drawers with bright gloss white double-tier upper storage up to the ceiling. Features fluted ribbed glass display shutters, sleek handle-less profile grooves, concealed under-cabinet task lighting, and wide utility drawers tailored to your exact kitchen footprint.",
    images: [
      "/furniture/Modular/contemporary-two-tone-modular-kitchen-navy-blue-white.png"
    ],
    material: "Matte & High-Gloss Modular Finish with Fluted Glass",
    colour: "Slate Navy Blue & Crisp Alpine White",
    finish: "Matte Lower Cabinetry / Glossy Upper Loft",
    feature: "Fluted Glass Display Shutters & Concealed LED Lighting",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-mod-02",
    slug: "premium-l-shaped-white-glossy-modular-kitchen",
    name: "Premium L-Shaped White Glossy Modular Kitchen",
    sku: "TF-MOD-002",
    category: "modular-furniture",
    categoryName: "Modular Furniture",
    room: "modular",
    collection: "modular-interiors",
    collectionName: "Modular Interiors",
    shortDescription: "Seamless L-shaped modular kitchen finished in reflective white glossy panels with full-height loft storage, black profile handles, and backsplash lighting.",
    description: "Bright, expansive, and effortlessly practical, the Premium L-Shaped White Glossy Modular Kitchen maximizes storage along every wall with deep soft-close drawers, tall overhead loft cabinets, and dedicated appliance bays. Dark recessed G-profile handles and warm under-cabinet strip lighting create crisp architectural contrast.",
    images: [
      "/furniture/Modular/premium-l-shaped-white-glossy-modular-kitchen.png"
    ],
    material: "High-Gloss Modular Cabinetry & Anodized Profile Hardware",
    colour: "Alpine White with Matte Black Profiles",
    finish: "Seamless High-Gloss Reflective Finish",
    feature: "Full-Height Loft Units & Soft-Close Deep Drawers",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-mod-03",
    slug: "modern-floor-to-ceiling-wardrobe-central-drawer-storage",
    name: "Modern Floor-to-Ceiling Wardrobe with Central Drawer Storage",
    sku: "TF-MOD-003",
    category: "modular-furniture",
    categoryName: "Modular Furniture",
    room: "modular",
    collection: "modular-interiors",
    collectionName: "Modular Interiors",
    shortDescription: "Six-door floor-to-ceiling modular wardrobe featuring integrated overhead loft compartments, sleek matte black vertical handles, and six central lockable drawers.",
    description: "Designed for maximum bedroom organization from floor to ceiling, this Modern Floor-to-Ceiling Wardrobe pairs calm linen-beige outer bays with a contrasting cool slate-grey centerpiece. Equipped with overhead loft shutters, full-length hanging and shelving sections, and six smooth-gliding central drawers with lockable storage.",
    images: [
      "/furniture/Modular/modern-floor-to-ceiling-wardrobe-central-drawer-storage.png"
    ],
    material: "Textured Matte Modular Finish & Powder-Coated Handles",
    colour: "Warm Linen Beige & Cool Slate Grey",
    finish: "Vertical-Grain Textured Matte Laminate",
    feature: "Floor-to-Ceiling Loft & 6 Central Pull-Out Drawers",
    featured: true,
    isLivingHero: false,
  },
  {
    id: "tofiq-mod-04",
    slug: "luxury-modern-dressing-unit-backlit-oval-mirror",
    name: "Luxury Modern Dressing Unit with Backlit Oval Mirror",
    sku: "TF-MOD-004",
    category: "modular-furniture",
    categoryName: "Modular Furniture",
    room: "modular",
    collection: "modular-interiors",
    collectionName: "Modular Interiors",
    shortDescription: "Architectural floating dressing vanity combining a vertical fluted backdrop, warm LED backlit oval mirror, top cornice spotlight, and two sleek storage drawers.",
    description: "A minimalist sanctuary for daily grooming, the Luxury Modern Dressing Unit with Backlit Oval Mirror features a dramatic vertical fluted wall panel crowned with recessed linear lighting. A frameless halo-lit oval mirror floats above a wall-mounted dual-drawer console finished with a fluted countertop and matte black pulls.",
    images: [
      "/furniture/Modular/luxury-modern-dressing-unit-backlit-oval-mirror.png"
    ],
    material: "Fluted Wall Panelling, Matte Modular Finish & Beveled Mirror",
    colour: "Charcoal Fluted Panel & Warm Taupe Vanity",
    finish: "Matte Architectural Textured Finish",
    feature: "Warm LED Backlit Oval Mirror & Dual Floating Drawers",
    featured: true,
    isLivingHero: false,
  },
];

// Helper Selectors
export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.featured);
};

export const getLivingRoomProducts = (): Product[] => {
  return products.filter((p) => p.room === "living");
};

export const getBedroomProducts = (): Product[] => {
  return products.filter((p) => p.room === "bedroom");
};

export const getDiningProducts = (): Product[] => {
  return products.filter((p) => p.room === "dining");
};

export const getModularProducts = (): Product[] => {
  return products.filter((p) => p.room === "modular");
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getRelatedProducts = (currentProductId: string, category: string, limit = 4): Product[] => {
  return products
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, limit);
};

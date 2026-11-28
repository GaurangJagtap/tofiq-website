export interface Collection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  coverImage: string;
  productCount: number;
}

export const collections: Collection[] = [
  {
    id: "royal-collection",
    name: "Royal Collection",
    slug: "royal-collection",
    tagline: "Regal Elegance & Architectural Presence",
    description: "Ornate carved haveli elements, brass-fitted chests, and regal armoires designed to anchor grand spaces with timeless grandeur.",
    coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    productCount: 8,
  },
  {
    id: "heritage-collection",
    name: "Heritage Collection",
    slug: "heritage-collection",
    tagline: "Authentic Restorations with Cultural Depth",
    description: "Carefully restored vintage furniture showcasing original patinas, antique wood grains, and traditional joint work passed down through generations.",
    coverImage: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80",
    productCount: 12,
  },
  {
    id: "artisan-collection",
    name: "Artisan Collection",
    slug: "artisan-collection",
    tagline: "Hand-tooled Details & Material Purity",
    description: "Individual masterpieces crafted by master woodcarvers using reclaimed teakwood, native sheesham, and aged iron hardware.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    productCount: 10,
  },
  {
    id: "vintage-collection",
    name: "Vintage Collection",
    slug: "vintage-collection",
    tagline: "Character Pieces for Modern Minimalist Spaces",
    description: "Subtle aged textures and understated forms that blend seamlessly into contemporary interiors, lofts, and warm luxury residences.",
    coverImage: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
    productCount: 9,
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    slug: "new-arrivals",
    tagline: "Our Latest Curated Acquisitions",
    description: "Recently acquired vintage treasures, one-of-a-kind statement pieces, and newly restored architectural decor.",
    coverImage: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=80",
    productCount: 6,
  },
];

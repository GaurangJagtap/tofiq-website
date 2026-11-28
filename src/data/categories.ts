export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount?: number;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: "antique-furniture",
    name: "Antique Furniture",
    slug: "antique-furniture",
    description: "Centuries-inspired statement cabinets, grand sideboards, and restored heritage wood furnishings.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "wooden-cabinets",
    name: "Wooden Cabinets & Almirahs",
    slug: "wooden-cabinets",
    description: "Hand-carved teak and rosewood storage units, vintage armoires, and display dressers.",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "chairs-seating",
    name: "Chairs & Seating",
    slug: "chairs-seating",
    description: "Vintage colonial armchairs, antique throne chairs, handcrafted daybeds, and heritage benches.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "heritage-doors",
    name: "Heritage Doors & Archways",
    slug: "heritage-doors",
    description: "Authentic carved haveli doors, antique brass-studded entrances, and architectural salvage.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "home-decor",
    name: "Home Decor & Objects",
    slug: "home-decor",
    description: "Traditional stone urulis, vintage brass planters, hand-beaten vessels, and decorative centerpieces.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "tables-desks",
    name: "Antique Tables & Desks",
    slug: "tables-desks",
    description: "Rustic reclaimed wood coffee tables, antique dining tables, and writing desks with iron accents.",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
];

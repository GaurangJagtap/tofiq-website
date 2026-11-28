import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "../../data/categories";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative block rounded-2xl overflow-hidden bg-[#2D2A26] shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 border border-[#383631]/15"
    >
      {/* Visual Image Stage with High Quality Crop */}
      <div className="relative aspect-4/3 sm:aspect-5/4 w-full overflow-hidden bg-[#1E1C1A]">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
        />

        {/* Clean Contrast Dark Vignette Gradient (Solid Legibility for text) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/95 via-[#1C1A18]/55 to-transparent transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="bg-[#1C1A18]/80 backdrop-blur-md text-[#EAE7E0] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-white/10 shadow-xs">
            {category.itemCount} Designs
          </span>
          <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#383631] transition-all duration-300 shadow-xs group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* Bottom Content Area */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h3 className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-white drop-shadow-sm leading-snug group-hover:text-[#F5F3EE] transition-colors">
            {category.name}
          </h3>
          <p className="text-xs text-[#EAE7E0]/85 line-clamp-1 font-light mt-1 drop-shadow-xs">
            {category.tagline}
          </p>

          <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-[#EAE7E0] group-hover:text-white transition-colors">
            <span>Explore Collection</span>
            <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Category } from "../../data/categories";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group block bg-white border border-[#B5A695]/30 hover:border-[#383631] transition-all duration-300 shadow-xs hover:shadow-lg"
    >
      {/* 1. Large High-Clarity Image Stage */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF9F5]">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
        />

        {/* Top Tag */}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-[#383631]/90 backdrop-blur-xs text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 shadow-xs">
            {category.itemCount} Designs
          </span>
        </div>
      </div>

      {/* 2. Unobstructed Text & Action Bar Below Image */}
      <div className="p-4 sm:p-5 flex flex-col justify-between bg-white">
        <div>
          <h3 className="font-serif font-bold text-lg sm:text-xl text-[#383631] group-hover:text-[#75695D] transition-colors leading-snug">
            {category.name}
          </h3>
          <p className="text-xs text-[#75695D] line-clamp-1 mt-1 leading-relaxed">
            {category.tagline}
          </p>
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#EAE7E0] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#383631] group-hover:text-[#B5A695] transition-colors">
          <span>Explore Collection</span>
          <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};

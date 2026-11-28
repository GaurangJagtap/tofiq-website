import React from "react";
import { Link } from "react-router-dom";
import type { Category } from "../../data/categories";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative overflow-hidden bg-[#FFFFFF] border border-[#B5A695]/20 flex flex-col transition-all duration-300 hover:border-[#B5A695]/70 hover:shadow-md"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF9F5] p-3 flex items-center justify-center">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#383631]/80 via-[#383631]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
        
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#B5A695]">
            {category.itemCount} Designs
          </span>
          <h3 className="font-serif font-semibold text-lg sm:text-xl tracking-wide text-white mt-0.5">
            {category.name}
          </h3>
          <p className="text-xs text-[#EAE7E0]/90 line-clamp-1 font-light mt-0.5">
            {category.tagline}
          </p>
          <div className="mt-3 text-[10px] font-bold tracking-widest uppercase text-white group-hover:text-[#B5A695] transition-colors flex items-center">
            <span>Explore Collection</span>
            <span className="ml-1 group-hover:translate-x-1.5 transition-transform">&rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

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
      className="group relative overflow-hidden bg-[#FFFFFF] border border-[#B5A695]/20 flex flex-col transition-all duration-300 hover:border-[#B5A695]/60 hover:shadow-xs"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EAE7E0]">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#383631]/70 via-[#383631]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h3 className="font-medium text-base sm:text-lg tracking-wide mb-1 text-white">
            {category.name}
          </h3>
          <p className="text-xs text-[#EAE7E0]/90 line-clamp-1 font-light">
            {category.description}
          </p>
          <div className="mt-2 text-[11px] font-semibold tracking-widest uppercase text-[#B5A695] group-hover:text-white transition-colors flex items-center">
            <span>Explore Category</span>
            <span className="ml-1 group-hover:translate-x-1 transition-transform">&rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

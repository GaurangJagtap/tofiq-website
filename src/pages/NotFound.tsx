import React from "react";
import { Link } from "react-router-dom";

export const NotFound: React.FC = () => {
  return (
    <div className="bg-[#F5F3EE] min-h-[60vh] flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md bg-[#FFFFFF] border border-[#B5A695]/30 p-10 space-y-4">
        <span className="text-4xl font-semibold text-[#383631]">404</span>
        <h1 className="text-lg font-semibold text-[#383631] uppercase tracking-wider">Page Not Found</h1>
        <p className="text-xs text-[#75695D] leading-relaxed">
          The furniture piece or room showcase you are seeking may have moved to another section of our catalogue.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-block px-6 py-2.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors"
          >
            Return to Showroom
          </Link>
        </div>
      </div>
    </div>
  );
};

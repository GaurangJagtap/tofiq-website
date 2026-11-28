import React from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";

export const Terms: React.FC = () => {
  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">Terms & Conditions</span>
        </nav>

        <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-8 sm:p-12 space-y-6 text-xs sm:text-sm text-[#75695D] leading-relaxed">
          <h1 className="text-2xl font-semibold text-[#383631]">Terms & Conditions</h1>
          <p className="text-xs text-[#75695D]">Last revised: February 2026</p>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">1. Character of Antique & Vintage Pieces</h2>
            <p>
              Our offerings consist of vintage furniture, architectural salvage, and hand-carved heritage wooden items. Natural grain variances, authentic distress marks, historic mortise joints, and patinas are intrinsic hallmarks of age and character, and are not considered manufacturing defects.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">2. Pricing & Enquiries</h2>
            <p>
              Listed prices and availability are indicative and subject to confirmation upon enquiry. Antique items are frequently singular, one-of-a-kind acquisitions; once marked as 'Reserved' or 'Sold', they cannot be identically duplicated.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">3. Delivery & Placement</h2>
            <p>
              Customers are advised to verify door, staircase, and elevator clearances prior to final dispatch. Specialized white-glove transport arrangements will be detailed prior to order confirmation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">4. Inquiries</h2>
            <p>
              All queries regarding terms should be directed to {siteConfig.email || "the showroom concierge"}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

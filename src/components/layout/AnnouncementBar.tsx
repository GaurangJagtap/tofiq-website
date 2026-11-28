import React from "react";
import { Sparkles, ShieldCheck, Factory, Clock, Phone } from "lucide-react";

export const AnnouncementBar: React.FC = () => {
  const tickerItems = [
    { text: "HANDCRAFTED WOOD ELEGANCE", icon: Sparkles },
    { text: "PROPRIETOR: MR. TOFIK ALI", icon: null },
    { text: "10+ YEARS OF MANUFACTURING EXPERIENCE", icon: Clock },
    { text: "OWN IN-HOUSE WORKSHOP & CRAFTSMANSHIP", icon: Factory },
    { text: "10-YEAR ASSURED STRUCTURAL WARRANTY", icon: ShieldCheck },
    { text: "PREMIUM SHEESHAM & TEAK WOOD SPECIALITIES", icon: Sparkles },
    { text: "CUSTOM FURNITURE & INTERIOR ORDERS UNDERTAKEN", icon: null },
    { text: "DIRECT SHOWROOM CONCIERGE: +91 9834044163", icon: Phone },
  ];

  return (
    <div className="bg-[#2D2A26] text-[#EAE7E0] text-[11px] py-2 overflow-hidden border-b border-[#383631] relative z-50">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {/* First set */}
        {tickerItems.map((item, idx) => (
          <div key={`a-${idx}`} className="inline-flex items-center mx-6 tracking-[0.2em] font-medium uppercase">
            {item.icon && <item.icon className="w-3.5 h-3.5 mr-2 text-[#B5A695]" />}
            <span>{item.text}</span>
            <span className="ml-6 text-[#B5A695]/50">•</span>
          </div>
        ))}
        {/* Duplicate set for seamless infinite loop */}
        {tickerItems.map((item, idx) => (
          <div key={`b-${idx}`} className="inline-flex items-center mx-6 tracking-[0.2em] font-medium uppercase">
            {item.icon && <item.icon className="w-3.5 h-3.5 mr-2 text-[#B5A695]" />}
            <span>{item.text}</span>
            <span className="ml-6 text-[#B5A695]/50">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

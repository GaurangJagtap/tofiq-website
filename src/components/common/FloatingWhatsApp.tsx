import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

export const FloatingWhatsApp: React.FC = () => {
  // If no whatsapp number configured, gracefully hide to prevent broken link
  if (!siteConfig.whatsappNumber || siteConfig.whatsappNumber.trim() === "") {
    return null;
  }

  const link = getWhatsAppLink();

  return (
    <aside
      aria-label="Direct messaging contact"
      className="fixed bottom-6 right-6 z-40 print:hidden"
    >
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with our antique furniture concierge on WhatsApp"
        className="group flex items-center bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-semibold px-0 group-hover:px-2">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
};

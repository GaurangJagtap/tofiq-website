import React from "react";
import { siteConfig } from "../../config/siteConfig";

export const AnnouncementBar: React.FC = () => {
  if (!siteConfig.announcementText) return null;

  return (
    <div className="bg-[#2D2A26] text-[#EAE7E0] text-xs py-2 px-4 text-center tracking-widest font-normal uppercase border-b border-[#383631]">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <span>{siteConfig.announcementText}</span>
      </div>
    </div>
  );
};

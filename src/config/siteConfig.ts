/**
 * Central Configuration for Website Brand, Contact, & Social Details.
 * Update client business details here and they will automatically reflect across all pages.
 */
export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  announcementText: string;
  
  // Contact Info (Leaves empty string or undefined if not yet supplied)
  phoneNumber: string;
  phoneDisplay: string;
  whatsappNumber: string; // E.g. "919876543210" with country code, no + or spaces
  whatsappDefaultMessage: string;
  email: string;
  shopAddress: string;
  businessHours: string;
  
  // Maps Integration
  googleMapsEmbedUrl: string; // Full embed iframe URL
  googleMapsDirectionsUrl: string; // Direct link for directions
  
  // Social Media Links (leave empty to automatically hide corresponding icon)
  instagramUrl: string;
  facebookUrl: string;
  pinterestUrl: string;
  
  // Currency Settings
  currency: string;
  currencySymbol: string;
}

export const siteConfig: SiteConfig = {
  brandName: "[BRAND_NAME]",
  brandTagline: "Curated Antique & Vintage Furniture",
  brandDescription: "Distinguished antique furniture, architectural artifacts, and handcrafted vintage wooden treasures curated for modern luxury living.",
  announcementText: "Discover Our Latest Collection | Explore Timeless Furniture",

  // Business Contact Details (Configurable placeholders)
  phoneNumber: "+91 98200 00000",
  phoneDisplay: "+91 98200 00000",
  whatsappNumber: "919820000000", // Update with actual owner WhatsApp number
  whatsappDefaultMessage: "Hello! I visited your website and would like to enquire about your furniture collection. Could you please share more details?",
  email: "info@brandfurniture.com",
  shopAddress: "Showroom No. 12, Heritage Art & Furniture District, Near Antique Square",
  businessHours: "Monday – Saturday: 10:30 AM – 7:30 PM | Sunday: By Appointment",

  // Google Maps (When ready, supply real embed URL or leave placeholder)
  googleMapsEmbedUrl: "", // e.g. "https://www.google.com/maps/embed?pb=..."
  googleMapsDirectionsUrl: "", // If empty, auto-generates from shopAddress

  // Social Channels
  instagramUrl: "https://instagram.com",
  facebookUrl: "https://facebook.com",
  pinterestUrl: "https://pinterest.com",

  // Currency
  currency: "INR",
  currencySymbol: "₹",
};

/**
 * Helper to construct official WhatsApp Click-to-Chat URL
 */
export const getWhatsAppLink = (customMessage?: string, productUrl?: string): string => {
  if (!siteConfig.whatsappNumber || siteConfig.whatsappNumber.trim() === "") {
    return "#";
  }

  // Sanitize number: only digits
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");

  let text = customMessage || siteConfig.whatsappDefaultMessage;
  if (productUrl) {
    text += `\nReference Link: ${productUrl}`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
};

/**
 * Helper to get Google Directions link
 */
export const getDirectionsLink = (): string => {
  if (siteConfig.googleMapsDirectionsUrl && siteConfig.googleMapsDirectionsUrl.trim() !== "") {
    return siteConfig.googleMapsDirectionsUrl;
  }
  if (siteConfig.shopAddress && siteConfig.shopAddress.trim() !== "") {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.shopAddress)}`;
  }
  return "#";
};

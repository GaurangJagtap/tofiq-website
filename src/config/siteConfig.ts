/**
 * Central Configuration for TOFIQ FURNITURE.
 * Inspired by premium showroom experiences (Ashley Furniture style navigation & presentation).
 */
export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  announcementText: string;
  
  // Contact Info
  phoneNumber: string;
  phoneDisplay: string;
  whatsappNumber: string; // E.g. "919820000000"
  whatsappDefaultMessage: string;
  email: string;
  shopAddress: string;
  businessHours: string;
  
  // Maps Integration
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  
  // Social Media Links
  instagramUrl: string;
  facebookUrl: string;
  pinterestUrl: string;
  
  // Currency Settings
  currency: string;
  currencySymbol: string;
}

export const siteConfig: SiteConfig = {
  brandName: "TOFIQ FURNITURE",
  brandTagline: "Artisan Woodcraft & Contemporary Luxury Showroom",
  brandDescription: "Experience bespoke solid wood living room collections, handcrafted brass-inlaid cabinets, royal maharaja jhulas, and sanctuary bedroom furniture curated for elevated modern homes.",
  announcementText: "Complimentary Showroom Design Consultation & White-Glove Regional Delivery",

  // Business Contact Details
  phoneNumber: "+91 98200 00000",
  phoneDisplay: "+91 98200 00000",
  whatsappNumber: "919820000000",
  whatsappDefaultMessage: "Hello TOFIQ Furniture! I am browsing your showroom collection online and would like to enquire about furniture availability and custom orders.",
  email: "concierge@tofiqfurniture.com",
  shopAddress: "TOFIQ Furniture Showroom, Heritage Woodcraft Boulevard, Furniture Design District",
  businessHours: "Monday – Saturday: 10:00 AM – 8:00 PM | Sunday: 11:00 AM – 7:00 PM",

  // Google Maps
  googleMapsEmbedUrl: "",
  googleMapsDirectionsUrl: "",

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

  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");

  let text = customMessage || siteConfig.whatsappDefaultMessage;
  if (productUrl) {
    text += `\nProduct Link: ${productUrl}`;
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

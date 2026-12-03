/**
 * Central Configuration for TOFIQ FURNITURE.
 * Proprietary Business Details & Official Contacts.
 */
export interface SiteConfig {
  brandName: string;
  proprietor: string;
  brandTagline: string;
  brandDescription: string;
  announcementText: string;
  experienceYears: string;
  manufacturingType: string;
  warranty: string;
  
  // Official Contact Info
  phoneNumber: string;
  phoneDisplay: string;
  secondaryContactName: string;
  secondaryPhoneNumber: string;
  secondaryPhoneDisplay: string;
  whatsappNumber: string; // 919834044163 (Only Mr. Tofik Ali)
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
  brandName: "HandCrafted Wood Elegance",
  proprietor: "Mr. Tofik Ali",
  brandTagline: "Handcrafted Solid Wood & Distinctive Antique Designs — Pune",
  brandDescription: "Located at Creaticity Mall, Yerawada, Pune and led by proprietor Mr. Tofik Ali with 10+ years of manufacturing experience, HandCrafted Wood Elegance specializes in Sheesham (Shisham) wood and Teak wood antique furniture, custom made-to-order creations, modular solutions, and interior woodwork backed by an assured 10-year warranty.",
  announcementText: "HandCrafted Wood Elegance • Creaticity Mall, Yerawada, Pune • 10+ Years Craftsmanship • 10-Year Warranty • Sheesham & Teak Wood",
  experienceYears: "10+ Years",
  manufacturingType: "Own Manufacturing",
  warranty: "10-Year Warranty",

  // Official Business Contact Details
  phoneNumber: "+919834044163",
  phoneDisplay: "+91 9834044163",
  secondaryContactName: "Hasib Ali",
  secondaryPhoneNumber: "+918805524163",
  secondaryPhoneDisplay: "+91 8805524163",
  whatsappNumber: "919834044163", // Official WhatsApp of Mr. Tofik Ali (Hasib Ali not linked to WhatsApp)
  whatsappDefaultMessage: "Hello Mr. Tofik Ali, I visited your HandCrafted Wood Elegance showroom website (Lower Ground Floor, Creaticity Mall, Yerawada, Pune) and would like to enquire about your furniture collection.",
  email: "contact@handcraftedwoodelegance.com",
  shopAddress: "Lower Ground Floor, Creaticity Mall, Ishanya Mall Rd, Yerawada, Pune, Maharashtra 411006",
  businessHours: "Monday – Saturday: 10:00 AM – 8:30 PM | Sunday: 11:00 AM – 7:00 PM",

  // Google Maps
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Creaticity+Mall,+Ishanya+Mall+Rd,+Yerawada,+Pune,+Maharashtra+411006&t=&z=16&ie=UTF8&iwloc=&output=embed",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Lower+Ground+Floor+Creaticity+Mall+Ishanya+Mall+Rd+Yerawada+Pune+Maharashtra+411006",

  // Social Channels
  instagramUrl: "https://instagram.com",
  facebookUrl: "https://facebook.com",
  pinterestUrl: "",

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
    text += `\nReference Link: ${productUrl}`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
};

/**
 * Service-Specific WhatsApp Message Helpers
 */
export const getServiceWhatsAppLink = (serviceType: "custom" | "modular" | "interior" | "madetoorder"): string => {
  let msg = "";
  switch (serviceType) {
    case "custom":
      msg = "Hello Mr. Tofik Ali, I am interested in getting customised furniture made according to my requirements. I would like to discuss the details.";
      break;
    case "modular":
      msg = "Hello Mr. Tofik Ali, I would like to enquire about your modular furniture services.";
      break;
    case "interior":
      msg = "Hello Mr. Tofik Ali, I would like to discuss my interior work requirements.";
      break;
    case "madetoorder":
      msg = "Hello Mr. Tofik Ali, I would like to discuss made-to-order furniture tailored to my preferences.";
      break;
  }
  return getWhatsAppLink(msg);
};

/**
 * Product-Specific WhatsApp Message Helper
 */
export const getProductWhatsAppLink = (productName: string, productUrl?: string): string => {
  const msg = `Hello Mr. Tofik Ali, I am interested in the ${productName} displayed on your website. I would like to know more about this product.`;
  return getWhatsAppLink(msg, productUrl);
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

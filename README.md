# Premium Antique & Vintage Furniture E-Commerce Website

Welcome to the **Warm Minimal Luxury** Antique & Vintage Furniture Showroom website. This platform is built for presenting architectural wooden antiques, heritage cabinets, restored chairs, and handcrafted decor with contemporary luxury standards.

---

## 1. Quick Local Execution

To start the local development server:

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## 2. Central Configuration (`src/config/siteConfig.ts`)

All business identity details, owner contact information, WhatsApp numbers, showroom addresses, and social media handles are centralized in one file:

📂 **`src/config/siteConfig.ts`**

### Updating Business & Owner Details:
```typescript
export const siteConfig: SiteConfig = {
  brandName: "YOUR_BRAND_NAME", // Replaces [BRAND_NAME] across the website
  brandTagline: "Curated Antique & Vintage Furniture",
  brandDescription: "Your custom description...",
  announcementText: "Discover Our Latest Collection | Explore Timeless Furniture",

  // Business Contact
  phoneNumber: "+91 98200 00000",
  phoneDisplay: "+91 98200 00000",
  whatsappNumber: "919820000000", // Country code + 10 digits (no +, spaces, or dashes)
  email: "contact@yourfurniturebrand.com",
  shopAddress: "Your Showroom Address, Street, City, State, PIN",
  businessHours: "Monday – Saturday: 10:30 AM – 7:30 PM | Sunday: By Appointment",

  // Google Maps
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...", // Paste embed URL from Google Maps
  googleMapsDirectionsUrl: "", // If left empty, auto-generates directions to shopAddress

  // Social Links (Leave empty "" to hide the corresponding icon)
  instagramUrl: "https://instagram.com/yourhandle",
  facebookUrl: "https://facebook.com/yourpage",
  pinterestUrl: "",

  // Currency
  currency: "INR",
  currencySymbol: "₹",
};
```

---

## 3. Product Catalog & Photography (`src/data/products.ts`)

To add, update, or replace furniture pieces:

📂 **`src/data/products.ts`**

Each product item accepts:
- `id`: Unique identifier (e.g., `prod-010`)
- `slug`: URL slug (e.g., `antique-brass-chest`)
- `name`: Display name
- `sku`: Inventory code
- `category`: Category slug (`antique-furniture`, `wooden-cabinets`, `chairs-seating`, `heritage-doors`, `home-decor`, `tables-desks`)
- `collection`: Collection slug (`royal-collection`, `heritage-collection`, `artisan-collection`, `vintage-collection`, `new-arrivals`)
- `price`: Numeric price in currency
- `priceFormatted`: Formatted display price (e.g., `"₹1,45,000"`) or omit for Price On Enquiry
- `availability`: `"Available" | "Reserved" | "Sold" | "Made to Order" | "Enquiry Only"`
- `images`: Array of image paths (either local files in `public/images/products/` or image URLs)
- `material`, `colour`, `finish`, `dimensions`, `weight`, `origin`, `condition`, `careInstructions`

---

## 4. WhatsApp Click-to-Chat Integration

The website includes 4 integrated WhatsApp enquiry access points:
1. **Floating WhatsApp Concierge**: Fixed at the bottom-right corner across all pages.
2. **Product Page Direct Enquiry**: Automatically encodes the specific piece's name, SKU, and direct URL into the message.
3. **Wishlist Batch Enquiry**: Lets the customer share all their saved pieces in a structured enquiry list.
4. **Homepage & Contact Page Consultation**: Quick direct link for general questions.

*Note: If `whatsappNumber` is left empty in `siteConfig.ts`, the button gracefully hides or disables to prevent broken links.*

---

## 5. Google Maps Setup

1. Search your showroom on [Google Maps](https://maps.google.com).
2. Click **Share** &rarr; **Embed a map**.
3. Copy the URL inside the `src="..."` attribute of the iframe.
4. Paste it into `googleMapsEmbedUrl` in `src/config/siteConfig.ts`.
5. The "GET DIRECTIONS" button automatically directs customers straight to your address using Google's routing API.

---

## 6. Architecture & Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (Warm Minimal Luxury theme palette: `#F5F3EE`, `#EAE7E0`, `#B5A695`, `#383631`, `#75695D`)
- **Typography**: Manrope (Google Fonts 300, 400, 500, 600, 700)
- **Routing**: React Router v7
- **Icons**: Lucide React
- **State Persistence**: Wishlist synced via client-side `localStorage`

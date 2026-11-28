import React from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../config/siteConfig";

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">Privacy Policy</span>
        </nav>

        <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-8 sm:p-12 space-y-6 text-xs sm:text-sm text-[#75695D] leading-relaxed">
          <h1 className="text-2xl font-semibold text-[#383631]">Privacy Policy</h1>
          <p className="text-xs text-[#75695D]">Last revised: February 2026</p>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">1. Information Collection</h2>
            <p>
              When you enquire about an antique or furniture piece through our contact form, email, or direct WhatsApp integration, we collect only the contact details you voluntarily submit (name, phone number, email address, and piece specifications) strictly to provide quotation and product details.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">2. Use of Information</h2>
            <p>
              We use your contact details solely to reply to your product enquiries, verify dimensions, arrange showroom viewings, and coordinate delivery logistics. We never sell, rent, or distribute personal data to third-party commercial marketing brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">3. Local Storage</h2>
            <p>
              This website uses standard browser localStorage strictly to preserve your saved Wishlist items across page refreshes for your convenience. No invasive third-party cross-site trackers are deployed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-[#383631] uppercase tracking-wider">4. Contact Enquiries</h2>
            <p>
              For questions regarding privacy, please contact our team at {siteConfig.email || "our showroom address"}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

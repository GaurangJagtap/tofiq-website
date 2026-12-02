import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  ShieldCheck,
  Factory
} from "lucide-react";
import { siteConfig, getWhatsAppLink, getDirectionsLink } from "../config/siteConfig";
import { useSeo } from "../hooks/useSeo";

export const Contact: React.FC = () => {
  useSeo({
    title: "Visit Showroom at Creaticity Mall, Yerawada, Pune | HandCrafted Wood Elegance",
    description:
      "Visit HandCrafted Wood Elegance at Creaticity Mall, Yerawada, Pune or contact Mr. Tofik Ali (+91 9834044163) and Hasib Ali (+91 8805524163) for custom Sheesham (Shisham) & antique wood furniture.",
    canonicalPath: "/contact",
  });

  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: initialSubject,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 600);
  };

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-bold">Contact & Showroom</span>
        </nav>

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#75695D]">
            PROPRIETOR: {siteConfig.proprietor.toUpperCase()}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#383631] tracking-tight mt-1">
            Connect With {siteConfig.brandName}
          </h1>
          <p className="text-sm text-[#75695D] mt-2 leading-relaxed">
            Have a custom furniture order, room layout dimension query, or would like to visit our showroom and manufacturing workshop? Speak directly with proprietor Mr. Tofik Ali.
          </p>
        </div>

        {/* 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* LEFT: Business Info & Direct WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-8 space-y-6 shadow-xs">
              <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-[#383631] pb-3 border-b border-[#EAE7E0]">
                Showroom & Workshop
              </h2>

              <div className="space-y-4 text-xs text-[#383631]">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Location</span>
                    <p className="leading-relaxed">{siteConfig.shopAddress}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Proprietor Contact</span>
                    <p className="font-semibold">{siteConfig.proprietor}</p>
                    <a href={`tel:${siteConfig.phoneNumber}`} className="text-xs hover:text-[#B5A695] block mt-0.5 font-bold">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Showroom Contact</span>
                    <p className="font-semibold">{siteConfig.secondaryContactName}</p>
                    <a href={`tel:${siteConfig.secondaryPhoneNumber}`} className="text-xs hover:text-[#B5A695] block mt-0.5 font-bold">
                      {siteConfig.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Opening Hours</span>
                    <p className="leading-relaxed">{siteConfig.businessHours}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Electronic Enquiries</span>
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-[#B5A695]">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-[#EAE7E0]">
                <p className="text-xs text-[#75695D] mb-3">
                  For immediate design consults, custom sizing quotes, and photo walkthroughs:
                </p>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-3.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                  <span>Chat with Mr. Tofik Ali (+91 9834044163)</span>
                </a>
              </div>
            </div>

            {/* Credibility Box */}
            <div className="bg-[#FAF9F5] border border-[#B5A695]/30 p-5 space-y-2 text-xs text-[#75695D]">
              <div className="flex items-center space-x-2 text-[#383631] font-bold">
                <Factory className="w-4 h-4 text-[#B5A695]" />
                <span>Own Manufacturing Facility</span>
              </div>
              <p>We craft all Sheesham and Teak wood furniture directly in our workshop with custom order capability.</p>
              <div className="flex items-center space-x-2 text-[#383631] font-bold pt-2">
                <ShieldCheck className="w-4 h-4 text-[#B5A695]" />
                <span>10-Year Warranty Assurance</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-10 shadow-xs">
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-[#383631] mb-2">
              Send an Enquiry
            </h2>
            <p className="text-xs text-[#75695D] mb-6">
              Share your room dimensions, custom furniture requirements, or interior work inquiry below:
            </p>

            {formError && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 text-xs text-red-800 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {submitted ? (
              <div className="p-8 bg-[#FAF9F5] border border-[#B5A695]/40 text-center space-y-4">
                <CheckCircle2 className="w-8 h-8 text-[#383631] mx-auto" />
                <h3 className="font-serif font-bold text-lg text-[#383631]">Enquiry Received</h3>
                <p className="text-xs text-[#75695D] max-w-md mx-auto leading-relaxed">
                  Thank you! Mr. Tofik Ali and our showroom team will contact you shortly regarding your enquiry.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full bg-[#FAF9F5] border border-[#B5A695]/40 px-3.5 py-2.5 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. ramesh@example.com"
                      className="w-full bg-[#FAF9F5] border border-[#B5A695]/40 px-3.5 py-2.5 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#FAF9F5] border border-[#B5A695]/40 px-3.5 py-2.5 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Subject / Service Type
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Custom 6-Seater Sofa / Interior Work"
                      className="w-full bg-[#FAF9F5] border border-[#B5A695]/40 px-3.5 py-2.5 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#383631] mb-1">
                    Message / Custom Specifications *
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your room space, preferred wood (Sheesham / Teak), dimensions, or reference design requirements..."
                    className="w-full bg-[#FAF9F5] border border-[#B5A695]/40 px-3.5 py-2.5 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#75695D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading ? "TRANSMITTING..." : "SUBMIT ENQUIRY"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* GOOGLE MAPS & GET DIRECTIONS SECTION */}
        <section className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE7E0] gap-4">
            <div>
              <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-[#383631]">
                Showroom Location & Workshop
              </h2>
              <p className="text-xs text-[#75695D] mt-0.5">
                {siteConfig.shopAddress}
              </p>
            </div>

            <a
              href={getDirectionsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-[#383631] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#75695D] transition-colors self-start sm:self-auto"
            >
              <span>GET DIRECTIONS</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
            </a>
          </div>

          <div className="relative h-[340px] sm:h-[420px] w-full bg-[#FAF9F5] border border-[#B5A695]/20 overflow-hidden flex items-center justify-center">
            {siteConfig.googleMapsEmbedUrl ? (
              <iframe
                src={siteConfig.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                title="HandCrafted Wood Elegance — Creaticity Mall, Yerawada, Pune"
              />
            ) : (
              <div className="text-center p-6 space-y-2 max-w-md">
                <MapPin className="w-8 h-8 text-[#B5A695] mx-auto" />
                <h3 className="font-serif font-bold text-sm text-[#383631]">
                  {siteConfig.brandName} Showroom
                </h3>
                <p className="text-xs text-[#75695D]">
                  Proprietor: Mr. Tofik Ali ({siteConfig.phoneDisplay})
                </p>
                <div className="pt-2">
                  <a
                    href={getDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#383631] underline hover:text-[#B5A695]"
                  >
                    Open Google Maps Directions &rarr;
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

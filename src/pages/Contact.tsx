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
  ExternalLink 
} from "lucide-react";
import { siteConfig, getWhatsAppLink, getDirectionsLink } from "../config/siteConfig";

export const Contact: React.FC = () => {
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

    // Front-end demonstration submission simulation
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
          <span className="text-[#383631] font-medium">Contact Us</span>
        </nav>

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#75695D]">
            Direct Concierge
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#383631] tracking-tight mt-1">
            Connect With Our Showroom
          </h1>
          <p className="text-sm text-[#75695D] mt-2 leading-relaxed">
            Have questions about an antique piece, custom architectural installation, or showroom visits? Reach out to our team directly.
          </p>
        </div>

        {/* 2-Column Section: Business Information & Quick WhatsApp (Left) + Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* LEFT: Business Info & Actions */}
          <div className="lg:col-span-5 space-y-8">
            {/* Showroom Cards */}
            <div className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-8 space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#383631] pb-3 border-b border-[#EAE7E0]">
                Showroom Details
              </h2>

              <div className="space-y-4 text-xs text-[#383631]">
                {/* Address */}
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Location</span>
                    <p className="leading-relaxed">{siteConfig.shopAddress}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-3.5">
                  <Clock className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Opening Hours</span>
                    <p className="leading-relaxed">{siteConfig.businessHours}</p>
                  </div>
                </div>

                {/* Phone */}
                {siteConfig.phoneNumber && (
                  <div className="flex items-start space-x-3.5">
                    <Phone className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Direct Call</span>
                      <a href={`tel:${siteConfig.phoneNumber}`} className="hover:text-[#B5A695] font-medium">
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>
                )}

                {/* Email */}
                {siteConfig.email && (
                  <div className="flex items-start space-x-3.5">
                    <Mail className="w-4 h-4 text-[#B5A695] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold block text-[#75695D] uppercase text-[10px] tracking-wider mb-0.5">Electronic Enquiries</span>
                      <a href={`mailto:${siteConfig.email}`} className="hover:text-[#B5A695] font-medium">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* WhatsApp Highlight Box */}
              {siteConfig.whatsappNumber && (
                <div className="pt-4 border-t border-[#EAE7E0]">
                  <p className="text-xs text-[#75695D] mb-3">
                    Need instant photo/video angles of a piece? Connect with our curator directly:
                  </p>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center py-3 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#1EBE5D] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 mr-2 fill-current" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-10">
            <h2 className="text-base font-semibold uppercase tracking-wider text-[#383631] mb-2">
              Send an Enquiry
            </h2>
            <p className="text-xs text-[#75695D] mb-6">
              Fill out your requirements below and our showroom team will reach out with dimensions and availability.
            </p>

            {formError && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 text-xs text-red-800 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {submitted ? (
              <div className="p-8 bg-[#F5F3EE] border border-[#B5A695]/40 text-center space-y-4">
                <CheckCircle2 className="w-8 h-8 text-[#383631] mx-auto" />
                <h3 className="font-semibold text-base text-[#383631]">Enquiry Received (Demonstration)</h3>
                <p className="text-xs text-[#75695D] max-w-md mx-auto leading-relaxed">
                  Thank you for your message! This is a front-end demonstration: your form inputs are validated and ready to connect to your transactional email or CRM backend.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2 bg-[#383631] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#75695D]"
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
                      placeholder="e.g. Eleanor Vance"
                      className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 px-3.5 py-2 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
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
                      placeholder="e.g. eleanor@example.com"
                      className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 px-3.5 py-2 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 px-3.5 py-2 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#383631] mb-1">
                      Subject / Interested Piece
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Royal Teak Cabinet enquiry"
                      className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 px-3.5 py-2 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#383631] mb-1">
                    Message / Specifications *
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about the dimensions you require, room aesthetics, or delivery timeline..."
                    className="w-full bg-[#F5F3EE] border border-[#B5A695]/40 px-3.5 py-2 text-xs text-[#383631] focus:outline-none focus:border-[#383631]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#383631] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#75695D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading ? "TRANSMITTING ENQUIRY..." : "SEND ENQUIRY"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* SECTION: GOOGLE MAPS EMBED & GET DIRECTIONS */}
        <section className="bg-[#FFFFFF] border border-[#B5A695]/30 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE7E0] gap-4">
            <div>
              <h2 className="text-base font-semibold uppercase tracking-wider text-[#383631]">
                Store Location & Navigation
              </h2>
              <p className="text-xs text-[#75695D] mt-0.5">
                {siteConfig.shopAddress}
              </p>
            </div>

            <a
              href={getDirectionsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-[#383631] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#75695D] transition-colors self-start sm:self-auto"
            >
              <span>GET DIRECTIONS</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
            </a>
          </div>

          <div className="relative aspect-16/7 min-h-[300px] w-full bg-[#F5F3EE] border border-[#B5A695]/20 overflow-hidden flex items-center justify-center">
            {siteConfig.googleMapsEmbedUrl ? (
              <iframe
                src={siteConfig.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Google Maps Location"
              />
            ) : (
              <div className="text-center p-6 space-y-2 max-w-md">
                <MapPin className="w-8 h-8 text-[#B5A695] mx-auto" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#383631]">
                  Google Maps Embed Container Ready
                </h3>
                <p className="text-xs text-[#75695D]">
                  Insert the verified shop embed iframe URL in <code className="bg-[#EAE7E0] px-1 py-0.5 rounded">src/config/siteConfig.ts</code> under <code className="bg-[#EAE7E0] px-1 py-0.5 rounded">googleMapsEmbedUrl</code> to render the live map here.
                </p>
                <div className="pt-2">
                  <a
                    href={getDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#383631] underline hover:text-[#B5A695]"
                  >
                    Open Google Maps directions dynamically &rarr;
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

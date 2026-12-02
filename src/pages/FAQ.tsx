import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useSeo } from "../hooks/useSeo";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Are these authentic vintage and antique furniture pieces?",
    answer: "Yes. Our collection centers around authentic regional antiques, reclaimed teakwood salvage, and historic architectural items like haveli doors and jharokha balconies. Each piece is individually curated and assessed for structural integrity."
  },
  {
    question: "Can I inspect the furniture piece via video call or high-resolution photos?",
    answer: "Absolutely. Simply click 'Enquire on WhatsApp' on any product page, and our showroom concierge will gladly provide video walkthroughs, detailed joinery close-ups, and natural light photographs."
  },
  {
    question: "How is delivery and white-glove transport handled?",
    answer: "Due to the irreplaceable nature and weight of solid antique wood, pieces are custom crated and transported via experienced art and furniture carriers. We assist with doorstep or room-placement logistics based on your location."
  },
  {
    question: "Do you offer custom sizing or made-to-order architectural pieces?",
    answer: "Select items (such as dining tables crafted from reclaimed timber beams or mirror frames created from antique window arches) can be tailored to custom dimensions. Look for pieces labeled 'Made to Order' or enquire with our studio."
  },
  {
    question: "How should I maintain solid antique teak and sheesham furniture?",
    answer: "We recommend dusting with a soft dry cotton cloth and applying natural clear beeswax once or twice annually. Avoid continuous dampness and synthetic harsh cleaning chemicals."
  },
];

export const FAQ: React.FC = () => {
  useSeo({
    title: "Furniture FAQs — Sheesham & Antique Wood Care | HandCrafted Wood Elegance Pune",
    description:
      "Answers about authentic Sheesham (Shisham) & Teak antique wood furniture, custom sizing, 10-year warranty, and delivery from Creaticity Mall, Yerawada, Pune.",
    canonicalPath: "/faq",
  });

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="bg-[#F5F3EE] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav className="text-xs text-[#75695D] mb-8 flex items-center space-x-2">
          <Link to="/" className="hover:text-[#383631]">Home</Link>
          <span>/</span>
          <span className="text-[#383631] font-medium">FAQ</span>
        </nav>

        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#75695D]">
            Help & Guidance
          </span>
          <h1 className="text-3xl font-semibold text-[#383631] tracking-tight mt-1">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-[#75695D] mt-2">
            Answers to common questions about antique curation, dimensions, packaging, and showroom visits.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#B5A695]/30 overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full py-4 px-6 text-left flex justify-between items-center text-sm font-medium text-[#383631] hover:text-[#B5A695] cursor-pointer"
              >
                <span>{faq.question}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-[#75695D] shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#75695D] shrink-0 ml-4" />
                )}
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-5 text-xs sm:text-sm text-[#75695D] leading-relaxed border-t border-[#EAE7E0] pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

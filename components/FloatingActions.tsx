"use client";

import { MessageCircle, Phone } from "lucide-react";
import { businessInfo } from "@/data/business";

export default function FloatingActions() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={businessInfo.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Abhinaye Ambulance Services"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp 24/7</span>
      </a>

      {/* Mobile Sticky Bottom Bar (CALL NOW + WHATSAPP) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 bg-white border-t border-[#CBD5E1] shadow-lg">
        <a
          href={businessInfo.telHref}
          className="flex items-center justify-center gap-2 bg-[#D92727] text-white font-bold text-sm py-3.5"
        >
          <Phone className="w-4 h-4" />
          CALL NOW
        </a>
        <a
          href={businessInfo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#239B63] text-white font-bold text-sm py-3.5"
        >
          <MessageCircle className="w-4 h-4" />
          WHATSAPP
        </a>
      </div>
    </>
  );
}

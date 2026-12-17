import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { businessInfo } from "@/data/business";
import { CALL_PHONE_NUMBER } from "@/data/constants";

export const metadata: Metadata = {
  title: "Contact Us 24/7 | Abhinaye Ambulance Services Hyderabad",
  description:
    `Call ${CALL_PHONE_NUMBER} or WhatsApp Abhinaye Ambulance Services in Erramanzil, Hyderabad for 24/7 emergency, ICU, ventilator, A/C, Non A/C, and mortuary ambulance services.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#EFF7FF] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#475569]">
            <Link href="/" className="hover:text-[#092D78]">
              Home
            </Link>{" "}
            / <span className="text-[#092D78]">Contact Us</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#092D78]">
            Contact Abhinaye Ambulance Services (24/7)
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl">
            Available 24 Hours / 7 Days in Erramanzil, Hyderabad, Telangana, and for outstation
            locations.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#EFF7FF]/70 border border-[#CBD5E1] rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-[#092D78]">{businessInfo.name}</h2>

              <div className="space-y-3.5 text-sm">
                <p className="flex items-center gap-3">
                  <User className="w-4 h-4 text-[#1456B8] shrink-0" />
                  <span>
                    <strong>Contact Person:</strong> {businessInfo.owner}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D92727] shrink-0" />
                  <a
                    href={businessInfo.telHref}
                    className="font-bold text-base text-[#D92727] underline"
                  >
                    {businessInfo.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#1456B8] shrink-0" />
                  <a href={`mailto:${businessInfo.email}`} className="text-[#1456B8] break-all">
                    {businessInfo.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#239B63] shrink-0" />
                  <span>{businessInfo.availability}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#239B63] shrink-0 mt-0.5" />
                  <a
                    href={businessInfo.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#092D78] underline"
                  >
                    {businessInfo.address}
                  </a>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={businessInfo.telHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  CALL NOW
                </a>
                <a
                  href={businessInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-bold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WHATSAPP
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
              <iframe
                title="Abhinaye Ambulance Services Erramanzil Map"
                src={businessInfo.mapsEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

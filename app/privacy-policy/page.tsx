import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { businessInfo } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy | Abhinaye Ambulance Services Hyderabad",
  description:
    "Read the Privacy Policy of Abhinaye Ambulance Services in Hyderabad regarding phone, WhatsApp, and enquiry details.",
  alternates: { canonical: "/privacy-policy" },
};

const policySections = [
  {
    title: "1. Information We Collect",
    points: [
      "Contact details you share when calling, messaging on WhatsApp, or submitting the enquiry form (such as your name, mobile number, pickup location, destination, and service notes).",
      "Basic website usage data collected through Google Tag Manager to help us understand page visits and improve our website experience.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    points: [
      "To respond quickly to your 24/7 ambulance, ICU, ventilator, oxygen, outstation, or mortuary/freezer box enquiries.",
      "To coordinate ambulance dispatch, pickup, and drop-off details with our team and drivers.",
      "To communicate with you via phone call, WhatsApp, or email regarding your requested service.",
    ],
  },
  {
    title: "3. Data Sharing & Security",
    points: [
      "We do not sell, rent, or trade your personal information to third parties.",
      "Information is shared only within our dispatch team as needed to fulfill your requested ambulance service, or when required by law.",
    ],
  },
  {
    title: "4. Cookies & Third-Party Links",
    points: [
      "Our website uses Google Tag Manager to manage analytics and tag measurement.",
      "When you click WhatsApp, phone, email, or map links, those actions open external apps or services governed by their respective privacy policies.",
    ],
  },
  {
    title: "5. Your Choices & Contact Us",
    points: [
      "You may contact us anytime to ask about, update, or request deletion of enquiry details you have shared with us.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#EFF7FF] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#475569]">
            <Link href="/" className="hover:text-[#092D78]">
              Home
            </Link>{" "}
            / <span className="text-[#092D78]">Privacy Policy</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#092D78]">Privacy Policy</h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl">
            How {businessInfo.name} collects, uses, and protects your contact and enquiry details.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-8">
          <p className="text-sm text-[#475569]">
            Last updated: December 2026
          </p>

          <div className="space-y-6">
            {policySections.map((section) => (
              <div
                key={section.title}
                className="bg-[#F8FBFF] border border-[#E2E8F0] rounded-2xl p-6 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-[#092D78]">{section.title}</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#172B4D]/85 leading-relaxed">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-[#EFF7FF] border border-[#1456B8]/20 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#092D78]">Questions About This Policy?</h2>
            <p className="text-sm text-[#475569]">
              Reach out to {businessInfo.name} ({businessInfo.address}) anytime:
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={businessInfo.telHref}
                className="inline-flex items-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {businessInfo.phoneDisplay}
              </a>
              <a
                href={businessInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${businessInfo.email}`}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FBFF] text-[#092D78] border border-[#CBD5E1] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                {businessInfo.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  businessInfo,
  quickHighlights,
  whyChoosePoints,
} from "@/data/business";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import FleetMarqueeSection from "@/components/FleetMarqueeSection";

const highlightIcons = {
  clock: Clock,
  heartPulse: HeartPulse,
  truck: Truck,
  shield: ShieldCheck,
};

export default function HomePage() {
  return (
    <div>
      {/* C. Hero Section */}
      <HeroSection />

      {/* D. Quick Service Highlights */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickHighlights.map((item) => {
            const Icon = highlightIcons[item.icon];
            return (
              <div
                key={item.title}
                className="bg-[#EFF7FF]/60 border border-[#CBD5E1]/70 rounded-2xl p-6 space-y-3 hover:shadow-md transition-shadow"
              >
                <span className="w-11 h-11 rounded-xl bg-[#092D78] text-white flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="text-lg font-bold text-[#092D78]">{item.title}</h2>
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* E. About Abhinaye Ambulance Services */}
      <section className="py-14 sm:py-20 bg-[#EFF7FF]/50 border-y border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#CBD5E1] shadow-sm bg-white">
              <Image
                src={businessInfo.images.icuInterior}
                alt="ICU and Ventilator Ambulance Interior - Abhinaye Ambulance Services"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#239B63]">
              24 Hours Round-the-Clock Care
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#092D78]">
              About Abhinaye Ambulance Services
            </h2>
            <p className="text-base text-[#172B4D]/85 leading-relaxed">
              Abhinaye Ambulance Services is dedicated to providing dependable ambulance
              transportation solutions in Hyderabad and surrounding locations. We offer 24-hour
              ambulance service options for emergency transportation, patient transfers, local
              and outstation travel, and mortuary transportation requirements.
            </p>
            <p className="text-base text-[#172B4D]/85 leading-relaxed">
              Our goal is to make ambulance transportation accessible through convenient booking
              and direct customer assistance.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-[#092D78] hover:bg-[#1456B8] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                READ MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Our Main Ambulance Services */}
      <ServicesSection />

      {/* F2. Fleet Image Scroll Gallery */}
      <FleetMarqueeSection />

      {/* G. Why Choose Us */}
      <section
        id="why-choose-us"
        className="py-14 sm:py-20 bg-[#EFF7FF]/60 border-y border-[#E2E8F0]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#239B63]">
              Reliability &amp; Trust
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#092D78]">
              Why Choose Abhinaye Ambulance Services?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChoosePoints.map((point) => (
              <div
                key={point}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex items-start gap-3 shadow-xs"
              >
                <CheckCircle2 className="w-5 h-5 text-[#239B63] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-[#172B4D]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Local and Outstation Services */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1456B8]">
              Hyderabad &amp; Beyond
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#092D78]">
              Ambulance Services in Hyderabad &amp; Outstation
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              Whether you need urgent local ambulance transportation within Hyderabad and
              Telangana or planned outstation patient travel, Abhinaye Ambulance Services is
              available 24 hours a day. Contact our team directly to arrange A/C, Non A/C, ICU,
              ventilator, oxygen, or mortuary van transportation.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={businessInfo.telHref}
                className="inline-flex items-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {businessInfo.phoneDisplay}
              </a>
              <a
                href={businessInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#CBD5E1] shadow-sm">
              <Image
                src={businessInfo.images.acInterior}
                alt="A/C and Patient Transportation Ambulance Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* I. Emergency CTA Section */}
      <section className="bg-[#D92727] text-white py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Need an Ambulance? We Are Just a Call Away!
          </h2>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
            Contact Abhinaye Ambulance Services for 24/7 ambulance booking assistance.
          </p>
          <div className="pt-2">
            <a
              href={businessInfo.telHref}
              className="inline-flex items-center gap-2.5 bg-white text-[#D92727] hover:bg-[#EFF7FF] font-extrabold text-lg px-8 py-4 rounded-xl transition-colors shadow-md"
            >
              <Phone className="w-5 h-5" />
              CALL NOW: {businessInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* J. Contact Information & Map Section */}
      <section className="py-14 sm:py-20 bg-[#EFF7FF]/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-2xl font-bold text-[#092D78]">{businessInfo.name}</h2>
            <div className="space-y-3 text-sm">
              <p>
                <strong className="text-[#092D78]">Owner:</strong> {businessInfo.owner}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D92727] shrink-0" />
                <a href={businessInfo.telHref} className="font-bold text-[#D92727]">
                  {businessInfo.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1456B8] shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="text-[#1456B8] break-all">
                  {businessInfo.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#239B63] shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#092D78] hover:bg-[#1456B8] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                Open Contact &amp; Enquiry Form
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
            <iframe
              title="Abhinaye Ambulance Services Location Map"
              src={businessInfo.mapsEmbedUrl}
              className="w-full h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

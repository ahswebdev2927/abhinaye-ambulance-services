"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Truck,
  Wind,
} from "lucide-react";
import { businessInfo, mainServices, serviceCategoryImages } from "@/data/business";

type FilterTab =
  | "All"
  | "Critical Care"
  | "Patient Transport"
  | "24/7 Emergency"
  | "Mortuary & Freezer";

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "All", label: "All Services" },
  { id: "Critical Care", label: "Critical Care & ICU" },
  { id: "Patient Transport", label: "A/C & Outstation" },
  { id: "24/7 Emergency", label: "24/7 Emergency" },
  { id: "Mortuary & Freezer", label: "Mortuary & Freezer" },
];

const TAB_SPOTLIGHTS: Record<
  FilterTab,
  {
    badge: string;
    title: string;
    description: string;
    images: string[];
    imageAlt: string;
    features: string[];
  }
> = {
  All: {
    badge: "Most Requested • 24/7",
    title: "ICU & Ventilator Ambulance Services",
    description:
      "Round-the-clock critical care ambulances in Hyderabad equipped for urgent hospital-to-hospital transfers and outstation ICU transport.",
    images: serviceCategoryImages.criticalCare,
    imageAlt: "ICU and Ventilator Ambulance - Abhinaye Ambulance Services",
    features: ["Ventilator Support", "Oxygen System", "Critical Care Transit", "Local & Outstation"],
  },
  "Critical Care": {
    badge: "Critical Care • 24/7",
    title: "24 Hours ICU, Ventilator & Oxygen Ambulance",
    description:
      "Dedicated ICU, ventilator, and oxygen-supported ambulances for critical patient transfers within Hyderabad and across Telangana.",
    images: serviceCategoryImages.criticalCare,
    imageAlt: "ICU Ambulance interior and exterior medical setup",
    features: ["ICU Ambulance", "Ventilator Support", "Oxygen Cylinder", "Outstation Ready"],
  },
  "Patient Transport": {
    badge: "Comfort & Intercity",
    title: "A/C, Non A/C & Outstation Patient Transport",
    description:
      "Clean, reliable air-conditioned and Non A/C ambulances for comfortable hospital visits, discharges, and long-distance outstation travel.",
    images: serviceCategoryImages.patientTransport,
    imageAlt: "A/C Patient Transportation Ambulance",
    features: ["A/C Cabin", "Non A/C Option", "Outstation Routes", "Stretcher & Seating"],
  },
  "24/7 Emergency": {
    badge: "Immediate Dispatch",
    title: "24/7 Emergency Medical Transportation",
    description:
      "Direct phone dispatch from Erramanzil covering all Hyderabad zones—day or night—with rapid vehicle confirmation.",
    images: serviceCategoryImages.emergency,
    imageAlt: "Abhinaye 24/7 Emergency Ambulance",
    features: ["24/7 Availability", "Direct Phone Booking", "All Hyderabad Zones", "Fast Dispatch"],
  },
  "Mortuary & Freezer": {
    badge: "Dignified Care • 24/7",
    title: "AC Mortuary Vans & Dead Body Freezer Box",
    description:
      "Respectful 24-hour dead body ambulance services, AC mortuary vans on rent, and dead body freezer box rentals for families.",
    images: serviceCategoryImages.mortuaryFreezer,
    imageAlt: "Mortuary Van and Ambulance Service",
    features: ["AC Mortuary Van", "Freezer Box on Rent", "Local & Outstation", "24/7 Assistance"],
  },
};

function CategoryImageCarousel({
  images,
  altPrefix,
}: {
  images: string[];
  altPrefix: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [images.length, isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${altPrefix} photo gallery`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="group/carousel relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#CBEBF2] shadow-sm bg-[#092D78]/5"
    >
      {images.map((src, idx) => (
        <Image
          key={src}
          src={src}
          alt={`${altPrefix} - photo ${idx + 1} of ${images.length}`}
          fill
          sizes="(max-width: 768px) 100vw, 340px"
          className={`object-cover transition-opacity duration-500 ${
            idx === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        />
      ))}

      {/* Subtle bottom gradient for dot visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/50 to-transparent"
      />

      {/* Slide Counter Pill */}
      <span className="absolute top-2.5 right-2.5 z-10 rounded-full bg-black/55 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-0.5">
        {activeIndex + 1} / {images.length}
      </span>

      {/* Prev / Next Buttons */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#092D78] shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#092D78] shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show image ${idx + 1}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-white"
                    : "w-2 bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function matchesTab(category: string, tab: FilterTab): boolean {
  if (tab === "All") return true;
  if (tab === "Critical Care") {
    return category === "Critical Care" || category === "Medical Support";
  }
  if (tab === "Patient Transport") {
    return (
      category === "Patient Transport" ||
      category === "Outstation" ||
      category === "General"
    );
  }
  if (tab === "24/7 Emergency") {
    return category === "24/7 Emergency" || category === "General";
  }
  return category === "Mortuary Services" || category === "Freezer Box";
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Critical Care":
      return HeartPulse;
    case "Medical Support":
      return Wind;
    case "Outstation":
    case "Patient Transport":
      return Truck;
    case "24/7 Emergency":
      return Clock;
    case "Freezer Box":
      return Snowflake;
    default:
      return ShieldCheck;
  }
}

interface ServicesSectionProps {
  showAllInAllTab?: boolean;
}

export default function ServicesSection({ showAllInAllTab = false }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filteredServices = mainServices.filter((service) =>
    matchesTab(service.category, activeTab)
  );

  // On HomePage "All" tab, keep the Bento grid focused (6 diverse cards + Spotlight + Dispatch card)
  // while /services page shows all 15 cards so every #slug anchor is present.
  const displayedServices =
    activeTab === "All" && !showAllInAllTab
      ? filteredServices.filter((s) =>
          [
            "oxygen-system-ambulance",
            "ac-ambulance-services",
            "ventilator-ambulance-outstation",
            "24-hours-ambulance-services",
            "ac-mortuary-vans-on-rent",
            "dead-body-freezer-box-on-rent",
          ].includes(s.slug)
        )
      : filteredServices;

  const spotlight = TAB_SPOTLIGHTS[activeTab];

  return (
    <section id="services" className="py-16 sm:py-22 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        {/* Header + Interactive Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B7CA8]">
              <span className="w-2 h-2 rounded-full bg-[#31A4B2]" aria-hidden="true" />
              Our Ambulance &amp; Mortuary Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#092D78]">
              Specialized Care for Every Medical &amp; Transport Need
            </h2>
            <p className="text-base text-[#475569]">
              Select a category below or call{" "}
              <a
                href={businessInfo.telHref}
                className="font-bold text-[#D92727] hover:underline"
              >
                {businessInfo.phoneDisplay}
              </a>{" "}
              directly to confirm vehicle availability.
            </p>
          </div>

          {!showAllInAllTab && (
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#092D78] hover:text-[#1456B8] shrink-0"
            >
              <span>View All 15 Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex flex-wrap items-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#092D78] text-white shadow-md shadow-[#092D78]/20"
                    : "bg-[#F1F8FC] text-[#172B4D] hover:bg-[#E0F2FA] border border-[#D8ECF5]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          aria-live="polite"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {/* Featured Spotlight Bento Card (2-column span on lg) */}
          <div className="md:col-span-2 bg-gradient-to-br from-[#F4FBFE] via-white to-[#EFF7FF] border border-[#CBEBF2] rounded-3xl p-6 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#DCF4F8] text-[#092D78]">
                <span className="w-2 h-2 rounded-full bg-[#239B63]" aria-hidden="true" />
                {spotlight.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#092D78] leading-tight">
                {spotlight.title}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {spotlight.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {spotlight.features.map((feat) => (
                  <span
                    key={feat}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#172B4D]"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={businessInfo.telHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold text-sm px-5 py-3 shadow-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {businessInfo.phoneDisplay}
                </a>
                <a
                  href={businessInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#239B63] hover:bg-[#1c7f50] text-white font-semibold text-sm px-5 py-3 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="sm:col-span-5">
              <CategoryImageCarousel
                key={activeTab}
                images={spotlight.images}
                altPrefix={spotlight.imageAlt}
              />
            </div>
          </div>

          {/* High-Contrast 24/7 Dispatch Card */}
          <div className="bg-gradient-to-br from-[#092D78] via-[#0E3D96] to-[#1456B8] text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-beacon" aria-hidden="true" />
                Live 24/7 Control Room
              </div>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                Immediate Ambulance Booking in Hyderabad
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                Need an ICU, ventilator, A/C ambulance, or freezer box urgently? Speak
                directly with our dispatch team—no middlemen.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2 text-xs text-white/80">
                <MapPin className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
                <span>Erramanzil, Hyderabad • Local &amp; Outstation</span>
              </div>
              <a
                href={businessInfo.telHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#092D78] hover:bg-[#EFF7FF] font-extrabold text-sm px-5 py-3.5 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D92727]" />
                Tap to Call: {businessInfo.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Individual Service Bento Cards */}
          {displayedServices.map((service) => {
            const Icon = getCategoryIcon(service.category);
            return (
              <article
                key={service.slug}
                id={showAllInAllTab ? service.slug : undefined}
                className="group bg-white border border-[#E2E8F0] hover:border-[#31A4B2]/70 rounded-2xl p-6 shadow-xs hover:shadow-[0_12px_30px_rgba(9,45,120,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-xl bg-[#F1F8FC] group-hover:bg-[#092D78] text-[#1B7CA8] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F1F8FC] text-[#1456B8]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#092D78] group-hover:text-[#1456B8] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#239B63]">24/7 Available</span>
                  <a
                    href={businessInfo.telHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D92727] hover:text-[#B91C1C] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

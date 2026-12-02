import type { Metadata } from "next";
import Link from "next/link";
import { businessInfo } from "@/data/business";
import ServicesSection from "@/components/ServicesSection";

export const metadata: Metadata = {
  title: "Ambulance & Mortuary Services in Hyderabad | Abhinaye Ambulance Services",
  description:
    "24 Hours Ambulance Services, Emergency Medical Services, ICU, Ventilator, Oxygen System, A/C, Non A/C, Dead Body Ambulance, AC Mortuary Vans & Freezer Box on Rent in Hyderabad.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#EFF7FF] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#475569]">
            <Link href="/" className="hover:text-[#092D78]">
              Home
            </Link>{" "}
            / <span className="text-[#092D78]">Our Services</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#092D78]">
            Our Ambulance &amp; Mortuary Services in Hyderabad
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-3xl">
            Available 24/7 for local Hyderabad and outstation transportation. Call{" "}
            <a href={businessInfo.telHref} className="font-bold text-[#D92727]">
              {businessInfo.phoneDisplay}
            </a>{" "}
            to book or confirm specific facilities.
          </p>
        </div>
      </section>

      <ServicesSection showAllInAllTab />
    </div>
  );
}

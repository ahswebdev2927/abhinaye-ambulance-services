import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { businessInfo, whyChoosePoints } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us | Abhinaye Ambulance Services Hyderabad",
  description:
    "Learn about Abhinaye Ambulance Services in Erramanzil, Hyderabad—providing 24/7 emergency, ICU, ventilator, oxygen, A/C, Non A/C, outstation, and mortuary transportation.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#EFF7FF] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#475569]">
            <Link href="/" className="hover:text-[#092D78]">
              Home
            </Link>{" "}
            / <span className="text-[#092D78]">About Us</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#092D78]">
            About Abhinaye Ambulance Services
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl">
            24 Hours / 7 Days ambulance and patient transportation services in Hyderabad,
            Telangana, and outstation locations.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092D78]">
              Dependable 24/7 Ambulance Transportation in Hyderabad
            </h2>
            <p className="text-base text-[#172B4D]/85 leading-relaxed">
              Abhinaye Ambulance Services, led by {businessInfo.owner} in Erramanzil, Hyderabad,
              is dedicated to providing reliable ambulance transportation whenever families or
              hospitals need support—day or night.
            </p>
            <p className="text-base text-[#172B4D]/85 leading-relaxed">
              We serve both local Hyderabad routes and outstation travel across Telangana and
              neighboring states. Our service categories include A/C and Non A/C ambulances, ICU
              and ventilator ambulance categories, oxygen system ambulances, and mortuary van and
              dead body freezer box rental services.
            </p>
            <p className="text-base text-[#172B4D]/85 leading-relaxed">
              Customers can reach us directly at{" "}
              <a href={businessInfo.telHref} className="font-bold text-[#D92727]">
                {businessInfo.phoneDisplay}
              </a>{" "}
              for immediate booking assistance and to confirm specific vehicle facilities.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={businessInfo.telHref}
                className="inline-flex items-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                CALL NOW – {businessInfo.phoneDisplay}
              </a>
              <Link
                href="/services"
                className="inline-flex items-center bg-[#092D78] hover:bg-[#1456B8] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                View All Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD5E1]">
              <Image
                src={businessInfo.images.icuFront}
                alt="Abhinaye ICU Ambulance Exterior"
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CBD5E1]">
              <Image
                src={businessInfo.images.icuInterior}
                alt="Abhinaye ICU Ambulance Interior"
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#EFF7FF]/60 border-t border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#092D78]">
            How We Assist Our Customers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChoosePoints.map((point) => (
              <div
                key={point}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#239B63] shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-[#172B4D]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

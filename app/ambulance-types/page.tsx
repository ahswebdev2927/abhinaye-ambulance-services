import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Info, Phone } from "lucide-react";
import { ambulanceTypesList, businessInfo } from "@/data/business";

export const metadata: Metadata = {
  title: "Ambulance Types | A/C, Non A/C, ICU, Ventilator & Mortuary | Abhinaye",
  description:
    "Explore ambulance categories in Hyderabad: A/C, Non A/C, ICU, Ventilator, Oxygen System, Outstation, Dead Body Ambulance, Mortuary Vans & Freezer Box Rental.",
  alternates: { canonical: "/ambulance-types" },
};

export default function AmbulanceTypesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#EFF7FF] py-12 sm:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#475569]">
            <Link href="/" className="hover:text-[#092D78]">
              Home
            </Link>{" "}
            / <span className="text-[#092D78]">Ambulance Types</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#092D78]">
            Ambulance Service Categories
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-3xl">
            Understand each ambulance and mortuary transportation category in simple terms.
          </p>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-[#EFF7FF] border border-[#1456B8]/25 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-sm text-[#092D78]">
            <Info className="w-5 h-5 text-[#1456B8] shrink-0 mt-0.5" />
            <p>
              <strong>Important Booking Note:</strong> Equipment and facilities vary by vehicle
              category. Please confirm your exact medical or transportation requirements when
              calling <strong>{businessInfo.phoneDisplay}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ambulanceTypesList.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {item.image && (
                    <div className="relative aspect-[16/10] w-full bg-[#EFF7FF]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-2.5">
                    <h2 className="text-xl font-bold text-[#092D78]">{item.title}</h2>
                    <p className="text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={businessInfo.telHref}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Confirm &amp; Book – {businessInfo.phoneDisplay}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

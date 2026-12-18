import Link from "next/link";
import { Home, MessageCircle, Phone, Stethoscope } from "lucide-react";
import { businessInfo } from "@/data/business";

export default function NotFound() {
  return (
    <section className="bg-[#EFF7FF] py-16 sm:py-24 px-4 sm:px-6 flex-1 flex items-center">
      <div className="max-w-2xl mx-auto w-full bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-12 text-center shadow-sm space-y-6">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#EFF7FF] border border-[#1456B8]/20 text-[#1456B8] text-xs font-bold uppercase tracking-wider">
          404 – Page Not Found
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#092D78]">
          We couldn&apos;t find that page
        </h1>

        <p className="text-base text-[#475569] leading-relaxed">
          The page you are looking for may have moved or no longer exists. For 24/7 emergency
          ambulance assistance in Hyderabad, contact us directly or explore our services below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#092D78] hover:bg-[#1456B8] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
          >
            <Home className="w-4 h-4" />
            Go to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#EFF7FF] hover:bg-[#DCEBFF] text-[#092D78] border border-[#1456B8]/25 font-semibold px-6 py-3.5 rounded-xl transition-colors"
          >
            <Stethoscope className="w-4 h-4" />
            View Services
          </Link>
        </div>

        <div className="border-t border-[#E2E8F0] pt-6 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
            24/7 Emergency Contact
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={businessInfo.telHref}
              className="inline-flex items-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {businessInfo.phoneDisplay}
            </a>
            <a
              href={businessInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#239B63] hover:bg-[#1c7f50] text-white font-bold px-6 py-3.5 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp 24/7
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

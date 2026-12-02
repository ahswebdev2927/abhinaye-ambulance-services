"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, PhoneCall, X } from "lucide-react";
import { businessInfo } from "@/data/business";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Ambulance Types", href: "/ambulance-types" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* A. Top Announcement Bar */}
      <div className="bg-[#092D78] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <a
            href={businessInfo.telHref}
            className="inline-flex items-center gap-2 font-semibold hover:text-[#EFF7FF] transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#D92727] fill-[#D92727] shrink-0" />
            <span>
              24/7 Emergency Ambulance Services – Call Now:{" "}
              <span className="underline decoration-white/60">{businessInfo.phoneDisplay}</span>
            </span>
          </a>
          <span className="hidden sm:inline text-white/85 text-xs">
            Erramanzil, Hyderabad • Local &amp; Outstation 24/7
          </span>
        </div>
      </div>

      {/* B. Sticky Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#092D78] rounded-xl"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#CBD5E1] shrink-0 bg-white">
              <Image
                src={businessInfo.images.logo}
                alt="Abhinaye Ambulance Services Logo"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-[#092D78] text-sm sm:text-base tracking-tight">
                ABHINAYE
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-[#239B63] tracking-wide">
                AMBULANCE SERVICES
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors py-1 ${
                    isActive
                      ? "text-[#1456B8] border-b-2 border-[#1456B8]"
                      : "text-[#172B4D] hover:text-[#1456B8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href={businessInfo.telHref}
              className="inline-flex items-center gap-2 bg-[#D92727] hover:bg-[#B91C1C] text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" />
              CALL NOW
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={businessInfo.telHref}
              className="inline-flex items-center gap-1.5 bg-[#D92727] hover:bg-[#B91C1C] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              CALL NOW
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2 rounded-lg text-[#092D78] hover:bg-[#EFF7FF] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 space-y-1.5"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#172B4D] hover:bg-[#EFF7FF] hover:text-[#092D78] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={businessInfo.telHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#D92727] text-white font-bold text-sm px-4 py-3 rounded-xl mt-2"
            >
              <Phone className="w-4 h-4" />
              CALL NOW – {businessInfo.phoneDisplay}
            </a>
          </nav>
        )}
      </header>
    </>
  );
}

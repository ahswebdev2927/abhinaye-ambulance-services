import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaGlobe, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { businessInfo } from "@/data/business";

export default function Footer() {
  return (
    <footer className="bg-[#092D78] text-white pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white border border-white/20 shrink-0">
              <Image
                src={businessInfo.images.logo}
                alt="Abhinaye Ambulance Services Logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-bold text-base leading-tight">{businessInfo.name}</p>
              <p className="text-xs text-[#EFF7FF]/80">24 Hours / 7 Days</p>
            </div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            Dependable 24/7 ambulance and mortuary transportation solutions across Hyderabad,
            Telangana, and outstation locations.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <p className="font-semibold text-base">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/ambulance-types" className="hover:text-white transition-colors">
                Ambulance Types
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Key Services */}
        <div className="space-y-3">
          <p className="font-semibold text-base">Ambulance Services</p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                24 Hours ICU Ambulance
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Ventilator Ambulance
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Oxygen System Ambulance
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                A/C &amp; Non A/C Ambulance
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Mortuary Vans &amp; Freezer Box
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div className="space-y-3">
          <p className="font-semibold text-base">24/7 Contact</p>
          <div className="space-y-2.5 text-sm text-white/85">
            <a
              href={businessInfo.telHref}
              className="flex items-center gap-2 font-bold text-white hover:text-[#EFF7FF]"
            >
              <Phone className="w-4 h-4 text-[#D92727] shrink-0" />
              {businessInfo.phoneDisplay}
            </a>
            <a
              href={`mailto:${businessInfo.email}`}
              className="flex items-center gap-2 hover:text-white break-all"
            >
              <Mail className="w-4 h-4 text-[#239B63] shrink-0" />
              {businessInfo.email}
            </a>
            <a
              href={businessInfo.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-white"
            >
              <MapPin className="w-4 h-4 text-white/75 shrink-0 mt-0.5" />
              <span>{businessInfo.address}</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={businessInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
            <a
              href={businessInfo.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a
              href={businessInfo.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              title="X (Twitter)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <FaXTwitter className="w-4 h-4" />
            </a>
            <a
              href={businessInfo.socials.kikktop}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kikktop"
              title="Kikktop"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <FaGlobe className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
        <p>© 2026 Abhinaye Ambulance Services. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/privacy-policy" className="hover:text-white underline underline-offset-2 transition-colors">
            Privacy Policy
          </Link>
          <span>Owner: {businessInfo.owner}</span>
        </div>
      </div>
    </footer>
  );
}

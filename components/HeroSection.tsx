"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Phone, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import { businessInfo } from "@/data/business";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {
          // Ignore autoplay promise rejection if browser blocks unmuted play
        });
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
      {/* Subtle decorative background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1456B8]/10 blur-3xl"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative">
        {/* Main Hero Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[460px] lg:min-h-[520px]">
          {/* Soft Rounded Brand Ice-Blue Backdrop on Right Half (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-0 bottom-4 w-[52%] rounded-tl-[140px] rounded-tr-[32px] rounded-bl-[48px] rounded-br-[32px] bg-gradient-to-br from-[#DCEBFF] via-[#EFF7FF] to-[#F8FBFF] border border-[#CBD5E1]/70"
          />

          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 relative z-10 space-y-5 lg:pr-6">
            <div
              className="animate-fade-up inline-flex items-center gap-2 bg-white/95 backdrop-blur-xs border border-[#1456B8]/20 text-[#092D78] text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full shadow-xs"
              style={{ animationDelay: "0ms" }}
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#239B63] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#239B63]" />
              </span>
              24/7 Emergency Dispatch • Hyderabad &amp; Outstation
            </div>

            <h1
              className="animate-fade-up text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#092D78]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="block">We provide </span>
              <span className="block bg-gradient-to-r from-[#1456B8] via-[#1D63D0] to-[#D92727] bg-clip-text text-transparent">
                24/7 Ambulance Services
              </span>
              <span className="sr-only"> in Hyderabad</span>
            </h1>

            <p
              className="animate-fade-up text-base sm:text-[17px] text-[#172B4D]/80 leading-relaxed max-w-xl"
              style={{ animationDelay: "180ms" }}
            >
              Abhinaye Ambulance Services delivers rapid, dependable emergency medical
              transport, ICU &amp; ventilator ambulances, oxygen-supported transit, and
              dignified mortuary van services across Hyderabad and outstation routes.
            </p>

            <p
              className="animate-fade-up text-sm sm:text-base font-bold text-[#092D78] tracking-wide"
              style={{ animationDelay: "260ms" }}
            >
              24/7 Available <span className="mx-1.5 text-[#D92727]">|</span> Local &amp; Outstation{" "}
              <span className="mx-1.5 text-[#D92727]">|</span> ICU &amp; Ventilator
            </p>

            <div
              className="animate-fade-up flex flex-wrap items-center gap-5 pt-2"
              style={{ animationDelay: "340ms" }}
            >
              <a
                href={businessInfo.telHref}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D92727] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] text-white font-bold px-7 py-3.5 text-sm sm:text-base shadow-lg shadow-[#D92727]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone className="w-4 h-4 fill-white/20" />
                <span>Call Now – {businessInfo.phoneDisplay}</span>
              </a>

              <Link
                href="#services"
                className="group inline-flex items-center gap-2 text-[#092D78] hover:text-[#1456B8] font-bold text-sm sm:text-base py-2 transition-colors"
              >
                <span>Learn About Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Autoplay Promo Video Card */}
          <div className="lg:col-span-6 relative z-10 flex flex-col items-center justify-center pt-4 lg:pt-0 lg:pl-4">
            {/* Mobile pastel backdrop */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-2 rounded-[40px] bg-gradient-to-br from-[#DCEBFF] to-[#EFF7FF] -z-10"
            />

            {/* Floating Emergency Status Pill */}
            <div
              className="animate-fade-up self-end mr-2 sm:mr-4 mb-2.5 inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-full px-3.5 py-1.5 shadow-sm text-xs font-semibold text-[#092D78]"
              style={{ animationDelay: "380ms" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#D92727] animate-beacon" aria-hidden="true" />
              Ready for Immediate Dispatch
            </div>

            <div
              className="animate-fade-up relative w-full max-w-[540px] rounded-3xl overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(9,45,120,0.16)] bg-[#092D78]"
              style={{ animationDelay: "420ms" }}
            >
              <div className="relative aspect-video w-full">
                <video
                  ref={videoRef}
                  src="/images/abhinaye-promo.mp4"
                  poster={businessInfo.images.icuFront}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Abhinaye Ambulance Services Hyderabad promo video"
                  className="w-full h-full object-cover"
                />

                {/* Subtle bottom gradient for control legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
                />

                {/* Mute / Unmute Toggle Button */}
                <button
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isMuted ? "Unmute promo video audio" : "Mute promo video audio"}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white text-[#092D78] text-xs font-bold px-3.5 py-2 shadow-md transition-all cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-[#D92727]" />
                      <span>Play Audio</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-[#239B63]" />
                      <span>Mute</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Peeking Trust Strip */}
        <div
          className="animate-fade-up relative z-20 mt-8 lg:mt-4 max-w-4xl mx-auto bg-white rounded-2xl border border-[#E2E8F0]/90 shadow-[0_14px_40px_rgba(9,45,120,0.08)] px-5 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ animationDelay: "460ms" }}
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden sm:flex w-10 h-10 rounded-xl bg-[#EFF7FF] text-[#1456B8] items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <p className="text-base sm:text-lg font-extrabold bg-gradient-to-r from-[#092D78] to-[#1456B8] bg-clip-text text-transparent">
                Trusted 24/7 Emergency &amp; Patient Care Across Hyderabad
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                Direct phone booking from Erramanzil to all Hyderabad zones &amp; outstation routes
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 shrink-0">
            {["ICU & Ventilator", "A/C & Non-A/C", "Mortuary & Freezer"].map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EFF7FF] text-[#092D78] border border-[#CBD5E1]/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

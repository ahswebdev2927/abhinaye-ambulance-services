"use client";

import Image from "next/image";
import { useState } from "react";
import { fleetGalleryRows, type FleetGalleryRow } from "@/data/business";

function MarqueeCardGroup({
  row,
  isClone = false,
}: {
  row: FleetGalleryRow;
  isClone?: boolean;
}) {
  return (
    <div
      aria-hidden={isClone ? "true" : undefined}
      className={isClone ? "marquee-group marquee-group-clone" : "marquee-group"}
    >
      {row.images.map((img, idx) => (
        <div
          key={`${row.id}-${isClone ? "clone" : "main"}-${idx}`}
          className="w-[220px] sm:w-[320px] lg:w-[380px] shrink-0 aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden border border-[#CBD5E1]/80 bg-[#EFF7FF] shadow-xs select-none"
        >
          <Image
            src={img.src}
            alt={isClone ? "" : img.alt}
            width={380}
            height={238}
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default function FleetMarqueeSection() {
  const [touchedRowId, setTouchedRowId] = useState<string | null>(null);

  return (
    <section
      id="fleet-gallery"
      aria-labelledby="fleet-gallery-heading"
      className="marquee-section scroll-mt-24 py-10 sm:py-16 bg-gradient-to-b from-[#EFF7FF]/55 via-white to-[#EFF7FF]/40 border-t border-[#E2E8F0]"
    >
      <h2 id="fleet-gallery-heading" className="sr-only">
        Ambulance Fleet Photo Gallery
      </h2>

      <div className="space-y-6 sm:space-y-10">
        {fleetGalleryRows.map((row) => (
          <div
            key={row.id}
            data-touch-paused={touchedRowId === row.id ? "true" : "false"}
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") {
                setTouchedRowId(row.id);
              }
            }}
            onPointerUp={() => setTouchedRowId(null)}
            onPointerCancel={() => setTouchedRowId(null)}
            onPointerLeave={(e) => {
              if (e.pointerType !== "mouse") {
                setTouchedRowId(null);
              }
            }}
            className="marquee-row touch-pan-y"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-2xl font-bold text-[#092D78] text-center">
                {row.heading}
              </h3>
            </div>

            <div className="marquee-viewport marquee-mask w-full">
              <div className="marquee-track" data-direction={row.direction}>
                <MarqueeCardGroup row={row} />
                <MarqueeCardGroup row={row} isClone />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

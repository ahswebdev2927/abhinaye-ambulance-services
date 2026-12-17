import { CALL_PHONE_NUMBER, TEL_HREF, WHATSAPP_HREF } from "@/data/constants";

export const businessInfo = {
  name: "Abhinaye Ambulance Services",
  owner: "A. Anjaiah Goud",
  phoneDisplay: CALL_PHONE_NUMBER,
  telHref: TEL_HREF,
  whatsappHref: `${WHATSAPP_HREF}?text=Hello%20Abhinaye%20Ambulance%20Services%2C%20I%20need%20ambulance%20service.%20Please%20contact%20me.`,
  email: "info@abhinayeambulanceservices.com",
  website: "https://abhinayeambulanceservices.com",
  address: "H.No. 6-3-252/33, Beside IP Quarters, Erramanzil, Hyderabad-82, Telangana, India.",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=H.No.+6-3-252%2F33%2C+Beside+IP+Quarters%2C+Erramanzil%2C+Hyderabad-82%2C+Telangana%2C+India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Erramanzil,+Hyderabad,+Telangana+500082,+India&output=embed",
  availability: "24 Hours / 7 Days",
  serviceArea: "Hyderabad, Telangana, and outstation locations",
  socials: {
    instagram: "https://www.instagram.com/abhinayeambulanceservice",
    facebook: "https://www.facebook.com/share/1eWVVS7Txx/",
    kikktop: "https://kikktop.com/profile/abhinaye",
    x: "https://x.com/ABHINAYE369",
  },
  images: {
    logo: "/images/abhinaye-logo.jpeg",
    icuFront: "/images/icu-ambulance-front.jpeg",
    icuInterior: "/images/icu-ambulance-interior.jpeg",
    acInterior: "/images/ac-ambulance-interior.jpeg",
  },
};

export const quickHighlights = [
  {
    title: "24/7 Ambulance Services",
    description:
      "Round-the-clock ambulance booking assistance across Hyderabad, Telangana, and outstation routes.",
    icon: "clock" as const,
  },
  {
    title: "ICU & Ventilator Ambulance",
    description:
      "ICU and ventilator ambulance service categories for critical patient transfers—confirm facility needs when booking.",
    icon: "heartPulse" as const,
  },
  {
    title: "A/C & Non A/C Ambulance",
    description:
      "Comfortable A/C and Non A/C patient transportation options for local hospital transfers and outstation travel.",
    icon: "truck" as const,
  },
  {
    title: "Dead Body Freezer Box on Rent",
    description:
      "24 hours dead body freezer box on rent and AC mortuary van services handled with dignity and care.",
    icon: "shield" as const,
  },
];

export const mainServices = [
  {
    slug: "24-hours-icu-ambulance",
    title: "24 Hours ICU Ambulance Services",
    category: "Critical Care",
    description:
      "Round-the-clock ICU ambulance services in Hyderabad for urgent hospital-to-hospital and critical patient transfers.",
  },
  {
    slug: "icu-ambulance-services",
    title: "ICU Ambulance Services",
    category: "Critical Care",
    description:
      "Dedicated ICU ambulance transportation category in Hyderabad. Please confirm required critical care facilities when booking.",
  },
  {
    slug: "ventilator-ambulance-services",
    title: "Ventilator Ambulance Services",
    category: "Critical Care",
    description:
      "Ventilator ambulance services in Hyderabad for patients requiring supported medical transportation.",
  },
  {
    slug: "ventilator-ambulance-outstation",
    title: "Ventilator Ambulance Services for Outstation",
    category: "Outstation",
    description:
      "Long-distance ventilator ambulance services from Hyderabad to outstation destinations across Telangana and neighboring states.",
  },
  {
    slug: "oxygen-system-ambulance",
    title: "Oxygen System Ambulance Services",
    category: "Medical Support",
    description:
      "Oxygen system ambulance services in Hyderabad for patients needing oxygen-supported transit.",
  },
  {
    slug: "ac-ambulance-services",
    title: "A/C Ambulance Services",
    category: "Patient Transport",
    description:
      "Air-conditioned ambulance transportation in Hyderabad for comfortable local and intercity patient transfers.",
  },
  {
    slug: "non-ac-ambulance-services",
    title: "Non A/C Ambulance Services",
    category: "Patient Transport",
    description:
      "Dependable Non A/C ambulance services in Hyderabad for accessible local patient transportation.",
  },
  {
    slug: "ambulance-services",
    title: "Ambulance Services",
    category: "General",
    description:
      "Complete ambulance services in Hyderabad for emergency calls, scheduled hospital visits, and patient transfers.",
  },
  {
    slug: "24-hours-ambulance-services",
    title: "24 Hours Ambulance Services",
    category: "24/7 Emergency",
    description:
      `Available day and night—call ${CALL_PHONE_NUMBER} anytime for 24 hours ambulance services in Hyderabad.`,
  },
  {
    slug: "emergency-medical-services",
    title: "Emergency Medical Services",
    category: "24/7 Emergency",
    description:
      "Direct phone booking for emergency medical transportation across Erramanzil and all Hyderabad zones.",
  },
  {
    slug: "dead-body-ambulance-services",
    title: "Dead Body Ambulance Services",
    category: "Mortuary Services",
    description:
      "Respectful dead body ambulance services in Hyderabad and outstation locations, available 24/7.",
  },
  {
    slug: "ac-mortuary-vans-on-rent",
    title: "AC Mortuary Vans on Rent",
    category: "Mortuary Services",
    description:
      "Air-conditioned mortuary vans on rent in Hyderabad for local and long-distance dignified transportation.",
  },
  {
    slug: "mortuary-vans-on-rent",
    title: "Mortuary Vans on Rent",
    category: "Mortuary Services",
    description:
      "Reliable mortuary vans on rent with direct booking assistance from our Hyderabad team.",
  },
  {
    slug: "dead-body-freezer-box-on-rent",
    title: "Dead Body Freezer Box on Rent",
    category: "Freezer Box",
    description:
      "Dead body freezer box on rent in Hyderabad and dead body freezer box ambulance services for families.",
  },
  {
    slug: "24-hours-dead-body-freezer-box",
    title: "24 Hours Dead Body Freezer Box on Rent",
    category: "Freezer Box",
    description:
      `Round-the-clock availability for 24 hours dead body freezer box on rent—call ${CALL_PHONE_NUMBER} anytime.`,
  },
];

export const whyChoosePoints = [
  "24 Hours Round-the-Clock Services",
  "Local & Outstation Ambulance Services",
  "A/C & Non A/C Ambulance Options",
  "ICU and Ventilator Ambulance Service Categories",
  "Oxygen System Ambulance Service Category",
  "Mortuary Van and Freezer Box Rental Options",
  `Direct Phone Booking (${CALL_PHONE_NUMBER})`,
  "Convenient Customer Assistance",
];

export const ambulanceTypesList = [
  {
    id: "ac-ambulance",
    title: "A/C Ambulance Services",
    summary:
      "Air-conditioned patient transport ideal for comfortable local Hyderabad hospital transfers and outstation journeys.",
    image: "/images/ac-ambulance-interior.jpeg",
    imageAlt: "A/C Ambulance patient stretcher interior",
  },
  {
    id: "non-ac-ambulance",
    title: "Non A/C Ambulance Services",
    summary:
      "Practical and dependable Non A/C ambulance category for straightforward local patient transportation.",
    image: "/images/ac-ambulance-interior.jpeg",
    imageAlt: "Non A/C Ambulance interior seating and stretcher",
  },
  {
    id: "icu-ambulance",
    title: "ICU Ambulance Services",
    summary:
      "ICU ambulance category for critical patients needing close medical support during transit. Please confirm specific equipment requirements when calling.",
    image: "/images/icu-ambulance-front.jpeg",
    imageAlt: "Abhinaye ICU Ambulance front exterior view",
  },
  {
    id: "ventilator-ambulance",
    title: "Ventilator Ambulance Services",
    summary:
      "Ventilator ambulance category for local Hyderabad transfers and outstation critical patient transportation. Confirm ventilator availability on call.",
    image: "/images/icu-ambulance-interior.jpeg",
    imageAlt: "ICU and Ventilator Ambulance interior cabin",
  },
  {
    id: "oxygen-ambulance",
    title: "Oxygen System Ambulance Services",
    summary:
      "Ambulance category with oxygen system support for respiratory and hospital-transfer patients.",
    image: "/images/icu-ambulance-interior.jpeg",
    imageAlt: "Ambulance interior with oxygen and monitoring area",
  },
  {
    id: "outstation-ambulance",
    title: "Outstation Ambulance Services",
    summary:
      "24/7 intercity and outstation ambulance transportation from Hyderabad to destinations across Telangana and neighboring states.",
    image: "/images/icu-ambulance-front.jpeg",
    imageAlt: "Outstation Force Traveller Ambulance",
  },
  {
    id: "dead-body-ambulance",
    title: "Dead Body Ambulance Services",
    summary:
      "Dignified, timely dead body transportation services across Hyderabad and outstation routes.",
  },
  {
    id: "mortuary-van",
    title: "Mortuary Van Services (AC & Standard)",
    summary:
      "AC Mortuary Vans on Rent and standard Mortuary Vans on Rent available 24/7 for respectful transit.",
  },
  {
    id: "freezer-box",
    title: "Freezer Box Rental Services",
    summary:
      "24 Hours Dead Body Freezer Box on Rent and Dead Body Freezer Box Ambulance Services in Hyderabad.",
  },
];

export const serviceCategoryImages = {
  // Folder 4: ICU On Wheels (TS 12 UD 1210)
  criticalCare: [
    "/images/4/WhatsApp Image 2026-12-03 at 12.18.27 PM.jpeg",
    "/images/4/WhatsApp Image 2026-12-03 at 12.18.27 PM (1).jpeg",
    "/images/4/WhatsApp Image 2026-12-03 at 12.18.27 PM (2).jpeg",
    "/images/4/WhatsApp Image 2026-12-03 at 12.18.28 PM.jpeg",
    "/images/4/WhatsApp Image 2026-12-03 at 12.18.28 PM (1).jpeg",
  ],
  // Folder 2: Blue Abhinaye Force Traveller (TS 08 UH 2635)
  emergency: [
    "/images/2/WhatsApp Image 2026-12-03 at 12.17.52 PM.jpeg",
    "/images/2/WhatsApp Image 2026-12-03 at 12.17.52 PM (1).jpeg",
    "/images/2/WhatsApp Image 2026-12-03 at 12.17.53 PM.jpeg",
    "/images/2/WhatsApp Image 2026-12-03 at 12.17.53 PM (1).jpeg",
    "/images/2/WhatsApp Image 2026-12-03 at 12.17.53 PM (2).jpeg",
  ],
  // Folder 3: White Force Traveller (TS 25 T 2061)
  patientTransport: [
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.10 PM.jpeg",
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.10 PM (1).jpeg",
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.11 PM.jpeg",
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.11 PM (1).jpeg",
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.11 PM (2).jpeg",
    "/images/3/WhatsApp Image 2026-12-03 at 12.18.11 PM (3).jpeg",
  ],
  // Folder 1: Compact Ambulance Van (AP 23 Y 6247)
  mortuaryFreezer: [
    "/images/1/WhatsApp Image 2026-12-03 at 12.18.43 PM.jpeg",
    "/images/1/WhatsApp Image 2026-12-03 at 12.18.44 PM.jpeg",
    "/images/1/WhatsApp Image 2026-12-03 at 12.18.44 PM (1).jpeg",
    "/images/1/WhatsApp Image 2026-12-03 at 12.18.44 PM (2).jpeg",
    "/images/1/WhatsApp Image 2026-12-03 at 12.18.45 PM.jpeg",
  ],
};

export interface FleetGalleryImage {
  src: string;
  alt: string;
}

export interface FleetGalleryRow {
  id: string;
  direction: "right" | "left";
  images: FleetGalleryImage[];
}

function buildGalleryImages(
  folder: string,
  items: { file: string; alt: string }[]
): FleetGalleryImage[] {
  return items.map(({ file, alt }) => ({
    src: `/images/gallery/${folder}/${file}`,
    alt,
  }));
}

export const fleetGalleryRows: FleetGalleryRow[] = [
  {
    id: "row-1",
    direction: "right",
    images: buildGalleryImages("row-1", [
      {
        file: "abhinaye-icu-ambulance-front-view-hyderabad.jpeg",
        alt: "Abhinaye Ambulance Services blue Force Traveller ICU ambulance front view in Hyderabad",
      },
      {
        file: "abhinaye-icu-on-wheels-left-side-view.jpeg",
        alt: "Abhinaye ICU on Wheels ambulance left side profile",
      },
      {
        file: "abhinaye-24-7-emergency-ambulance-rear-view.jpeg",
        alt: "Abhinaye 24/7 emergency ambulance rear doors with LED display",
      },
      {
        file: "abhinaye-icu-on-wheels-right-side-view.jpeg",
        alt: "Abhinaye ICU on Wheels ambulance right side profile",
      },
      {
        file: "abhinaye-icu-ventilator-ambulance-interior-hyderabad.jpeg",
        alt: "Abhinaye ICU and ventilator ambulance cabin interior with stretcher and medical equipment",
      },
    ]),
  },
  {
    id: "row-2",
    direction: "left",
    images: buildGalleryImages("row-2", [
      {
        file: "abhinaye-ac-ambulance-right-side-view-hyderabad.jpeg",
        alt: "Abhinaye A/C patient transport ambulance right side view in Hyderabad",
      },
      {
        file: "abhinaye-ac-non-ac-ambulance-rear-view.jpeg",
        alt: "Abhinaye A/C and Non A/C ambulance rear doors view",
      },
      {
        file: "abhinaye-ac-ambulance-left-side-view.jpeg",
        alt: "Abhinaye A/C ambulance left side profile",
      },
      {
        file: "abhinaye-ac-ambulance-front-view-hyderabad.jpeg",
        alt: "Abhinaye A/C ambulance front view in Hyderabad",
      },
      {
        file: "abhinaye-ac-ambulance-stretcher-seating-interior.jpeg",
        alt: "Abhinaye A/C ambulance interior with patient stretcher and attendant seating",
      },
      {
        file: "abhinaye-ambulance-freezer-compartment-view.jpeg",
        alt: "Abhinaye ambulance side freezer compartment open view",
      },
    ]),
  },
  {
    id: "row-3",
    direction: "right",
    images: buildGalleryImages("row-3", [
      {
        file: "icu-on-wheels-emergency-ambulance-right-side.jpeg",
        alt: "ICU on Wheels emergency ambulance right side view",
      },
      {
        file: "icu-on-wheels-ventilator-stretcher-interior.jpeg",
        alt: "ICU on Wheels ventilator ambulance interior with stretcher and monitoring setup",
      },
      {
        file: "icu-on-wheels-24-7-ambulance-rear-view.jpeg",
        alt: "ICU on Wheels 24/7 emergency ambulance rear view",
      },
      {
        file: "icu-on-wheels-ambulance-front-view-hyderabad.jpeg",
        alt: "ICU on Wheels Force Traveller ambulance front view in Hyderabad",
      },
      {
        file: "icu-on-wheels-emergency-ambulance-left-side.jpeg",
        alt: "ICU on Wheels 24/7 emergency ambulance left side view",
      },
    ]),
  },
  {
    id: "row-4",
    direction: "left",
    images: buildGalleryImages("row-4", [
      {
        file: "compact-patient-transport-ambulance-rear-view.jpeg",
        alt: "Compact patient transport ambulance van rear view",
      },
      {
        file: "compact-patient-transport-ambulance-front-view.jpeg",
        alt: "Compact patient transport ambulance van front view",
      },
      {
        file: "compact-patient-transport-ambulance-right-side.jpeg",
        alt: "Compact patient transport ambulance van right side view",
      },
      {
        file: "compact-ambulance-stretcher-attendant-seat-interior.jpeg",
        alt: "Compact ambulance van interior with stretcher and attendant seat",
      },
      {
        file: "compact-patient-transport-ambulance-left-side.jpeg",
        alt: "Compact patient transport ambulance van left side view",
      },
    ]),
  },
];

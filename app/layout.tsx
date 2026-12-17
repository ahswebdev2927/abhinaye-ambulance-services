import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { businessInfo } from "@/data/business";
import { CALL_COUNTRY_CODE, CALL_PHONE_NUMBER, GOOGLE_TAG_MANAGER_CODE } from "@/data/constants";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessInfo.website),
  title: "Abhinaye Ambulance Services | 24/7 Ambulance Services in Hyderabad",
  description:
    `Looking for 24/7 ambulance services in Hyderabad? Contact Abhinaye Ambulance Services for A/C, Non A/C, ICU, ventilator, oxygen system, outstation ambulance and mortuary van services. Call ${CALL_PHONE_NUMBER}.`,
  openGraph: {
    title: "Abhinaye Ambulance Services | 24/7 Ambulance Services in Hyderabad",
    description:
      `24/7 Emergency, ICU, Ventilator, Oxygen System, A/C, Non A/C, Outstation Ambulance & Mortuary Van Services in Hyderabad. Call ${CALL_PHONE_NUMBER}.`,
    url: businessInfo.website,
    siteName: businessInfo.name,
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "EmergencyService",
  name: businessInfo.name,
  url: businessInfo.website,
  telephone: `${CALL_COUNTRY_CODE}-${CALL_PHONE_NUMBER}`,
  email: businessInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "H.No. 6-3-252/33, Beside IP Quarters, Erramanzil",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500082",
    addressCountry: "IN",
  },
  areaServed: ["Hyderabad", "Telangana", "Outstation India"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  sameAs: [
    businessInfo.socials.instagram,
    businessInfo.socials.facebook,
    businessInfo.socials.kikktop,
    businessInfo.socials.x,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} scroll-smooth antialiased`}>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_CODE}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#172B4D] font-sans pb-16 md:pb-0">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_CODE}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import ScrollProgressBar from "@/components/shared/ScrollProgressBar";
import PageTransition from "@/components/shared/PageTransition";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: "/images/dk-logo.jpg",
    apple: "/images/dk-logo.jpg",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default: `Cyber Cafe in Bahadurgarh | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Looking for a cyber cafe in Bahadurgarh? DK Internet Point offers PAN services, online forms, printing, photocopy, ticket booking and digital services in Sainik Nagar.",
  keywords: [
    "DK Internet Point",
    "cyber cafe in Bahadurgarh",
    "cyber cafe near me",
    "Sainik Nagar Bahadurgarh cyber cafe",
    "digital service centre Bahadurgarh",
    "PAN card Bahadurgarh",
    "Aadhaar assistance Bahadurgarh",
    "online form filling Bahadurgarh",
    "printing photocopy lamination Bahadurgarh",
    "train ticket booking Bahadurgarh",
    "laptop repair Bahadurgarh",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Everyday Digital Services`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "business-profile-verification":
      "L0RkdlncHi_lUV9fl-e652NBXbk8JcRRNrq5pG4S33k",
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    description:
      "DK Internet Point is a cyber cafe and digital service centre in Sainik Nagar, Bahadurgarh offering PAN card services, Aadhaar assistance, government online forms, printing, photocopy, lamination, train & flight ticket booking, money transfer, and laptop repair.",
    image: `${siteConfig.url}/images/dk-logo.jpg`,
    areaServed: ["Bahadurgarh", "Sainik Nagar", "Jhajjar"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sainik Nagar",
      addressLocality: "Bahadurgarh",
      addressRegion: "Haryana",
      postalCode: "124507",
      addressCountry: "IN",
    },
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
        opens: "09:00",
        closes: "21:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0F172A] font-sans selection:bg-[#0052CC]/15 selection:text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <ScrollProgressBar />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}

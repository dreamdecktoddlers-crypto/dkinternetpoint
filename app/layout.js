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
  title: {
    default: `${siteConfig.name} — Everyday Digital Services`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0F172A] font-sans selection:bg-[#0052CC]/15 selection:text-[#0F172A]">
        <ScrollProgressBar />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}

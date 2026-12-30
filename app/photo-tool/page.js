import PhotoToolApp from "@/components/tools/PhotoToolApp";

export const metadata = {
  title: "Free Passport & PAN Photo Maker Online | DK Photo Tool",
  description:
    "Create passport size, PAN card, visa, and stamp size photos online for free. Generate A4, 4x6, and 5x7 print sheets with crop, brightness, contrast, and border tools by DK Internet Point, Bahadurgarh.",
  keywords: [
    "passport size photo maker online",
    "pan card photo size maker",
    "passport photo print sheet A4",
    "4x6 passport photo maker",
    "DK Photo Tool",
    "DK Internet Point Bahadurgarh",
    "free online photo cropper for forms",
    "visa photo maker India",
  ],
  alternates: {
    canonical: "/photo-tool",
  },
  openGraph: {
    title: "Free Passport & PAN Photo Maker Online | DK Photo Tool",
    description:
      "Make passport, PAN card, visa & stamp photos and generate A4 / 4x6 / 5x7 print sheets instantly for free.",
    url: "https://dkinternetpoint.com/photo-tool",
    siteName: "DK Internet Point",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Passport & PAN Photo Maker Online | DK Photo Tool",
    description:
      "Make passport, PAN card, visa & stamp photos and generate A4 / 4x6 / 5x7 print sheets instantly for free.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "DK Photo Tool — Passport & PAN Photo Maker",
  url: "https://dkinternetpoint.com/photo-tool",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  provider: {
    "@type": "LocalBusiness",
    name: "DK Internet Point",
    url: "https://dkinternetpoint.com",
  },
};

export default function PhotoToolPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PhotoToolApp />
    </>
  );
}

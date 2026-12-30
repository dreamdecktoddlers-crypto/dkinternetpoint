import TypingTutorApp from "@/components/tools/TypingTutorApp";

export const metadata = {
  title: "Free Online Typing Tutor, Speed Test & Games | DK Education Center",
  description:
    "Learn touch typing for free with 100 guided lessons, timed WPM typing speed tests, and 6 fun typing games. Save your progress and scores online by DK Education Center & DK Internet Point, Bahadurgarh.",
  keywords: [
    "free typing tutor online",
    "typing speed test WPM",
    "learn touch typing",
    "typing practice lessons",
    "typing games for students",
    "DK Education Center Bahadurgarh",
    "DK Internet Point typing tutor",
    "government exam typing practice",
  ],
  alternates: {
    canonical: "/typing-tutor",
  },
  openGraph: {
    title: "Free Online Typing Tutor, Speed Test & Games | DK Education Center",
    description:
      "100 guided typing lessons, timed WPM speed tests, and 6 interactive typing games. Free online typing practice.",
    url: "https://dkinternetpoint.com/typing-tutor",
    siteName: "DK Internet Point",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Typing Tutor, Speed Test & Games | DK Education Center",
    description:
      "100 guided typing lessons, timed WPM speed tests, and 6 interactive typing games. Free online typing practice.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "DK Education Center Typing Tutor",
  url: "https://dkinternetpoint.com/typing-tutor",
  applicationCategory: "EducationalApplication",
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

export default function TypingTutorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TypingTutorApp />
    </>
  );
}

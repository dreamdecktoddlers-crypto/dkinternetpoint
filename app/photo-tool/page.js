import PhotoToolApp from "@/components/tools/PhotoToolApp";

export const metadata = {
  title: "DK Photo Tool — Passport & PAN Photo Maker | DK Internet Point",
  description:
    "Free online passport, PAN card, visa, and stamp size photo maker with A4, 4x6, and 5x7 print sheet generator by DK Internet Point, Bahadurgarh.",
  alternates: {
    canonical: "/photo-tool",
  },
};

export default function PhotoToolPage() {
  return <PhotoToolApp />;
}

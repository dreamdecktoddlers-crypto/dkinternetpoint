import TypingTutorApp from "@/components/tools/TypingTutorApp";

export const metadata = {
  title: "Typing Tutor — Free Typing Practice & Games | DK Education Center",
  description:
    "Free online typing tutor with 100 guided lessons, timed typing speed tests, and 6 interactive typing games by DK Education Center & DK Internet Point.",
  alternates: {
    canonical: "/typing-tutor",
  },
};

export default function TypingTutorPage() {
  return <TypingTutorApp />;
}

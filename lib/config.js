/**
 * Central Business Configuration for DK Internet Point.
 * NOTE: Sample contact details, hours, and statistics below are from the
 * design prototype and MUST be verified by the business owner before launch.
 */
export const siteConfig = {
  name: "DK Internet Point",
  tagline: "Your Local Digital Service Partner",
  description:
    "From government applications and document printing to travel bookings and digital payments, DK Internet Point makes your everyday digital work simpler.",
  url: "https://dkinternetpoint.example.com",
  // TODO: Verify phone & WhatsApp number with business owner before launch
  phone: "+91 93157 47576",
  phoneHref: "tel:+919315747576",
  whatsappNumber: "919315747576",
  email: "hello@dkinternetpoint.in",
  // TODO: Verify shop address & Google Maps embed URL with business owner
  address: {
    line1: "DK Internet Point, Sanik Vihar, Sainik Nagar",
    short: "Sanik Vihar, Sainik Nagar, Bahadurgarh, Haryana 124507",
    full: "DK Internet Point, Sanik Vihar, Sainik Nagar, Bahadurgarh, Haryana 124507",
    mapEmbedUrl:
      "https://www.google.com/maps?q=DK+Internet+Point,+Sanik+Vihar,+Sainik+Nagar,+Bahadurgarh,+Haryana+124507&output=embed",
  },
  // TODO: Verify opening hours with business owner
  hours: [
    { day: "Open Everyday (Mon – Sun)", time: "9:00 AM – 9:00 PM" },
  ],
  expectedResponseTime: "Usually replies within 15–30 minutes",
  social: {
    // TODO: Replace with actual DK Internet Point Facebook Page URL
    facebookPageUrl: "https://facebook.com",
    facebookPageName: "DK Internet Point",
  },
  // TODO: Verify these sample statistics with business owner before launch
  stats: [
    {
      label: "Experience",
      value: "10+ Yrs",
      description: "Years of local digital & civic service",
      icon: "Award",
    },
    {
      label: "Community",
      value: "5,000+",
      description: "Happy customers served at our counter",
      icon: "Users",
    },
    {
      label: "Satisfaction",
      value: "98%",
      description: "Customer satisfaction & repeat visits",
      icon: "ThumbsUp",
    },
    {
      label: "Reliability",
      value: "23+",
      description: "Reliable digital services under one roof",
      icon: "BadgeCheck",
    },
  ],
};

/**
 * Generates a wa.me click-to-chat URL with a pre-filled message.
 * @param {string} [message]
 * @returns {string}
 */
export function getWhatsAppUrl(message) {
  const defaultMsg =
    "Hello DK Internet Point, I would like to enquire about your services.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

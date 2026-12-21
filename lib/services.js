export const serviceCategories = [
  {
    id: "government",
    title: "Government Services",
    description:
      "Online form-filling, application assistance, and document submission support for everyday citizen services.",
    services: [
      {
        name: "PAN Card Application & Correction",
        slug: "pan-card",
        icon: "CreditCard",
        shortDescription:
          "Assistance with new PAN card applications, name or date-of-birth corrections, and status tracking.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with PAN Card services.",
      },
      {
        name: "Aadhaar Card Assistance",
        slug: "aadhaar-assistance",
        icon: "Fingerprint",
        shortDescription:
          "Guidance for online Aadhaar address updates, PVC card order, and appointment booking.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with Aadhaar Card services.",
      },
      {
        name: "Government Online Forms",
        slug: "government-forms",
        icon: "FileText",
        shortDescription:
          "Support for Voter ID, Passport, Income, Caste, Residence certificates, and scheme forms.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with Government Online Forms.",
      },
      {
        name: "Income, Caste & Residence Certificates",
        slug: "government-forms",
        icon: "FileCheck",
        shortDescription:
          "Online application assistance for state portal certificates and document uploads.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with Income, Caste, or Residence Certificate applications.",
      },
    ],
  },
  {
    id: "printing",
    title: "Printing & Documentation",
    description:
      "Crisp black & white or colour printing, photocopying, scanning, lamination, and passport photos.",
    services: [
      {
        name: "Printing & Photocopy",
        slug: "printing-photocopy",
        icon: "Printer",
        shortDescription:
          "High-clarity black & white and colour printing, photocopying, scanning, and online document uploads.",
        whatsappMessage:
          "Hello DK Internet Point, I want to enquire about printing and photocopy services.",
      },
      {
        name: "Document & Photo Lamination",
        slug: "lamination",
        icon: "Layers",
        shortDescription:
          "Protective thermal lamination for certificates, ID cards, mark sheets, and photographs.",
        whatsappMessage:
          "Hello DK Internet Point, I want to enquire about document lamination services.",
      },
      {
        name: "Passport Size Photos",
        slug: "printing-photocopy",
        icon: "Camera",
        shortDescription:
          "Quick passport-size and stamp-size photo printing for forms and official applications.",
        whatsappMessage:
          "Hello DK Internet Point, I need passport size photos.",
      },
    ],
  },
  {
    id: "travel",
    title: "Travel & Ticket Booking",
    description:
      "Convenient booking assistance for train, flight, and bus journeys.",
    services: [
      {
        name: "Train Ticket Booking",
        slug: "train-ticket-booking",
        icon: "Train",
        shortDescription:
          "Assistance with railway ticket booking, route checking, and PNR status enquiries.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with train ticket booking.",
      },
      {
        name: "Flight Ticket Booking",
        slug: "flight-ticket-booking",
        icon: "Plane",
        shortDescription:
          "Domestic and international flight ticket booking assistance with itinerary printouts.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with flight ticket booking.",
      },
      {
        name: "Bus Ticket Booking",
        slug: "train-ticket-booking",
        icon: "Bus",
        shortDescription:
          "Intercity and state bus ticket booking assistance for comfortable travel planning.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with bus ticket booking.",
      },
    ],
  },
  {
    id: "banking",
    title: "Banking & Digital Services",
    description:
      "Everyday digital payment, domestic money transfer, recharge, and utility bill payment support.",
    services: [
      {
        name: "Money Transfer & AEPS",
        slug: "money-transfer",
        icon: "ArrowLeftRight",
        shortDescription:
          "Domestic money transfer and AEPS assistance subject to applicable provider terms.",
        whatsappMessage:
          "Hello DK Internet Point, I want assistance with domestic money transfer.",
      },
      {
        name: "Mobile, DTH & Electricity Bills",
        slug: "money-transfer",
        icon: "Zap",
        shortDescription:
          "Quick prepaid/postpaid mobile recharge, DTH recharge, and electricity bill payment.",
        whatsappMessage:
          "Hello DK Internet Point, I want to pay a utility bill or recharge.",
      },
    ],
  },
];

export const popularServices = [
  {
    title: "PAN Card Services",
    slug: "pan-card",
    icon: "CreditCard",
    description:
      "New PAN applications, corrections, and reprint assistance with proper document scanning.",
    featured: true,
  },
  {
    title: "Aadhaar Assistance",
    slug: "aadhaar-assistance",
    icon: "Fingerprint",
    description:
      "Online address update guidance, PVC card ordering, and appointment booking support.",
    featured: false,
  },
  {
    title: "Government Forms",
    slug: "government-forms",
    icon: "FileText",
    description:
      "Accurate form-filling for Voter ID, Passport, Income, Caste, and Residence certificates.",
    featured: false,
  },
  {
    title: "Train Ticket Booking",
    slug: "train-ticket-booking",
    icon: "Train",
    description:
      "Railway ticket booking assistance, seat availability checks, and printed e-tickets.",
    featured: true,
  },
  {
    title: "Flight Ticket Booking",
    slug: "flight-ticket-booking",
    icon: "Plane",
    description:
      "Domestic and international flight booking support with clear fare comparison.",
    featured: false,
  },
  {
    title: "Money Transfer",
    slug: "money-transfer",
    icon: "ArrowLeftRight",
    description:
      "Domestic money transfer, AEPS, mobile recharge, and electricity bill payments.",
    featured: false,
  },
  {
    title: "Printing & Photocopy",
    slug: "printing-photocopy",
    icon: "Printer",
    description:
      "Black & white and colour printing, scanning, passport photos, and document uploads.",
    featured: false,
  },
  {
    title: "Lamination",
    slug: "lamination",
    icon: "Layers",
    description:
      "Durable thermal lamination for certificates, mark sheets, and important documents.",
    featured: false,
  },
];

export const serviceDetails = {
  "pan-card": {
    slug: "pan-card",
    title: "PAN Card Application & Correction",
    category: "Government Services",
    icon: "CreditCard",
    intro:
      "Whether you are applying for a new PAN card or updating existing details, DK Internet Point helps you complete the online application accurately.",
    description:
      "We assist individuals with new PAN card applications (Form 49A), name or date-of-birth corrections, father's name updates, and damaged/lost PAN reprint requests through official online portals.",
    assistance: [
      "New PAN Card application form filling",
      "PAN Card correction / update requests",
      "Document scanning and photo/signature resizing",
      "Acknowledgement receipt printing and status tracking",
    ],
    documents: [
      "Proof of Identity (e.g., Aadhaar Card, Voter ID, or Passport)",
      "Proof of Address (e.g., Aadhaar Card, Utility Bill, or Bank Statement)",
      "Proof of Date of Birth (e.g., Birth Certificate, 10th Marksheet, or Aadhaar)",
      "Recent passport-size colour photographs",
    ],
    process: [
      {
        step: "01",
        title: "Bring Required Documents",
        detail: "Visit our centre with your identity, address, and date-of-birth proofs.",
      },
      {
        step: "02",
        title: "Form Filling & Verification",
        detail: "Our operator fills out the online form and verifies every detail with you.",
      },
      {
        step: "03",
        title: "Document Upload & Receipt",
        detail: "We scan and upload your documents and provide your acknowledgement number.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to receive a PAN card?",
        a: "Processing time depends on the official issuing authority. We provide your acknowledgement number so you can track status anytime.",
      },
      {
        q: "Can I update my name or date of birth on an existing PAN?",
        a: "Yes, we assist with submitting PAN correction applications along with valid supporting documents.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with PAN Card services.",
  },
  "aadhaar-assistance": {
    slug: "aadhaar-assistance",
    title: "Aadhaar Card Assistance",
    category: "Government Services",
    icon: "Fingerprint",
    intro:
      "Get practical help with online Aadhaar services, document uploads, and appointment scheduling.",
    description:
      "DK Internet Point provides assistance for self-service online Aadhaar tasks such as address updates, ordering an Aadhaar PVC card, downloading e-Aadhaar, and booking appointments at authorised Aadhaar Seva Kendras. Note: We do not perform biometric updates or claim direct Aadhaar database access.",
    assistance: [
      "Online Aadhaar address update guidance",
      "Aadhaar PVC card online order assistance",
      "e-Aadhaar download and colour/B&W printing",
      "Booking appointments for biometric or mobile number updates at authorised centres",
    ],
    documents: [
      "Existing Aadhaar number or enrolment slip",
      "Registered mobile number (for OTP-based online services)",
      "Valid Proof of Address (for online address update requests)",
    ],
    process: [
      {
        step: "01",
        title: "Check Service Eligibility",
        detail: "We confirm whether your request can be completed online or requires an authorised centre visit.",
      },
      {
        step: "02",
        title: "OTP & Document Submission",
        detail: "With your consent and OTP, we assist in submitting the online request or booking an appointment.",
      },
      {
        step: "03",
        title: "Print Acknowledgement",
        detail: "Receive a printed copy of your update request number or e-Aadhaar.",
      },
    ],
    faqs: [
      {
        q: "Can I update my mobile number or biometrics at DK Internet Point?",
        a: "No. Biometric and mobile number updates must be done in person at an authorised Aadhaar Seva Kendra. We can help you book an appointment online.",
      },
      {
        q: "Can you help me order a PVC Aadhaar card?",
        a: "Yes, we can assist you in placing an online order for an Aadhaar PVC card.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Aadhaar Card services.",
  },
  "government-forms": {
    slug: "government-forms",
    title: "Government Online Forms & Certificates",
    category: "Government Services",
    icon: "FileText",
    intro:
      "Accurate online form-filling and document upload support for citizen certificates, IDs, and government schemes.",
    description:
      "Filling out online government portals can be confusing due to strict file size limits and formatting rules. We help you apply for Voter ID services, Passport applications, Income, Caste, and Residence certificates, and various government scheme forms.",
    assistance: [
      "Voter ID new registration and correction assistance",
      "Passport online application form filling and appointment booking",
      "Income, Caste, and Residence certificate applications",
      "Scholarship, pension, and government scheme form submissions",
    ],
    documents: [
      "Identity proof (Aadhaar Card / Voter ID)",
      "Address proof and passport-size photograph",
      "Supporting documents specific to the certificate or scheme",
    ],
    process: [
      {
        step: "01",
        title: "Select the Form or Certificate",
        detail: "Tell us which application or certificate you need to apply for.",
      },
      {
        step: "02",
        title: "Scan & Resize Documents",
        detail: "We scan your documents in the exact format and size required by the portal.",
      },
      {
        step: "03",
        title: "Submit & Print Receipt",
        detail: "We review all entries with you before submission and print your application receipt.",
      },
    ],
    faqs: [
      {
        q: "Do you guarantee approval of certificates?",
        a: "Approval is solely decided by the respective government department. We ensure your application and documents are submitted accurately.",
      },
      {
        q: "Can you help resize photos and PDFs for online portals?",
        a: "Yes, we scan, crop, and compress photos, signatures, and PDFs to match portal requirements.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Government Online Forms.",
  },
  "printing-photocopy": {
    slug: "printing-photocopy",
    title: "Printing, Photocopy & Scanning",
    category: "Printing & Documentation",
    icon: "Printer",
    intro:
      "Fast, clear, and reliable printing, photocopying, scanning, and passport-size photo services.",
    description:
      "From single-page form printouts to multi-page study notes and official document sets, DK Internet Point provides crisp black & white and colour printing, photocopying, high-resolution scanning, and online document uploads.",
    assistance: [
      "Black & White and Colour Laser Printing",
      "Black & White and Colour Photocopying",
      "High-resolution Document Scanning (PDF / JPEG)",
      "Passport-size and stamp-size photo printing",
    ],
    documents: [
      "Bring your physical documents for photocopy/scanning, or share files via WhatsApp/USB for printing.",
    ],
    process: [
      {
        step: "01",
        title: "Share Your File or Document",
        detail: "Send your PDF/image on WhatsApp, bring a USB drive, or hand over the original paper.",
      },
      {
        step: "02",
        title: "Choose Print Settings",
        detail: "Select black & white or colour, single-sided or double-sided, and paper size.",
      },
      {
        step: "03",
        title: "Collect Crisp Prints",
        detail: "Your documents are printed or scanned cleanly while you wait.",
      },
    ],
    faqs: [
      {
        q: "Can I send my document on WhatsApp for printing?",
        a: "Yes, you can share your document via WhatsApp when you visit or before arriving.",
      },
      {
        q: "Do you print passport-size photos?",
        a: "Yes, we print passport-size and stamp-size photos on glossy photo paper.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want to enquire about printing and photocopy services.",
  },
  "train-ticket-booking": {
    slug: "train-ticket-booking",
    title: "Train & Bus Ticket Booking Assistance",
    category: "Travel & Ticket Booking",
    icon: "Train",
    intro:
      "Plan your rail and bus journeys without the hassle of slow connections or payment errors.",
    description:
      "DK Internet Point assists travellers with train ticket booking enquiries, route and seat availability checks, e-ticket printouts, and intercity bus ticket bookings. Note: We provide booking assistance and do not claim direct IRCTC authorisation unless confirmed.",
    assistance: [
      "Train route and seat availability checking",
      "Railway e-ticket booking assistance and printouts",
      "PNR status and train schedule enquiries",
      "Intercity and state bus ticket booking assistance",
    ],
    documents: [
      "Passenger names, ages, and gender",
      "Travel date, boarding station, and destination",
      "Valid ID proof details (for travel)",
    ],
    process: [
      {
        step: "01",
        title: "Share Travel Details",
        detail: "Tell us your destination, travel date, and preferred class or bus type.",
      },
      {
        step: "02",
        title: "Check Availability & Fare",
        detail: "We check available trains or buses and confirm the fare with you.",
      },
      {
        step: "03",
        title: "Confirm & Print Ticket",
        detail: "Once booked, we provide a printed copy or digital PDF of your ticket.",
      },
    ],
    faqs: [
      {
        q: "Can I check my PNR status at your centre?",
        a: "Yes, we can check your current PNR status and print your updated ticket.",
      },
      {
        q: "Do you also book bus tickets?",
        a: "Yes, we assist with booking intercity and state bus tickets.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with train ticket booking.",
  },
  "flight-ticket-booking": {
    slug: "flight-ticket-booking",
    title: "Flight Ticket Booking Assistance",
    category: "Travel & Ticket Booking",
    icon: "Plane",
    intro:
      "Compare flight options and book domestic or international air tickets with clear itinerary printouts.",
    description:
      "Whether you are travelling for work, family visits, or holidays, we help you find convenient flight timings, compare fares, and receive your confirmed e-ticket and boarding pass printouts.",
    assistance: [
      "Domestic and international flight search & fare comparison",
      "One-way and round-trip ticket booking assistance",
      "Web check-in and boarding pass printing",
      "Itinerary and baggage allowance guidance",
    ],
    documents: [
      "Passenger full name (matching government ID / Passport)",
      "Travel dates and departure/arrival cities",
      "Passport details (for international travel)",
    ],
    process: [
      {
        step: "01",
        title: "Share Your Travel Plan",
        detail: "Provide your departure city, destination, and preferred travel dates.",
      },
      {
        step: "02",
        title: "Compare Flight Options",
        detail: "Review available airlines, timings, and fares before confirming.",
      },
      {
        step: "03",
        title: "Receive Your E-Ticket",
        detail: "Get a printed itinerary and digital copy sent directly to your phone.",
      },
    ],
    faqs: [
      {
        q: "Can you help with web check-in and boarding pass printing?",
        a: "Yes, bring your PNR/booking reference and we will help you complete web check-in and print your boarding pass.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with flight ticket booking.",
  },
  "money-transfer": {
    slug: "money-transfer",
    title: "Money Transfer, AEPS & Bill Payments",
    category: "Banking & Digital Services",
    icon: "ArrowLeftRight",
    intro:
      "Reliable local assistance for domestic money transfers, AEPS, mobile/DTH recharges, and electricity bills.",
    description:
      "Send money to bank accounts across India, pay utility bills, and complete mobile or DTH recharges with printed confirmation receipts. All financial and AEPS services are provided subject to applicable provider terms and limits.",
    assistance: [
      "Domestic Money Transfer (DMT) assistance",
      "AEPS (Aadhaar Enabled Payment System) assistance",
      "Prepaid & postpaid mobile recharges",
      "DTH recharge and electricity bill payments",
    ],
    documents: [
      "Recipient bank account number and IFSC code (for money transfer)",
      "Consumer number / account ID (for electricity or DTH bills)",
      "Aadhaar number & linked bank name (for AEPS, subject to provider rules)",
    ],
    process: [
      {
        step: "01",
        title: "Provide Account or Bill Details",
        detail: "Share the recipient bank details, mobile number, or electricity consumer number.",
      },
      {
        step: "02",
        title: "Verify & Process",
        detail: "Double-check the amount and details before the transaction is processed.",
      },
      {
        step: "03",
        title: "Collect Receipt",
        detail: "Receive a printed or digital confirmation receipt for your records.",
      },
    ],
    faqs: [
      {
        q: "Do I get a receipt for electricity bill payments and money transfers?",
        a: "Yes, we provide a transaction confirmation receipt for every completed payment.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with domestic money transfer.",
  },
  lamination: {
    slug: "lamination",
    title: "Document & Photo Lamination",
    category: "Printing & Documentation",
    icon: "Layers",
    intro:
      "Protect your important certificates, mark sheets, ID cards, and photographs from moisture, tearing, and daily wear.",
    description:
      "We offer neat, bubble-free thermal lamination for A4 documents, legal-size papers, ID cards, and photographs so your essential records stay safe for years.",
    assistance: [
      "A4 and Legal-size document lamination",
      "ID card and small-format pouch lamination",
      "Certificate, mark sheet, and degree lamination",
      "Photograph lamination",
    ],
    documents: [
      "Bring the original document or photograph you wish to laminate.",
    ],
    process: [
      {
        step: "01",
        title: "Inspect Document",
        detail: "We check the document size and select the right lamination pouch.",
      },
      {
        step: "02",
        title: "Thermal Sealing",
        detail: "Your document is smoothly laminated for a clear, durable finish.",
      },
      {
        step: "03",
        title: "Ready in Minutes",
        detail: "Collect your protected document right away.",
      },
    ],
    faqs: [
      {
        q: "Should I laminate original government certificates?",
        a: "Some official authorities prefer unlaminated originals for verification. If unsure, we recommend keeping a laminated photocopy.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want to enquire about document lamination services.",
  },
};

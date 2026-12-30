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
        detail:
          "Visit our centre with your identity, address, and date-of-birth proofs.",
      },
      {
        step: "02",
        title: "Form Filling & Verification",
        detail:
          "Our operator fills out the online form and verifies every detail with you.",
      },
      {
        step: "03",
        title: "Document Upload & Receipt",
        detail:
          "We scan and upload your documents and provide your acknowledgement number.",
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
        detail:
          "We confirm whether your request can be completed online or requires an authorised centre visit.",
      },
      {
        step: "02",
        title: "OTP & Document Submission",
        detail:
          "With your consent and OTP, we assist in submitting the online request or booking an appointment.",
      },
      {
        step: "03",
        title: "Print Acknowledgement",
        detail:
          "Receive a printed copy of your update request number or e-Aadhaar.",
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
        detail:
          "Tell us which application or certificate you need to apply for.",
      },
      {
        step: "02",
        title: "Scan & Resize Documents",
        detail:
          "We scan your documents in the exact format and size required by the portal.",
      },
      {
        step: "03",
        title: "Submit & Print Receipt",
        detail:
          "We review all entries with you before submission and print your application receipt.",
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
        detail:
          "Send your PDF/image on WhatsApp, bring a USB drive, or hand over the original paper.",
      },
      {
        step: "02",
        title: "Choose Print Settings",
        detail:
          "Select black & white or colour, single-sided or double-sided, and paper size.",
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
    title: "Train & Flight Ticket Booking Assistance",
    category: "Travel & Ticket Booking",
    icon: "Train",
    intro:
      "Plan your rail and air journeys without the hassle of slow connections or payment errors.",
    description:
      "DK Internet Point assists travellers with train and flight ticket booking enquiries, route and seat availability checks, and e-ticket printouts. Note: We provide booking assistance and do not claim direct IRCTC authorisation unless confirmed.",
    assistance: [
      "Train route and seat availability checking",
      "Railway e-ticket booking assistance and printouts",
      "PNR status and train schedule enquiries",
      "Domestic and international flight ticket booking assistance",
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
        detail:
          "Tell us your destination, travel date, and preferred class or bus type.",
      },
      {
        step: "02",
        title: "Check Availability & Fare",
        detail:
          "We check available trains or buses and confirm the fare with you.",
      },
      {
        step: "03",
        title: "Confirm & Print Ticket",
        detail:
          "Once booked, we provide a printed copy or digital PDF of your ticket.",
      },
    ],
    faqs: [
      {
        q: "Can I check my PNR status at your centre?",
        a: "Yes, we can check your current PNR status and print your updated ticket.",
      },
      {
        q: "Do you also book flight tickets?",
        a: "Yes, we assist with booking domestic and international flight tickets.",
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
        detail:
          "Provide your departure city, destination, and preferred travel dates.",
      },
      {
        step: "02",
        title: "Compare Flight Options",
        detail:
          "Review available airlines, timings, and fares before confirming.",
      },
      {
        step: "03",
        title: "Receive Your E-Ticket",
        detail:
          "Get a printed itinerary and digital copy sent directly to your phone.",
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
        detail:
          "Share the recipient bank details, mobile number, or electricity consumer number.",
      },
      {
        step: "02",
        title: "Verify & Process",
        detail:
          "Double-check the amount and details before the transaction is processed.",
      },
      {
        step: "03",
        title: "Collect Receipt",
        detail:
          "Receive a printed or digital confirmation receipt for your records.",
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
        detail:
          "We check the document size and select the right lamination pouch.",
      },
      {
        step: "02",
        title: "Thermal Sealing",
        detail:
          "Your document is smoothly laminated for a clear, durable finish.",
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
  "voter-id": {
    slug: "voter-id",
    title: "Voter ID Services",
    category: "Government Services",
    icon: "FileCheck",
    intro:
      "Assistance with new Voter ID registration (Form 6), constituency transfer, and EPIC detail corrections.",
    description:
      "DK Internet Point helps residents in Bahadurgarh submit new Voter ID applications, update address or name details, and download e-EPIC cards through the official portal.",
    assistance: [
      "New Voter ID registration (Form 6)",
      "Name, age, or address correction (Form 8)",
      "e-EPIC download and colour printing",
    ],
    documents: [
      "Age proof (Birth Certificate / 10th Marksheet / Aadhaar)",
      "Address proof (Aadhaar Card / Electricity Bill / Rent Agreement)",
      "Passport-size photograph",
    ],
    process: [
      {
        step: "01",
        title: "Bring Documents",
        detail: "Visit with your age and address proofs.",
      },
      {
        step: "02",
        title: "Online Form Entry",
        detail: "We fill and verify your details on the portal.",
      },
      {
        step: "03",
        title: "Reference Slip",
        detail: "Receive your application reference number.",
      },
    ],
    faqs: [
      {
        q: "Can I update my address on my existing Voter ID?",
        a: "Yes, we assist with Form 8 address transfer/correction.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Voter ID Services.",
  },
  passport: {
    slug: "passport",
    title: "Passport Application Assistance",
    category: "Government Services",
    icon: "FileText",
    intro:
      "Fresh and renewal Passport Seva online form filling and PSK appointment scheduling assistance.",
    description:
      "We help you accurately complete your fresh or renewal Passport application online, upload/verify required details, and book your Passport Seva Kendra (PSK) appointment.",
    assistance: [
      "Fresh Passport online application",
      "Passport renewal / re-issue form filling",
      "PSK appointment booking and receipt printing",
    ],
    documents: [
      "Aadhaar Card and PAN Card",
      "Birth Certificate or 10th Marksheet",
      "Address proof",
    ],
    process: [
      {
        step: "01",
        title: "Document Check",
        detail: "Verify your identity and address proofs.",
      },
      {
        step: "02",
        title: "Form & Slot Booking",
        detail: "We fill the form and book your PSK slot.",
      },
      {
        step: "03",
        title: "Print Receipt",
        detail: "Collect your appointment receipt.",
      },
    ],
    faqs: [
      {
        q: "Do I still need to visit the PSK?",
        a: "Yes, biometric and document verification is done in person at the PSK.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Passport Application.",
  },
  "income-certificate": {
    slug: "income-certificate",
    title: "Income Certificate Application",
    category: "Government Services",
    icon: "FileCheck",
    intro:
      "State e-District / Saral Haryana portal filing for Income Certificate applications.",
    description:
      "We assist students and families with online Income Certificate applications required for scholarships, EWS, and government schemes.",
    assistance: [
      "Online application form filling",
      "Document scanning and PDF formatting",
      "Application status tracking and printout",
    ],
    documents: [
      "Aadhaar Card / Family ID (PPP)",
      "Self-declaration / income proof",
      "Passport-size photograph",
    ],
    process: [
      {
        step: "01",
        title: "Bring Proofs",
        detail: "Visit with your Aadhaar and Family ID.",
      },
      {
        step: "02",
        title: "Portal Submission",
        detail: "We scan and submit your application online.",
      },
      {
        step: "03",
        title: "Acknowledgement",
        detail: "Get your tracking receipt.",
      },
    ],
    faqs: [
      {
        q: "How do I download the approved certificate?",
        a: "Bring your receipt number and we will print it once approved.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Income Certificate.",
  },
  "caste-certificate": {
    slug: "caste-certificate",
    title: "Caste Certificate Application",
    category: "Government Services",
    icon: "FileCheck",
    intro:
      "Online Caste Certificate application assistance and document upload support.",
    description:
      "We help you submit accurate online Caste Certificate applications with properly scanned supporting documents.",
    assistance: [
      "Online Caste Certificate form filling",
      "Document scanning and upload",
      "Status check and certificate printing",
    ],
    documents: [
      "Aadhaar Card / Family ID (PPP)",
      "Supporting caste proof / patwari or sarpanch report as applicable",
      "Passport-size photograph",
    ],
    process: [
      {
        step: "01",
        title: "Verify Documents",
        detail: "Bring your ID and supporting proofs.",
      },
      {
        step: "02",
        title: "Online Filing",
        detail: "We submit the form accurately.",
      },
      {
        step: "03",
        title: "Receipt",
        detail: "Collect your application slip.",
      },
    ],
    faqs: [
      {
        q: "Can you print the final certificate?",
        a: "Yes, once approved by the department, we print it.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Caste Certificate.",
  },
  "residence-certificate": {
    slug: "residence-certificate",
    title: "Residence / Domicile Certificate",
    category: "Government Services",
    icon: "FileCheck",
    intro:
      "Online Residence / Domicile Certificate application assistance for Haryana residents.",
    description:
      "Get help with online Residence Certificate applications for school, college, and government requirements.",
    assistance: [
      "Online Residence Certificate form filling",
      "Address proof scanning and upload",
      "Receipt printing and status tracking",
    ],
    documents: [
      "Aadhaar Card / Family ID (PPP)",
      "Address proof (Electricity Bill / Ration Card / Voter ID)",
      "Passport-size photograph",
    ],
    process: [
      {
        step: "01",
        title: "Bring Address Proof",
        detail: "Visit with your Aadhaar and address proof.",
      },
      {
        step: "02",
        title: "Submit Online",
        detail: "We fill and upload your documents.",
      },
      {
        step: "03",
        title: "Collect Slip",
        detail: "Receive your application receipt.",
      },
    ],
    faqs: [
      {
        q: "Is Family ID required in Haryana?",
        a: "Yes, Family ID (PPP) is typically required for Haryana portal certificates.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Residence Certificate.",
  },
  "bus-ticket-booking": {
    slug: "bus-ticket-booking",
    title: "Bus Ticket Booking Assistance",
    category: "Travel & Ticket Booking",
    icon: "Bus",
    intro:
      "AC sleeper, Volvo, and state transport intercity bus ticket booking assistance.",
    description:
      "Book comfortable intercity bus seats with clear route timings, fare options, and printed or WhatsApp tickets.",
    assistance: [
      "Intercity AC, sleeper, and Volvo bus booking",
      "Route and timing comparison",
      "Printed e-ticket and WhatsApp PDF",
    ],
    documents: [
      "Passenger name and mobile number",
      "Travel date, boarding point, and destination",
    ],
    process: [
      {
        step: "01",
        title: "Share Route",
        detail: "Tell us your destination and date.",
      },
      {
        step: "02",
        title: "Select Seat",
        detail: "Choose your preferred bus and seat.",
      },
      {
        step: "03",
        title: "Get Ticket",
        detail: "Receive your printed or WhatsApp ticket.",
      },
    ],
    faqs: [
      {
        q: "Can I book bus tickets via WhatsApp?",
        a: "Yes, message us your route and date for quick assistance.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want assistance with Bus Ticket Booking.",
  },
  "passport-photos": {
    slug: "passport-photos",
    title: "Passport Size Photography",
    category: "Printing & Documentation",
    icon: "Camera",
    intro:
      "Instant studio-lit passport and visa size photos printed on glossy photo paper.",
    description:
      "Get crisp passport-size and stamp-size photographs for PAN, Passport, Visa, and exam forms, including digital soft copies resized to portal limits.",
    assistance: [
      "Instant passport & stamp size photo prints",
      "Digital soft copy on WhatsApp/email",
      "Photo & signature resizing for online forms",
    ],
    documents: ["No documents needed — just walk in."],
    process: [
      {
        step: "01",
        title: "Quick Click",
        detail: "We take your photo at our centre.",
      },
      {
        step: "02",
        title: "Print & Resize",
        detail: "Printed on glossy photo paper in minutes.",
      },
      {
        step: "03",
        title: "Collect Prints",
        detail: "Take your prints and digital copy.",
      },
    ],
    faqs: [
      { q: "How long does it take?", a: "Usually ready within 5–10 minutes." },
    ],
    whatsappMessage: "Hello DK Internet Point, I need Passport Size Photos.",
  },
  "bill-payments": {
    slug: "bill-payments",
    title: "Mobile, DTH & Electricity Bill Payments",
    category: "Banking & Digital Services",
    icon: "Zap",
    intro:
      "Instant prepaid/postpaid mobile recharge, DTH recharge, and electricity bill payments.",
    description:
      "Pay your electricity bills and complete mobile or DTH recharges quickly with official printed confirmation receipts.",
    assistance: [
      "Electricity bill payment with printed receipt",
      "Prepaid & postpaid mobile recharges",
      "DTH recharge for all major operators",
    ],
    documents: [
      "Consumer / Account number (for electricity or DTH)",
      "Mobile number and operator name",
    ],
    process: [
      {
        step: "01",
        title: "Share Number",
        detail: "Provide your consumer or mobile number.",
      },
      {
        step: "02",
        title: "Confirm Amount",
        detail: "Verify bill amount or recharge plan.",
      },
      {
        step: "03",
        title: "Collect Receipt",
        detail: "Get instant payment confirmation.",
      },
    ],
    faqs: [
      {
        q: "Do I get a printed receipt for electricity bills?",
        a: "Yes, we provide a printed receipt for every bill payment.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want to pay a bill or recharge.",
  },
  "laptop-repair": {
    slug: "laptop-repair",
    title: "Laptop Repair & Servicing",
    category: "Laptop Repair & Sales",
    icon: "Laptop",
    intro:
      "Reliable laptop diagnostics, screen/keyboard/battery replacement, SSD & RAM upgrades, and OS installation.",
    description:
      "Bring your slow or damaged laptop to DK Internet Point in Sainik Nagar, Bahadurgarh for honest diagnostics, hardware upgrades, and software troubleshooting.",
    assistance: [
      "SSD and RAM speed upgrades",
      "Screen, keyboard, and battery replacement",
      "Windows OS and essential software installation",
    ],
    documents: ["Bring your laptop and charger for inspection."],
    process: [
      {
        step: "01",
        title: "Diagnosis",
        detail: "We inspect the hardware or software issue.",
      },
      {
        step: "02",
        title: "Estimate",
        detail: "Clear upfront cost and time estimate.",
      },
      {
        step: "03",
        title: "Repair & Test",
        detail: "Collect your tested, working laptop.",
      },
    ],
    faqs: [
      {
        q: "Can you speed up my old slow laptop?",
        a: "Yes, upgrading to an SSD and adding RAM usually makes old laptops much faster.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want to enquire about Laptop Repair and Servicing.",
  },
  "laptop-sales": {
    slug: "laptop-sales",
    title: "Laptop Sales (New & Refurbished)",
    category: "Laptop Repair & Sales",
    icon: "Laptop",
    intro:
      "Quality-tested new and refurbished laptops for students, office work, and home use.",
    description:
      "Looking for an affordable, reliable laptop in Bahadurgarh? We offer quality-checked new and refurbished laptops with honest guidance based on your budget and usage.",
    assistance: [
      "New and refurbished laptops for students & office",
      "Pre-tested hardware and battery check",
      "Guidance on choosing the right configuration",
    ],
    documents: ["Visit our centre or message us your budget and requirements."],
    process: [
      {
        step: "01",
        title: "Share Your Need",
        detail: "Tell us your budget and purpose (study/office).",
      },
      {
        step: "02",
        title: "Inspect Options",
        detail: "Check available models in person.",
      },
      {
        step: "03",
        title: "Ready to Use",
        detail: "Get your laptop set up and ready.",
      },
    ],
    faqs: [
      {
        q: "Do you check refurbished laptops before selling?",
        a: "Yes, every laptop is tested for display, keyboard, storage, and battery.",
      },
    ],
    whatsappMessage:
      "Hello DK Internet Point, I want to enquire about buying a Laptop.",
  },
};

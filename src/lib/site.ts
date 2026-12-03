/**
 * Central brand + contact configuration for
 * Wabillahi Taofeeq Moboluwaduro Travels and Tours.
 *
 * NOTE: every phone number, email address and street address below is a
 * FAKE placeholder for this frontend demo. Swap them in this one file and
 * the whole site (navbar, footer, support section, WhatsApp buttons) updates.
 */

export const site = {
  name: "Wabillahi Taofeeq Moboluwaduro Travels and Tours",
  shortName: "WTM Travels & Tours",
  brandTop: "WTM Travels & Tours",
  brandSub: "Wabillahi Taofeeq Moboluwaduro",
  tagline: "Your journey. Our promise.",
  description:
    "Book flight tickets, tours, visa assistance and complete travel packages online with Wabillahi Taofeeq Moboluwaduro Travels and Tours — a trusted travel agency in Lagos, Nigeria.",
  founded: 2013,
} as const;

export const contact = {
  /** Placeholder emails — replace with the real business inbox. */
  email: "hello@wtmtravels.com",
  supportEmail: "support@wtmtravels.com",
  /** Placeholder phone lines — not real numbers. */
  phones: [
    { display: "+234 801 234 5678", href: "tel:+2348012345678" },
    { display: "+234 809 876 5432", href: "tel:+2348098765432" },
  ],
  whatsappNumber: "2348012345678",
  whatsappDisplay: "+234 801 234 5678",
  /** Placeholder office address. */
  addressLine: "14 Unity Avenue, Ikeja",
  city: "Lagos, Nigeria",
  hours: [
    { day: "Monday – Friday", time: "8:30 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed · online bookings 24/7" },
  ],
} as const;

export const primaryPhone = contact.phones[0];

export const whatsappIntroMessage = [
  "Hello WTM Travels & Tours 👋",
  "I'd like to make a travel enquiry.",
  "",
  "Here's what I need:",
  "",
].join("\n");

/** Builds a wa.me link with a pre-filled message. */
export function whatsappLink(message: string = whatsappIntroMessage) {
  const base = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const whatsappHref = whatsappLink();

export const navLinks = [
  { label: "Destinations", href: "/#destinations" },
  { label: "Packages", href: "/#packages" },
  { label: "Services", href: "/#services" },
  { label: "Support", href: "/#contact" },
] as const;

export const stats = [
  { value: "12+", label: "Years of trusted service" },
  { value: "15,000+", label: "Happy travellers" },
  { value: "40+", label: "Destinations covered" },
  { value: "4.9/5", label: "Average customer rating" },
] as const;

export const testimonials = [
  {
    name: "Aisha Bello",
    role: "Umrah pilgrim · Lekki, Lagos",
    quote:
      "From visa to flights to a hotel steps from the Haram, everything was handled for my parents. I tracked every booking right here on the website — completely stress-free.",
    rating: 5,
  },
  {
    name: "Chinedu Okafor",
    role: "Family trip to Dubai · Ikeja",
    quote:
      "I booked our flights, hotel and desert safari in one evening. The flexible payment plan meant we could spread the cost, and the kids still talk about the dune dinner.",
    rating: 5,
  },
  {
    name: "Fatima & Yusuf Sanni",
    role: "Honeymoon in Zanzibar · Abuja",
    quote:
      "WTM planned our honeymoon down to the sunset dhow cruise. Every transfer was on time, every promise was kept. We felt like VIPs from Lagos to Zanzibar and back.",
    rating: 5,
  },
] as const;

export const faqs = [
  {
    q: "How does online booking work?",
    a: "Search flights, tours, visa assistance or packages right on the homepage, pick an option and confirm your details. Your booking is saved instantly with a reference number and appears under “My bookings” in your account. Our team then confirms availability and contacts you within 24 hours to finalise payment and ticketing.",
  },
  {
    q: "How long does visa processing take?",
    a: "It depends on the destination: UAE tourist visas typically take 3–7 working days, Umrah visas 5–10 working days, Türkiye e-visas are often instant, while UK and Schengen visas can take 2–6 weeks depending on embassy appointment slots. We review your documents before submission so nothing is rejected for avoidable mistakes.",
  },
  {
    q: "What is included in the Umrah package?",
    a: "Return flights from Lagos, Umrah visa processing, 5-star hotels within walking distance of the Haram in Makkah and Madinah, daily breakfast, guided ziyarah tours and private airport transfers. A dedicated group coordinator travels with every departure.",
  },
  {
    q: "Can I pay in instalments?",
    a: "Yes. For packages and tours you can reserve with a 40% deposit and spread the balance over up to 3 months before departure. Flight tickets must be paid in full before ticketing to hold the fare. We accept bank transfer, card and USSD payments.",
  },
  {
    q: "Can I change or cancel a booking?",
    a: "You can cancel any pending booking free of charge from “My bookings” in your account. Confirmed flights and packages follow the airline or supplier's change and refund rules — our support team will walk you through the options and any fare differences before you decide.",
  },
  {
    q: "Do you handle group and corporate travel?",
    a: "Absolutely — we arrange family reunions, church and mosque groups, school trips, corporate retreats and conference travel with discounted group fares, invoicing and a dedicated account manager. Send us a message through the support form and we'll prepare a custom quote.",
  },
] as const;

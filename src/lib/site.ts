/**
 * Central place for brand details, service catalogue and pricing.
 * Update the contact details below with the real business lines when ready.
 */

export const site = {
  name: "Kasfad Laundry Services",
  shortName: "Kasfad",
  tagline: "Fresh clothes. Zero stress.",
  description:
    "Kasfad Laundry Services picks up, professionally cleans, and delivers your laundry across Lagos — wash & fold, dry cleaning, pressing, bedding and more.",
  phoneDisplay: "+234 801 234 5678",
  phoneHref: "tel:+2348012345678",
  whatsappNumber: "2348012345678",
  email: "hello@kasfadlaundry.com",
  address: "14 Admiralty Way, Lekki Phase 1, Lagos",
  mapUrl: "https://maps.google.com/?q=Admiralty+Way+Lekki+Phase+1+Lagos",
  hours: [
    { day: "Monday", time: "7:00 AM – 8:00 PM" },
    { day: "Tuesday", time: "7:00 AM – 8:00 PM" },
    { day: "Wednesday", time: "7:00 AM – 8:00 PM" },
    { day: "Thursday", time: "7:00 AM – 8:00 PM" },
    { day: "Friday", time: "7:00 AM – 8:00 PM" },
    { day: "Saturday", time: "8:00 AM – 7:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "X", href: "https://x.com" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hello Kasfad, I'd like to book a laundry pickup.",
)}`;

export const navLinks = [
  { label: "Our services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why choose us", href: "#why-kasfad" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#booking" },
] as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  /** Unit price used by the live estimate. 0 means "custom quote". */
  rate: number;
  unit: "kg" | "item" | "quote";
  turnaround: string;
  icon: "wash" | "sparkles" | "iron" | "bed" | "footprints" | "building";
};

export const services: Service[] = [
  {
    id: "wash-fold",
    title: "Wash & Fold",
    description:
      "Everyday laundry washed with skin-friendly detergents, tumble dried and folded ready for the wardrobe.",
    priceLabel: "₦1,200 / kg",
    rate: 1200,
    unit: "kg",
    turnaround: "48 hours",
    icon: "wash",
  },
  {
    id: "dry-cleaning",
    title: "Dry Cleaning",
    description:
      "Suits, native wear, silk and other delicate fabrics cleaned by specialists who know their care labels.",
    priceLabel: "₦2,500 / item",
    rate: 2500,
    unit: "item",
    turnaround: "48 – 72 hours",
    icon: "sparkles",
  },
  {
    id: "ironing",
    title: "Ironing & Pressing",
    description:
      "Steam pressed, crisply creased and hung on hangers so you step out looking boardroom sharp.",
    priceLabel: "₦700 / item",
    rate: 700,
    unit: "item",
    turnaround: "24 hours",
    icon: "iron",
  },
  {
    id: "bedding",
    title: "Duvets & Bedding",
    description:
      "Deep cleaned and sanitised duvets, blankets, curtains and bed sheets — dust mites, gone.",
    priceLabel: "₦4,500 / item",
    rate: 4500,
    unit: "item",
    turnaround: "72 hours",
    icon: "bed",
  },
  {
    id: "sneakers",
    title: "Sneakers & Bags",
    description:
      "Gentle, hand-finished cleaning for trainers, loafers and designer bags. Restored, not rushed.",
    priceLabel: "₦3,000 / pair",
    rate: 3000,
    unit: "item",
    turnaround: "72 hours",
    icon: "footprints",
  },
  {
    id: "corporate",
    title: "Corporate & Bulk",
    description:
      "Scheduled laundry for offices, hotels, salons, hospitals and short-lets with monthly invoicing.",
    priceLabel: "Custom quote",
    rate: 0,
    unit: "quote",
    turnaround: "Flexible",
    icon: "building",
  },
];

export const loadSizes = [
  { value: "small", label: "Small — 1 to 5 kg / items", units: 5 },
  { value: "medium", label: "Medium — 6 to 10 kg / items", units: 10 },
  { value: "large", label: "Large — 11 to 20 kg / items", units: 20 },
  { value: "extra", label: "Extra large — 20+ kg / items", units: 25 },
] as const;

export const areas = [
  "Lekki Phase 1",
  "Ikate / Oniru",
  "Victoria Island",
  "Ikoyi",
  "Ajah / Sangotedo",
  "Chevron Drive",
  "Yaba",
  "Surulere",
  "Ikeja GRA",
  "Gbagada",
  "Magodo",
  "Maryland / Anthony",
  "Festac / Ago Palace",
  "Other area in Lagos",
] as const;

export const timeSlots = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
] as const;

export const deliveryOptions = [
  {
    value: "standard",
    label: "Standard — back in 48 hours",
    short: "Standard · 48 hours",
    fee: 0,
  },
  {
    value: "express",
    label: "Express — back in 24 hours (+₦1,500)",
    short: "Express · 24 hours",
    fee: 1500,
  },
  {
    value: "same-day",
    label: "Same-day — back tonight (+₦3,000)",
    short: "Same-day",
    fee: 3000,
  },
] as const;

export const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

export function estimateTotal(input: {
  service?: string;
  loadSize?: string;
  deliveryOption?: string;
}) {
  const service = services.find((s) => s.id === input.service);
  const load = loadSizes.find((l) => l.value === input.loadSize);
  const delivery = deliveryOptions.find((d) => d.value === input.deliveryOption);

  if (!service || !load || service.unit === "quote") return null;

  const base = service.rate * load.units;
  const fee = delivery?.fee ?? 0;

  return { base, fee, total: base + fee, service, load };
}

export const steps = [
  {
    title: "Book in 60 seconds",
    body: "Fill the booking form and tell us when to come. No calls, no waiting on hold.",
  },
  {
    title: "We pick up",
    body: "A Kasfad rider arrives in your chosen time slot, weighs your load and gives you a receipt.",
  },
  {
    title: "Cleaned with care",
    body: "Sorted by colour and fabric, washed, pressed and quality-checked by a supervisor.",
  },
  {
    title: "Delivered fresh",
    body: "Back at your door — folded, hung or wrapped, exactly how you like it.",
  },
];

export const stats = [
  { value: "4,800+", label: "Loads cleaned" },
  { value: "24 hr", label: "Express turnaround" },
  { value: "98%", label: "On-time delivery" },
  { value: "4.9/5", label: "Customer rating" },
];

export const testimonials = [
  {
    name: "Chidinma O.",
    role: "Lekki Phase 1, Lagos",
    quote:
      "They picked up on Saturday morning and my family's clothes came back Monday evening, folded better than I ever could. I'm never going back.",
    rating: 5,
  },
  {
    name: "Emeka A.",
    role: "Victoria Island",
    quote:
      "My suits finally come back without that shiny press mark. The team actually reads the care labels — that alone earned my subscription.",
    rating: 5,
  },
  {
    name: "Blessing N.",
    role: "Airbnb host, Ikoyi",
    quote:
      "I manage three short-lets and Kasfad handles all the bedding turnaround. Guests keep mentioning how fresh the rooms smell.",
    rating: 5,
  },
  {
    name: "Tunde B.",
    role: "Ikeja GRA",
    quote:
      "Booked at 9pm, rider was at my gate before 8am the next morning. My shirts came back on hangers, not squeezed into a bag.",
    rating: 5,
  },
  {
    name: "Amaka E.",
    role: "Gbagada",
    quote:
      "I have two kids and a full-time job. The weekly wash-and-fold plan is the single best subscription I pay for — genuinely.",
    rating: 5,
  },
  {
    name: "Segun F.",
    role: "Facility manager, Victoria Island",
    quote:
      "We route all our office linen through Kasfad on a fixed weekly schedule. Invoices are clean, pickups are on time, no chasing.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "How does pricing work?",
    a: "Wash & fold is charged per kilogram, dry cleaning, pressing and bedding per item. Your booking form shows an estimate; the final price is confirmed after we weigh or count your items at pickup. No hidden fees.",
  },
  {
    q: "Which areas do you cover?",
    a: "We currently pick up across Lagos — Lekki, Ikate, Victoria Island, Ikoyi, Ajah, Chevron Drive, Yaba, Surulere, Ikeja GRA, Gbagada, Magodo, Maryland and nearby areas. Outside these? Send us a message and we'll see what we can do.",
  },
  {
    q: "What if my clothes are delicate?",
    a: "Tell us in the notes and we'll flag the load for hand-wash or dry cleaning. Sequins, silk, lace, agbada and anything with a special care label gets handled by a senior attendant.",
  },
  {
    q: "Do you use harsh chemicals?",
    a: "No. We use biodegradable, dermatologically friendly detergents and a separate softener for baby and sensitive-skin loads. Just mention it when booking.",
  },
  {
    q: "What if something gets damaged?",
    a: "Every load is inspected at drop-off and pickup. In the rare case something is damaged by our process, we cover repair or replacement up to our care guarantee limit per item.",
  },
  {
    q: "Can I reschedule or cancel?",
    a: "Yes — free of charge up to 2 hours before your pickup window. Just call or WhatsApp us with your booking reference.",
  },
];

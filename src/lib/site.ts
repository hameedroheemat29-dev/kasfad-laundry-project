/**
 * Central place for brand details, contact details and pricing.
 *
 * Contact details are kept in one block on purpose: when the business supplies
 * a WhatsApp line or a walk-in address, add it here and every page, button and
 * WhatsApp hand-off updates with it.
 */

export const site = {
  name: "Kasfad Laundry Services",
  shortName: "Kasfad",
  tagline: "Fresh clothes. Zero stress.",
  description:
    "Kasfad Laundry Services picks up, professionally cleans, and delivers your laundry across Lagos — wash & fold, dry cleaning, pressing, bedding and more.",
  hours: [
    { day: "Monday", time: "7:00 AM – 8:00 PM" },
    { day: "Tuesday", time: "7:00 AM – 8:00 PM" },
    { day: "Wednesday", time: "7:00 AM – 8:00 PM" },
    { day: "Thursday", time: "7:00 AM – 8:00 PM" },
    { day: "Friday", time: "7:00 AM – 8:00 PM" },
    { day: "Saturday", time: "8:00 AM – 7:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
} as const;

export const contact = {
  /** Business WhatsApp line — the chat buttons open this number. */
  whatsappNumber: "2349030899870",
  whatsappDisplay: "+234 903 089 9870",
  /** Call lines, primary first. */
  phones: [
    { display: "0815 443 1670", href: "tel:+2348154431670" },
    { display: "0813 947 9038", href: "tel:+2348139479038" },
  ],
  /** Walk-in / drop-off address. */
  addressLine: "39, Abu-Alfred Street, Obawole",
  city: "Lagos State",
  mapUrl: "https://maps.google.com/?q=39+Abu-Alfred+Street+Obawole+Lagos+State",
  payment: {
    bank: "Moniepoint",
    accountName: "OLADIPUPO TOHEEB",
    accountNumber: "9030899870",
  },
} as const;

/** Where the business collects and delivers. */
export const serviceArea = "Lagos, Nigeria";

/** Best-guess address line for display — falls back to the service area. */
export const locationLabel = contact.addressLine
  ? `${contact.addressLine}, ${contact.city}`
  : serviceArea;

/** First call line, used where a single number is enough. */
export const primaryPhone = contact.phones[0];

/**
 * The message WhatsApp opens with. It introduces Kasfad and states the
 * customer's question, so nobody has to type anything.
 */
export const whatsappIntroMessage = [
  "Hello Kasfad Laundry Services 👋",
  "I'd like to ask about your laundry service.",
  "",
  "Here's what I need:",
  "",
].join("\n");

/**
 * Builds a wa.me link with the message pre-filled. When no number is
 * configured the link falls back to WhatsApp's own contact picker, so the
 * draft message is never lost.
 */
export function whatsappLink(message: string = whatsappIntroMessage) {
  const base = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const whatsappHref = whatsappLink();

export const navLinks = [
  { label: "Our services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Prices", href: "#price-list" },
  { label: "Why choose us", href: "#why-kasfad" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#booking" },
] as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  /** Starting price per item used by the live estimate. 0 means "custom quote". */
  rate: number;
  unit: "item" | "quote";
  turnaround: string;
  icon: "wash" | "sparkles" | "iron" | "bed" | "footprints" | "building";
};

export const services: Service[] = [
  {
    id: "wash-fold",
    title: "Wash & Fold",
    description:
      "Everyday laundry washed with skin-friendly detergents, tumble dried and folded ready for the wardrobe.",
    priceLabel: "From ₦250 / item",
    rate: 250,
    unit: "item",
    turnaround: "24 hours",
    icon: "wash",
  },
  {
    id: "dry-cleaning",
    title: "Dry Cleaning",
    description:
      "Suits, native wear, silk and other delicate fabrics cleaned by specialists who know their care labels.",
    priceLabel: "From ₦1,000 / item",
    rate: 1000,
    unit: "item",
    turnaround: "48 hours",
    icon: "sparkles",
  },
  {
    id: "ironing",
    title: "Ironing & Pressing",
    description:
      "Steam pressed, crisply creased and hung on hangers so you step out looking boardroom sharp.",
    priceLabel: "From ₦300 / item",
    rate: 300,
    unit: "item",
    turnaround: "24 hours",
    icon: "iron",
  },
  {
    id: "bedding",
    title: "Duvets & Bedding",
    description:
      "Deep cleaned and sanitised duvets, blankets, curtains and bed sheets — dust mites, gone.",
    priceLabel: "From ₦1,000 / item",
    rate: 1000,
    unit: "item",
    turnaround: "48 – 72 hours",
    icon: "bed",
  },
  {
    id: "sneakers",
    title: "Sneakers & Bags",
    description:
      "Gentle, hand-finished cleaning for trainers, loafers and designer bags. Restored, not rushed.",
    priceLabel: "From ₦1,500 / item",
    rate: 1500,
    unit: "item",
    turnaround: "48 hours",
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

/** Quick-pick buttons next to the item count field — the customer can type any number. */
export const loadSizes = [
  { value: "small", label: "Small", range: "1–5 items", units: 3 },
  { value: "medium", label: "Medium", range: "6–10 items", units: 8 },
  { value: "large", label: "Large", range: "11–20 items", units: 15 },
  { value: "extra", label: "Bulk", range: "20+ items", units: 22 },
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

/** Delivery starts at this amount and depends on the customer's location. */
export const DELIVERY_FEE = 1000;

export const deliveryOptions = [
  {
    value: "standard",
    label: "Standard — wash & fold in 24 hrs, dry cleaning in 48 hrs",
    short: "Standard · 24–48 hrs",
    surchargeRate: 0,
  },
  {
    value: "express",
    label: "Express — fast-tracked (+50% of the cleaning cost)",
    short: "Express · fast-tracked, ready time confirmed",
    surchargeRate: 0.5,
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
  itemCount?: number | string;
  deliveryOption?: string;
}) {
  const service = services.find((s) => s.id === input.service);
  const delivery = deliveryOptions.find((d) => d.value === input.deliveryOption);
  const items = Number(input.itemCount);

  if (!service || service.unit === "quote") return null;
  if (!Number.isFinite(items) || items < 1) return null;

  const itemCount = Math.min(Math.trunc(items), 100);
  const cleaning = service.rate * itemCount;
  const expressFee = Math.round(cleaning * (delivery?.surchargeRate ?? 0));
  const deliveryFee = DELIVERY_FEE;
  const total = cleaning + expressFee + deliveryFee;

  return { cleaning, expressFee, deliveryFee, total, service, itemCount, delivery };
}

/* ------------------------------------------------------------------ *
 * Price list — taken from the Kasfad Laundry Services price sheet
 * ------------------------------------------------------------------ */

export type PriceItem = {
  name: string;
  /** numeric price; null = priced on request ("Exclusive" in the sheet) */
  price: number | null;
  /** exact price text from the sheet when it isn't a single figure, e.g. "500 (600)" */
  priceText?: string;
};

export type PriceCategory = {
  id: string;
  title: string;
  items: PriceItem[];
};

export const priceList: PriceCategory[] = [
  {
    id: "shirts-tops",
    title: "Shirts & Tops",
    items: [
      { name: "T-Shirt", price: 500 },
      { name: "Polo Shirt", price: 500 },
      { name: "Dress Shirt", price: 500 },
      { name: "Blouse", price: 500 },
    ],
  },
  {
    id: "trousers-bottoms",
    title: "Trousers & Bottoms",
    items: [
      { name: "Jeans", price: 500, priceText: "500 (600)" },
      { name: "Trousers", price: 500 },
      { name: "Shorts", price: 500 },
      { name: "Skirt", price: 500 },
    ],
  },
  {
    id: "traditional",
    title: "Traditional Wear",
    items: [
      { name: "Senator Wear (2 pcs)", price: 1000 },
      { name: "Agbada", price: 2000 },
      { name: "Ankara Dress", price: 1000 },
      { name: "Wrapper", price: 500 },
    ],
  },
  {
    id: "womens-wear",
    title: "Women’s Wear",
    items: [
      { name: "Gown (Short)", price: 500 },
      { name: "Gown (Long)", price: 1000 },
      { name: "Jumpsuit", price: 1000 },
    ],
  },
  {
    id: "childrens-wear",
    title: "Children’s Wear",
    items: [
      { name: "Shirt", price: 500 },
      { name: "Trouser", price: 500 },
      { name: "School Uniform (2 pcs)", price: 800 },
    ],
  },
  {
    id: "bedding",
    title: "Bedding",
    items: [
      { name: "Bedsheet (Single)", price: 1500 },
      { name: "Bedsheet (Double / Queen)", price: 1800 },
      { name: "Duvet", price: 2500 },
      { name: "Pillow Case", price: null, priceText: "Exclusive" },
      { name: "Blanket", price: 1000 },
    ],
  },
  {
    id: "household",
    title: "Household Items",
    items: [
      { name: "Curtain (per panel)", price: 1000 },
      { name: "Towel", price: 1000, priceText: "1,000 (1,500)" },
      { name: "Table Cloth", price: 1000 },
    ],
  },
  {
    id: "special",
    title: "Special Items",
    items: [
      { name: "Suit (2 pcs)", price: 2000 },
      { name: "Suit (3 pcs)", price: 2500 },
      { name: "Tie", price: 300 },
      { name: "Face Cap", price: 200 },
      { name: "Sneakers (Cleaning)", price: 2500 },
      { name: "Leather Shoes", price: 2000 },
      { name: "Handbag", price: 1500 },
    ],
  },
];

export const extraServices = [
  { name: "Wash Only", price: "From ₦250" },
  { name: "Wash & Iron", price: "From ₦500" },
  { name: "Iron Only", price: "From ₦300" },
  { name: "Express (fast-track)", price: "+50% · ready time confirmed at pickup" },
  { name: "Delivery", price: "From ₦1,000 (by location)" },
] as const;

export const priceNotes = [
  "Turnaround: standard wash & fold — 24 hours; dry cleaning — 48 hours. Express is fast-tracked for +50%; because some fabrics (heavy denim, duvets, thick towels, leather, sneakers) cannot be washed and dried the same day, we confirm your exact ready time once we have seen the load.",
  "Delicates & specialty fabrics: silk, wool, leather and beaded items are priced upon inspection.",
  "Lost / damaged items: claims must be filed within 48 hours of pickup. Liability is limited to 10× the cleaning charge.",
  "Payment: cash, credit/debit cards and mobile payments accepted. No cheques.",
  "Prices are subject to change without notice — please confirm current rates at the time of drop-off.",
] as const;

/** Bracketed figures in the sheet refer to heavier / larger variants. */
export const priceLegend =
  "Figures in brackets apply to the heavier or larger version of the same item (heavy denim ₦600, thick bath towels ₦1,500). Items marked “Exclusive” are priced on request.";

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

/**
 * The Kasfad standard — the five checks every load goes through. It is the
 * promise behind "handled with care" and it is what the why-us CTA leads to.
 */
export const standard = [
  {
    step: "01",
    title: "Checked in against your booking",
    body: "Every item is counted and inspected at pickup, then logged to your booking reference so the count you are quoted is the count you get back.",
  },
  {
    step: "02",
    title: "Sorted by fabric and colour",
    body: "Whites, colours, delicates, native wear, bedding and sneakers travel as separate loads — never one mixed wash.",
  },
  {
    step: "03",
    title: "Treated for what the item is",
    body: "Stain map, water temperature and detergent chosen per fabric: gentle on silk, lace and baby wear, firmer on denim and workwear.",
  },
  {
    step: "04",
    title: "Pressed, then checked again",
    body: "Collars, cuffs, buttons and pleats are inspected as items are packed, so anything that is not right is caught before it leaves the laundry.",
  },
  {
    step: "05",
    title: "Delivered in your chosen window",
    body: "Standard wash & fold in 24 hours, dry cleaning in 48. Express is fast-tracked and we confirm your exact ready time at pickup — some fabrics cannot be washed and dried the same day — then it is handed over at your door or your desk.",
  },
] as const;

export const stats = [
  { value: "4,800+", label: "Loads cleaned" },
  { value: "24 hr", label: "Standard turnaround" },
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
    a: "Every garment is priced per item — shirts, trousers and blouses from ₦500; senator wear and long gowns from ₦1,000; suits from ₦2,000; duvets from ₦2,500. Wash only starts at ₦250, wash & iron at ₦500 and iron only at ₦300, delivery from ₦1,000 depending on your location. Express is fast-tracked for +50% of the cleaning cost and its ready time is confirmed at pickup. See the full price list above — the final total is confirmed after we count your items at pickup.",
  },
  {
    q: "Which areas do you cover?",
    a: "We currently pick up across Lagos — Lekki, Ikate, Victoria Island, Ikoyi, Ajah, Chevron Drive, Yaba, Surulere, Ikeja GRA, Gbagada, Magodo, Maryland and nearby areas. Outside these? Send us a message and we'll see what we can do.",
  },
  {
    q: "How fast will my laundry be ready?",
    a: "Standard wash & fold is ready in 24 hours and dry cleaning in 48. Express puts your load at the front of the queue for +50% of the cleaning cost — and we tell you the exact ready time before we start, because some items (heavy denim, duvets, thick towels, leather, sneakers) cannot be washed and dried the same day. Choose express when you book and we confirm your ready time on WhatsApp.",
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
    a: "Yes — free of charge up to 2 hours before your pickup window. Just message us on WhatsApp with your booking reference.",
  },
];

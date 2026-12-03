/**
 * Catalogue data: destinations, tours, packages, visa options and airports.
 * All prices are indicative demo fares in Nigerian Naira (NGN).
 */

export type Destination = {
  id: string;
  city: string;
  country: string;
  code: string;
  image: string;
  tag: string;
  blurb: string;
  flightFrom: number;
  visaNote: string;
};

export const destinations: Destination[] = [
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    code: "DXB",
    image: "/images/dest-dubai.jpg",
    tag: "Most booked",
    blurb: "Sky-high luxury, desert safaris and endless family fun.",
    flightFrom: 850_000,
    visaNote: "UAE visa assistance available",
  },
  {
    id: "makkah",
    city: "Makkah & Madinah",
    country: "Saudi Arabia",
    code: "JED",
    image: "/images/dest-makkah.jpg",
    tag: "Umrah & Hajj",
    blurb: "Spiritual journeys made simple — visas, flights and hotels near the Haram.",
    flightFrom: 920_000,
    visaNote: "Umrah visa processed in-house",
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    code: "LHR",
    image: "/images/dest-london.jpg",
    tag: "City classic",
    blurb: "Royal landmarks, the Thames and timeless city energy.",
    flightFrom: 1_150_000,
    visaNote: "UK visitor visa guidance",
  },
  {
    id: "istanbul",
    city: "Istanbul",
    country: "Türkiye",
    code: "IST",
    image: "/images/dest-istanbul.jpg",
    tag: "Culture & history",
    blurb: "Where two continents meet — bazaars, mosques and Bosphorus cruises.",
    flightFrom: 980_000,
    visaNote: "Türkiye e-visa support",
  },
  {
    id: "zanzibar",
    city: "Zanzibar",
    country: "Tanzania",
    code: "ZNZ",
    image: "/images/dest-zanzibar.jpg",
    tag: "Beach escape",
    blurb: "White sands, spice tours and turquoise Indian Ocean water.",
    flightFrom: 720_000,
    visaNote: "Entry visa guidance included",
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    code: "CDG",
    image: "/images/dest-paris.jpg",
    tag: "Romance",
    blurb: "The Eiffel Tower, café culture and art on every corner.",
    flightFrom: 1_100_000,
    visaNote: "Schengen visa assistance",
  },
];

export type Tour = {
  id: string;
  destinationId: string;
  title: string;
  days: number;
  price: number;
  image: string;
  highlights: string[];
};

export const tours: Tour[] = [
  {
    id: "tour-dubai",
    destinationId: "dubai",
    title: "Dubai Highlights",
    days: 5,
    price: 980_000,
    image: "/images/dest-dubai.jpg",
    highlights: ["Burj Khalifa & Dubai Mall", "Desert safari & dune dinner", "Marina dhow cruise"],
  },
  {
    id: "tour-umrah",
    destinationId: "makkah",
    title: "Umrah Essentials · Makkah & Madinah",
    days: 10,
    price: 2_650_000,
    image: "/images/dest-makkah.jpg",
    highlights: ["Hotels near the Haram", "Guided ziyarah tours", "Visa & airport transfers"],
  },
  {
    id: "tour-london",
    destinationId: "london",
    title: "London City Break",
    days: 5,
    price: 1_250_000,
    image: "/images/dest-london.jpg",
    highlights: ["London Eye & Thames cruise", "Buckingham & Westminster", "Day trip to Windsor"],
  },
  {
    id: "tour-istanbul",
    destinationId: "istanbul",
    title: "Istanbul Heritage Trail",
    days: 6,
    price: 1_050_000,
    image: "/images/dest-istanbul.jpg",
    highlights: ["Hagia Sophia & Blue Mosque", "Bosphorus dinner cruise", "Grand Bazaar shopping"],
  },
  {
    id: "tour-zanzibar",
    destinationId: "zanzibar",
    title: "Zanzibar Beach Retreat",
    days: 5,
    price: 890_000,
    image: "/images/dest-zanzibar.jpg",
    highlights: ["Stone Town heritage walk", "Spice farm tour", "Sunset dhow cruise"],
  },
  {
    id: "tour-paris",
    destinationId: "paris",
    title: "Paris Romance Escape",
    days: 5,
    price: 1_300_000,
    image: "/images/dest-paris.jpg",
    highlights: ["Eiffel Tower summit access", "Guided Louvre tour", "Seine river cruise"],
  },
];

export type TravelPackage = {
  id: string;
  title: string;
  duration: string;
  price: number;
  image: string;
  badge?: string;
  route: string;
  inclusions: string[];
};

export const packages: TravelPackage[] = [
  {
    id: "pkg-umrah",
    title: "Umrah Premium Package",
    duration: "10 days · Makkah & Madinah",
    price: 2_850_000,
    image: "/images/dest-makkah.jpg",
    badge: "Best seller",
    route: "Lagos → Jeddah",
    inclusions: [
      "Return flights Lagos – Jeddah",
      "Umrah visa processing",
      "5★ hotels steps from the Haram",
      "Daily breakfast + guided ziyarah",
      "Private airport transfers",
    ],
  },
  {
    id: "pkg-dubai",
    title: "Dubai Family Escape",
    duration: "6 days · Dubai & Abu Dhabi",
    price: 1_650_000,
    image: "/images/dest-dubai.jpg",
    route: "Lagos → Dubai",
    inclusions: [
      "Return flights + UAE visa",
      "4★ family hotel with breakfast",
      "Desert safari + Burj Khalifa tickets",
      "Airport transfers & city tour",
      "Flexible instalment payment",
    ],
  },
  {
    id: "pkg-europe",
    title: "London & Paris Explorer",
    duration: "8 days · Two cities",
    price: 2_450_000,
    image: "/images/dest-london.jpg",
    badge: "New",
    route: "Lagos → London → Paris",
    inclusions: [
      "Return flights + visa guidance",
      "4★ hotels in both cities",
      "Eurostar London → Paris",
      "Guided city tours",
      "Daily breakfast",
    ],
  },
];

/* ---------------- Visa services ---------------- */

export const visaCountries = [
  "United Arab Emirates",
  "Saudi Arabia (Umrah)",
  "United Kingdom",
  "France (Schengen)",
  "Türkiye",
  "Canada",
  "United States",
  "Germany (Schengen)",
  "Qatar",
  "Tanzania",
] as const;

export const visaTypes = ["Tourist", "Business", "Student", "Transit", "Umrah"] as const;

/** Our service fee per applicant — embassy fees are quoted separately. */
export const visaServiceFees: Record<(typeof visaTypes)[number], number> = {
  Tourist: 85_000,
  Business: 120_000,
  Student: 95_000,
  Transit: 60_000,
  Umrah: 75_000,
};

export const roomTypes = ["Standard", "Deluxe", "Suite", "Family"] as const;

export const roomMultipliers: Record<(typeof roomTypes)[number], number> = {
  Standard: 1,
  Deluxe: 1.25,
  Suite: 1.6,
  Family: 1.4,
};

/* ---------------- Airports & airlines ---------------- */

export type Airport = {
  code: string;
  city: string;
  country: string;
  name: string;
  /** Indicative round-trip economy fare from Lagos, NGN. */
  base: number;
  /** Approximate flight hours from Lagos. */
  hours: number;
};

export const airports: Airport[] = [
  { code: "LOS", city: "Lagos", country: "Nigeria", name: "Murtala Muhammed Intl", base: 85_000, hours: 1.2 },
  { code: "ABV", city: "Abuja", country: "Nigeria", name: "Nnamdi Azikiwe Intl", base: 95_000, hours: 1.1 },
  { code: "PHC", city: "Port Harcourt", country: "Nigeria", name: "Port Harcourt Intl", base: 110_000, hours: 1.1 },
  { code: "KAN", city: "Kano", country: "Nigeria", name: "Mallam Aminu Kano Intl", base: 105_000, hours: 1.4 },
  { code: "ACC", city: "Accra", country: "Ghana", name: "Kotoka Intl", base: 420_000, hours: 1.2 },
  { code: "NBO", city: "Nairobi", country: "Kenya", name: "Jomo Kenyatta Intl", base: 650_000, hours: 5 },
  { code: "JNB", city: "Johannesburg", country: "South Africa", name: "O. R. Tambo Intl", base: 780_000, hours: 6 },
  { code: "ZNZ", city: "Zanzibar", country: "Tanzania", name: "Abeid Amani Karume Intl", base: 720_000, hours: 5.5 },
  { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai Intl", base: 850_000, hours: 7 },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad Intl", base: 890_000, hours: 6 },
  { code: "JED", city: "Jeddah", country: "Saudi Arabia", name: "King Abdulaziz Intl", base: 920_000, hours: 6 },
  { code: "MED", city: "Madinah", country: "Saudi Arabia", name: "Prince Mohammad Bin Abdulaziz", base: 950_000, hours: 6 },
  { code: "IST", city: "Istanbul", country: "Türkiye", name: "Istanbul Airport", base: 980_000, hours: 6 },
  { code: "CDG", city: "Paris", country: "France", name: "Charles de Gaulle", base: 1_100_000, hours: 6.5 },
  { code: "LHR", city: "London", country: "United Kingdom", name: "Heathrow", base: 1_150_000, hours: 6.5 },
  { code: "JFK", city: "New York", country: "United States", name: "John F. Kennedy Intl", base: 1_550_000, hours: 11 },
  { code: "YYZ", city: "Toronto", country: "Canada", name: "Toronto Pearson Intl", base: 1_650_000, hours: 12 },
];

export const airportByCode = Object.fromEntries(airports.map((a) => [a.code, a]));

export const domesticCodes = ["LOS", "ABV", "PHC", "KAN"];

export const cabinClasses = ["Economy", "Premium Economy", "Business", "First"] as const;

export const cabinMultipliers: Record<(typeof cabinClasses)[number], number> = {
  Economy: 1,
  "Premium Economy": 1.6,
  Business: 2.8,
  First: 4.5,
};

export type Airline = { name: string; code: string };

export const domesticAirlines: Airline[] = [
  { name: "Air Peace", code: "P4" },
  { name: "Ibom Air", code: "QI" },
  { name: "United Nigeria", code: "NU" },
  { name: "Arik Air", code: "W3" },
];

export const internationalAirlines: Airline[] = [
  { name: "Emirates", code: "EK" },
  { name: "Qatar Airways", code: "QR" },
  { name: "Turkish Airlines", code: "TK" },
  { name: "Ethiopian Airlines", code: "ET" },
  { name: "British Airways", code: "BA" },
  { name: "Saudia", code: "SV" },
  { name: "Kenya Airways", code: "KQ" },
  { name: "Royal Air Maroc", code: "AT" },
  { name: "EgyptAir", code: "MS" },
  { name: "Air France", code: "AF" },
];

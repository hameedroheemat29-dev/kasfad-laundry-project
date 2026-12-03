/**
 * Deterministic mock flight search.
 *
 * This is a frontend-only demo: given the same route + date it always returns
 * the same four "flights", with indicative fares derived from the airport
 * catalogue. No network calls are made.
 */

import {
  airportByCode,
  cabinMultipliers,
  domesticAirlines,
  domesticCodes,
  internationalAirlines,
  type Airline,
} from "./data";

export type FlightSearchInput = {
  tripType: "round" | "oneway";
  from: string;
  to: string;
  departDate: string;
  returnDate?: string;
  passengers: number;
  cabin: keyof typeof cabinMultipliers;
};

export type FlightOption = {
  id: string;
  airline: Airline;
  flightNo: string;
  depart: string;
  arrive: string;
  plusDays: number;
  durationMins: number;
  stops: number;
  stopCode?: string;
  /** Price per passenger for the whole trip (round trip or one way). */
  price: number;
};

function hashString(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DEPART_SLOTS = ["06:15", "08:40", "10:05", "12:30", "14:55", "17:20", "19:45", "22:10"];
const STOP_HUBS = ["ADD", "DOH", "IST", "CMN", "NBO", "CAI"];

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function toTime(mins: number) {
  const wrapped = ((mins % 1440) + 1440) % 1440;
  const h = `${Math.floor(wrapped / 60)}`.padStart(2, "0");
  const m = `${wrapped % 60}`.padStart(2, "0");
  return `${h}:${m}`;
}

export function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function generateFlights(search: FlightSearchInput): FlightOption[] {
  const from = airportByCode[search.from];
  const to = airportByCode[search.to];
  if (!from || !to || from.code === to.code) return [];

  const rng = mulberry32(hashString(`${search.from}-${search.to}-${search.departDate}`));
  const isDomestic = domesticCodes.includes(from.code) && domesticCodes.includes(to.code);
  const pool = [...(isDomestic ? domesticAirlines : internationalAirlines)];

  // Shuffle the airline pool deterministically, then take four.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const airlines = pool.slice(0, 4);

  const slots = [...DEPART_SLOTS];
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }

  const routeBase =
    from.code === "LOS" ? to.base : Math.round((from.base + to.base) / 2);
  const tripFactor = search.tripType === "oneway" ? 0.62 : 1;
  const cabinFactor = cabinMultipliers[search.cabin] ?? 1;
  const flightHours = from.code === "LOS" ? to.hours : Math.max(from.hours, to.hours);

  const options = airlines.map((airline, index) => {
    const stops = isDomestic ? (rng() < 0.2 ? 1 : 0) : rng() < 0.45 ? 1 : 0;
    const stopCode = stops
      ? STOP_HUBS.filter((c) => c !== from.code && c !== to.code)[Math.floor(rng() * 4)]
      : undefined;
    const durationMins = Math.round(
      flightHours * 60 + (rng() * 70 - 30) + (stops ? 120 + rng() * 90 : 0),
    );
    const depart = slots[index];
    const arriveMins = toMinutes(depart) + durationMins;
    const price =
      Math.round((routeBase * tripFactor * cabinFactor * (0.9 + rng() * 0.24)) / 1000) * 1000;

    return {
      id: `${airline.code}-${depart.replace(":", "")}`,
      airline,
      flightNo: `${airline.code}${100 + Math.floor(rng() * 800)}`,
      depart,
      arrive: toTime(arriveMins),
      plusDays: Math.floor(arriveMins / 1440),
      durationMins,
      stops,
      stopCode,
      price,
    } satisfies FlightOption;
  });

  return options.sort((a, b) => a.price - b.price);
}

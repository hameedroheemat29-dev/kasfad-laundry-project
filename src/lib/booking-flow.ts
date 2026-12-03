/**
 * Shared booking-flow types plus a tiny event bus so any section
 * (destinations, packages, services…) can pre-fill the hero booking widget.
 */

import type { FlightSearchInput } from "./flights";
import type { BookingType } from "./store";

export type BookingDraft = {
  type: BookingType;
  title: string;
  subtitle: string;
  travelDate: string;
  travellers: number;
  /** Total in NGN. For flights this is filled in after a flight is picked. */
  amount: number;
  details: { label: string; value: string }[];
  /** Present only for flight searches — triggers the results step. */
  flightSearch?: FlightSearchInput;
};

export type BookingTab = "flights" | "tours" | "visa" | "packages";

export type BookingRequest = {
  tab: BookingTab;
  to?: string;
  tourId?: string;
  packageId?: string;
  country?: string;
};

export const BOOKING_EVENT = "wtm:booking-request";

/** Opens the booking widget on the right tab with the right prefill. */
export function requestBooking(detail: BookingRequest) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<BookingRequest>(BOOKING_EVENT, { detail }));
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

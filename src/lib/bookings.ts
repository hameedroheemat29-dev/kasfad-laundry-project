import type { BookingInput } from "./booking-schema";
import { DELIVERY_FEE, deliveryOptions, formatNaira, services, whatsappLink } from "./site";

/**
 * Everything here runs in the browser only — the site is fully static,
 * so submitted bookings are stored on the device and handed to the
 * business through a pre-filled WhatsApp message.
 */
export const BOOKINGS_STORAGE_KEY = "kasfad.bookings.v1";

export type StoredBooking = Omit<BookingInput, "itemCount"> & {
  /** kept as a number once the form is submitted */
  itemCount: number;
  reference: string;
  estimatedTotal: number | null;
  createdAt: string;
};

export function saveBooking(booking: StoredBooking): boolean {
  if (typeof window === "undefined") return false;
  try {
    const existing = readBookings();
    window.localStorage.setItem(
      BOOKINGS_STORAGE_KEY,
      JSON.stringify([...existing, booking].slice(-25)),
    );
    return true;
  } catch {
    // Private mode, disabled storage or full quota — the request still goes
    // out over WhatsApp, so failing silently here is safe.
    return false;
  }
}

export function readBookings(): StoredBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredBooking[]) : [];
  } catch {
    return [];
  }
}

export function formatPickupDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function buildBookingMessage(booking: StoredBooking) {
  const service = services.find((item) => item.id === booking.service);
  const delivery = deliveryOptions.find((item) => item.value === booking.deliveryOption);

  return [
    "Hello Kasfad, I'd like to book a laundry pickup.",
    `Reference: ${booking.reference}`,
    `Name: ${booking.fullName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Service: ${service?.title ?? booking.service}`,
    `Items: ${booking.itemCount} (${service?.unit === "item" ? "priced per item" : "quoted"})`,
    `Pickup: ${formatPickupDate(booking.pickupDate)} · ${booking.timeSlot}`,
    `Address: ${booking.address} (${booking.area})`,
    `Delivery: ${delivery?.short ?? booking.deliveryOption}`,
    booking.notes ? `Notes: ${booking.notes}` : null,
    booking.estimatedTotal
      ? `Estimate: ${formatNaira(booking.estimatedTotal)} (includes delivery from ${formatNaira(
          DELIVERY_FEE,
        )} — confirmed by location)`
      : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(booking: StoredBooking) {
  return whatsappLink(buildBookingMessage(booking));
}

import type { BookingInput } from "./booking-schema";
import { deliveryOptions, formatNaira, services, whatsappLink } from "./site";

/**
 * Everything here runs in the browser only — the site is fully static,
 * so submitted bookings are stored on the device and handed to the
 * business through a pre-filled WhatsApp message.
 */
export const BOOKINGS_STORAGE_KEY = "kasfad.bookings.v1";

/** One line of the customer's itemised request, as stored and messaged. */
export type StoredLine = {
  name: string;
  care: string;
  qty: number;
  unitPrice: number;
  subtotal: number;
};

export type StoredBooking = BookingInput & {
  reference: string;
  items: StoredLine[];
  itemCount: number;
  itemsTotal: number;
  expressFee: number;
  deliveryFee: number;
  estimatedTotal: number;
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
  const delivery = deliveryOptions.find((item) => item.value === booking.deliveryOption);
  const chosen = booking.services.map(
    (id) => services.find((service) => service.id === id)?.title ?? id,
  );

  return [
    "Hello Kasfad, I'd like to book a laundry pickup.",
    `Reference: ${booking.reference}`,
    `Name: ${booking.fullName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Services: ${chosen.join(", ")}`,
    `Items (${booking.itemCount}):`,
    ...booking.items.map(
      (line) =>
        `• ${line.qty} × ${line.name} — ${line.care} — ${formatNaira(line.subtotal)}`,
    ),
    `Pickup: ${formatPickupDate(booking.pickupDate)} · ${booking.timeSlot}`,
    `Address: ${booking.address} (${booking.area})`,
    `Speed: ${delivery?.short ?? booking.deliveryOption}`,
    booking.expressFee > 0 ? "Ready time: please confirm once you have checked the items" : null,
    booking.notes ? `Notes: ${booking.notes}` : null,
    `Cleaning: ${formatNaira(booking.itemsTotal)}${booking.expressFee > 0 ? ` + express ${formatNaira(booking.expressFee)}` : ""}`,
    `Delivery fee: from ${formatNaira(booking.deliveryFee)} (confirmed by location)`,
    `Estimated total: ${formatNaira(booking.estimatedTotal)}`,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n");
}

export function buildWhatsAppUrl(booking: StoredBooking) {
  return whatsappLink(buildBookingMessage(booking));
}

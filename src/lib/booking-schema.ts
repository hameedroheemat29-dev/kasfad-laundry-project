import { z } from "zod";
import { deliveryOptions } from "./site";

export const serviceIds = [
  "wash-fold",
  "dry-cleaning",
  "ironing",
  "bedding",
  "sneakers",
  "corporate",
] as const;

export const todayISO = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "That name is a little too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s()-]{7,18}$/, "Enter a valid phone number, e.g. 0803 123 4567"),
  email: z.string().trim().email("Enter a valid email address"),
  address: z
    .string()
    .trim()
    .min(8, "Please give us a pickup address we can find")
    .max(240, "Please keep the address under 240 characters"),
  area: z
    .string()
    .trim()
    .min(2, "Tell us your area in Lagos")
    .max(80, "Please keep the area under 80 characters"),
  service: z.enum(serviceIds, { message: "Choose a service" }),
  itemCount: z
    .string()
    .trim()
    .min(1, "Tell us how many items you have")
    .regex(/^\d{1,3}$/, "Use a whole number, e.g. 8")
    .refine((value) => Number(value) >= 1, { message: "Tell us how many items you have" })
    .refine((value) => Number(value) <= 100, {
      message: "For more than 100 items, choose Corporate & bulk",
    }),
  pickupDate: z
    .string()
    .min(1, "Choose a pickup date")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid pickup date")
    .refine((value) => value >= todayISO(), {
      message: "Pickup date can't be in the past",
    }),
  timeSlot: z
    .string()
    .trim()
    .min(3, "Tell us a pickup window, e.g. 10:00 AM – 12:00 PM")
    .max(60, "Please keep the window under 60 characters"),
  deliveryOption: z.enum(
    deliveryOptions.map((d) => d.value) as [string, ...string[]],
    { message: "Choose a delivery speed" },
  ),
  notes: z.string().trim().max(600, "Please keep notes under 600 characters").optional(),
  consent: z
    .boolean()
    .refine((value) => value === true, {
      message: "Please agree to be contacted about this booking",
    }),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function makeReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `KSF-${code}`;
}

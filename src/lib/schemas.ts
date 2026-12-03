/** Zod schemas for every form in the app. */

import { z } from "zod";
import { cabinClasses, roomTypes, visaTypes } from "./data";
import { todayISO } from "./format";

const email = z
  .string()
  .min(1, { message: "Enter your email address" })
  .email({ message: "Enter a valid email address" });

const phone = z
  .string()
  .trim()
  .min(7, { message: "Enter a valid phone number" })
  .regex(/^\+?[0-9\s()-]{7,18}$/, { message: "Enter a valid phone number" });

const fullName = z
  .string()
  .trim()
  .min(3, { message: "Enter your full name" })
  .max(80, { message: "Name is too long" });

const futureDate = z
  .string()
  .min(1, { message: "Pick a date" })
  .refine((v) => v >= todayISO(), { message: "Date can't be in the past" });

const count = (min: number, max: number) =>
  z.string().refine(
    (v) => {
      const n = Number(v);
      return Number.isInteger(n) && n >= min && n <= max;
    },
    { message: `Choose between ${min} and ${max}` },
  );

/* ---------------- Booking searches ---------------- */

export const flightSearchSchema = z
  .object({
    tripType: z.enum(["round", "oneway"]),
    from: z.string().min(3, { message: "Choose a departure city" }),
    to: z.string().min(3, { message: "Choose a destination" }),
    departDate: futureDate,
    returnDate: z.string().optional(),
    passengers: count(1, 9),
    cabin: z.enum(cabinClasses),
  })
  .superRefine((v, ctx) => {
    if (v.from === v.to) {
      ctx.addIssue({ code: "custom", path: ["to"], message: "Pick a different destination" });
    }
    if (v.tripType === "round") {
      if (!v.returnDate) {
        ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Pick a return date" });
      } else if (v.returnDate < v.departDate) {
        ctx.addIssue({
          code: "custom",
          path: ["returnDate"],
          message: "Return must be after departure",
        });
      }
    }
  });

export const tourSearchSchema = z.object({
  tourId: z.string().min(1, { message: "Choose a tour" }),
  date: futureDate,
  travellers: count(1, 12),
});

export const visaRequestSchema = z.object({
  country: z.string().min(1, { message: "Choose a country" }),
  visaType: z.enum(visaTypes),
  nationality: z.string().min(2, { message: "Enter your nationality" }),
  travelDate: futureDate,
  applicants: count(1, 9),
});

export const packageSearchSchema = z.object({
  packageId: z.string().min(1, { message: "Choose a package" }),
  startDate: futureDate,
  travellers: count(1, 8),
  roomType: z.enum(roomTypes),
});

/* ---------------- Checkout (lead traveller) ---------------- */

export const travellerSchema = z.object({
  fullName,
  email,
  phone,
  notes: z.string().max(500, { message: "Keep notes under 500 characters" }).optional(),
  consent: z.boolean().refine((v) => v, { message: "Please accept the booking terms" }),
});

/* ---------------- Account ---------------- */

export const loginSchema = z.object({
  email,
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const registerSchema = z
  .object({
    fullName,
    email,
    phone,
    password: z.string().min(6, { message: "Use at least 6 characters" }),
    confirmPassword: z.string().min(1, { message: "Confirm your password" }),
  })
  .superRefine((v, ctx) => {
    if (v.password !== v.confirmPassword) {
      ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords don't match" });
    }
  });

export const profileSchema = z.object({ fullName, phone });

/* ---------------- Support ---------------- */

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, { message: "Enter your name" }),
  email,
  topic: z.string().min(1, { message: "Choose a topic" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Tell us a little more (10+ characters)" })
    .max(1000, { message: "Keep it under 1,000 characters" }),
});

export const newsletterSchema = z.object({ email });

/* ---------------- Inferred types ---------------- */

export type FlightSearchValues = z.infer<typeof flightSearchSchema>;
export type TourSearchValues = z.infer<typeof tourSearchSchema>;
export type VisaRequestValues = z.infer<typeof visaRequestSchema>;
export type PackageSearchValues = z.infer<typeof packageSearchSchema>;
export type TravellerValues = z.infer<typeof travellerSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
export type ContactValues = z.infer<typeof contactSchema>;

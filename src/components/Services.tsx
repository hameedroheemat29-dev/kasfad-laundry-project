"use client";

import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Compass,
  Luggage,
  Plane,
  Stamp,
  Users,
} from "lucide-react";
import { requestBooking, type BookingTab } from "@/lib/booking-flow";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Service = {
  icon: typeof Plane;
  title: string;
  body: string;
  action: { label: string; tab: BookingTab } | { label: string; href: string };
};

const services: Service[] = [
  {
    icon: Plane,
    title: "Flight ticket booking",
    body: "Domestic and international flights at competitive fares — round trips, one-ways, multi-city and group bookings with all major airlines.",
    action: { label: "Search flights", tab: "flights" },
  },
  {
    icon: Compass,
    title: "Tour booking",
    body: "Curated guided tours to Dubai, Makkah, London, Istanbul, Zanzibar and Paris — hotels, transfers and experiences bundled for you.",
    action: { label: "Browse tours", tab: "tours" },
  },
  {
    icon: Stamp,
    title: "Visa services",
    body: "Tourist, business, student, transit and Umrah visas. We review your documents, fill the forms and book embassy appointments.",
    action: { label: "Request assistance", tab: "visa" },
  },
  {
    icon: Luggage,
    title: "Travel packages",
    body: "All-in-one packages — flights, hotels, transfers and tours — with flexible instalment payments. Umrah, family escapes and honeymoons.",
    action: { label: "Reserve a package", tab: "packages" },
  },
  {
    icon: BedDouble,
    title: "Hotel reservations",
    body: "Hand-picked hotels close to the action — from Haram-view rooms in Makkah to beach resorts in Zanzibar, at negotiated rates.",
    action: { label: "Ask our team", href: "/#contact" },
  },
  {
    icon: Users,
    title: "Group & corporate travel",
    body: "Family reunions, religious groups, school trips, retreats and conference travel with discounted group fares and dedicated support.",
    action: { label: "Get a group quote", href: "/#contact" },
  },
];

export function Services() {
  return (
    <section id="services" className="bg-cream-50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="What we do"
          title="Every part of your journey, handled."
          description="One agency, one booking reference, zero stress — from the first search to your safe return home."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const action = service.action;
            return (
              <Reveal key={service.title} delay={(index % 3) * 90}>
                <article className="group flex h-full flex-col rounded-3xl border border-ink-900/8 bg-white p-7 shadow-[0_18px_45px_-30px_rgba(7,21,39,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(7,21,39,0.5)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-ink-900 group-hover:text-gold-400">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-[1.15rem] font-extrabold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.88rem] leading-relaxed text-ink-700/75">
                    {service.body}
                  </p>
                  {"tab" in action ? (
                    <button
                      type="button"
                      onClick={() => requestBooking({ tab: action.tab })}
                      className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-brand-700 transition hover:gap-2.5 hover:text-brand-600"
                    >
                      {action.label}
                      <ArrowRight className="size-4" aria-hidden />
                    </button>
                  ) : (
                    <Link
                      href={action.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-bold text-brand-700 transition hover:gap-2.5 hover:text-brand-600"
                    >
                      {action.label}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

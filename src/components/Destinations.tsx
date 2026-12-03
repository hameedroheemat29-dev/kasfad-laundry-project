"use client";

import Image from "next/image";
import { ArrowRight, Compass, Stamp } from "lucide-react";
import { destinations, tours } from "@/lib/data";
import { formatNaira } from "@/lib/format";
import { requestBooking } from "@/lib/booking-flow";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Destinations() {
  return (
    <section id="destinations" className="bg-white py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Popular destinations"
          title="Where will you go next?"
          description="Our most-booked destinations, with flights from Lagos and visa assistance included when you need it."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => {
            const tour = tours.find((t) => t.destinationId === destination.id);
            return (
              <Reveal key={destination.id} delay={(index % 3) * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/8 bg-white shadow-[0_18px_45px_-30px_rgba(7,21,39,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(7,21,39,0.5)]">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={`${destination.city}, ${destination.country}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-ink-950 shadow">
                      {destination.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.25rem] font-extrabold text-ink-950">
                        {destination.city}
                      </h3>
                      <p className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-700/50">
                        {destination.country}
                      </p>
                    </div>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-700/75">
                      {destination.blurb}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 text-[0.75rem] font-bold text-brand-700">
                      <Stamp className="size-3.5" aria-hidden />
                      {destination.visaNote}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink-900/8 pt-4">
                      <div>
                        <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink-700/50">
                          Flights from
                        </p>
                        <p className="font-display text-[1.05rem] font-extrabold text-brand-700">
                          {formatNaira(destination.flightFrom)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {tour ? (
                          <button
                            type="button"
                            onClick={() => requestBooking({ tab: "tours", tourId: tour.id })}
                            className="btn btn-outline btn-sm"
                          >
                            <Compass className="size-3.5" aria-hidden />
                            Tour
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => requestBooking({ tab: "flights", to: destination.code })}
                          className="btn btn-navy btn-sm"
                        >
                          Book flight
                          <ArrowRight className="size-3.5" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

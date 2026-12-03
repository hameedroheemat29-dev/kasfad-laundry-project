"use client";

import Image from "next/image";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { packages } from "@/lib/data";
import { formatNaira } from "@/lib/format";
import { requestBooking } from "@/lib/booking-flow";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden bg-ink-950 py-20 sm:py-24">
      <div
        aria-hidden
        className="absolute -left-32 top-10 size-96 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-10 size-96 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div className="shell relative">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="Travel packages"
          title="All-in-one packages, zero stress."
          description="Flights, hotels, visas, transfers and tours bundled into one price — reserve with a 40% deposit and pay the rest in instalments."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold-400/40">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent" />
                  {pkg.badge ? (
                    <span className="absolute right-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-ink-950 shadow">
                      {pkg.badge}
                    </span>
                  ) : null}
                  <p className="absolute bottom-3 left-4 flex items-center gap-1.5 text-[0.75rem] font-bold text-white/90">
                    <MapPin className="size-3.5 text-gold-400" aria-hidden />
                    {pkg.route}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold-300">
                    {pkg.duration}
                  </p>
                  <h3 className="mt-2 font-display text-[1.3rem] font-extrabold text-white">
                    {pkg.title}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.85rem] text-brand-100/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-400" strokeWidth={3} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/10 pt-5">
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-brand-100/50">
                        From
                      </p>
                      <p className="font-display text-[1.35rem] font-extrabold text-white">
                        {formatNaira(pkg.price)}
                      </p>
                      <p className="text-[0.68rem] font-semibold text-brand-100/50">per person</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => requestBooking({ tab: "packages", packageId: pkg.id })}
                    className="btn btn-gold mt-5 w-full"
                  >
                    Reserve this package
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-[0.8rem] font-medium text-brand-100/60">
          Custom package? Tell us your destination, dates and budget — we&apos;ll build it for you
          within 24 hours.
        </p>
      </div>
    </section>
  );
}

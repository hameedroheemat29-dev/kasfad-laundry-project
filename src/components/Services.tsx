import {
  ArrowUpRight,
  BedDouble,
  Building2,
  Footprints,
  Shirt,
  Sparkles,
  Timer,
  WashingMachine,
} from "lucide-react";
import { services } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = {
  wash: WashingMachine,
  sparkles: Sparkles,
  iron: Shirt,
  bed: BedDouble,
  footprints: Footprints,
  building: Building2,
} as const;

export function Services() {
  return (
    <section id="services" className="relative bg-cream-50 py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink-900/10 to-transparent"
      />
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeading
              eyebrow="What we clean"
              title={
                <>
                  Every fabric gets the{" "}
                  <span className="text-brand-600">care plan</span> it deserves.
                </>
              }
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="lg:pl-8">
              <p className="text-[0.98rem] leading-relaxed text-ink-700/80">
                From everyday family wash to agbada, silk and sneakers — our specialists sort by
                fabric and colour, then use the right process for each load. No shortcuts, no
                bleached whites.
              </p>
              <a
                href="#booking"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:gap-2.5 hover:text-brand-800"
              >
                Not sure which service you need? Ask us
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.id} delay={index * 60}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ink-900/8 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-[0_34px_60px_-42px_rgba(6,30,42,0.55)]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-brand-50 opacity-0 transition duration-500 group-hover:opacity-100"
                  />
                  <div className="relative">
                    <span className="inline-grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                      <Icon className="size-[1.35rem]" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink-950">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-700/80">
                      {service.description}
                    </p>
                  </div>

                  <div className="relative mt-6 flex items-center justify-between border-t border-dashed border-ink-900/10 pt-4">
                    <span className="text-[0.95rem] font-extrabold text-ink-900">
                      {service.priceLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-ink-700/70">
                      <Timer className="size-3" aria-hidden />
                      {service.turnaround}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.6rem] border border-brand-200/70 bg-brand-50/70 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-[0.92rem] font-semibold text-ink-800">
              <span className="font-extrabold text-brand-700">Stain emergency?</span> Blood, oil,
              red wine, ink — flag it in your booking notes and we&apos;ll treat it before the wash.
            </p>
            <a
              href="#booking"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-700 shadow-sm ring-1 ring-brand-200 transition hover:bg-brand-600 hover:text-white"
            >
              Book a pickup
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

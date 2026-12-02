import { ArrowRight, Info, Sparkles } from "lucide-react";
import { extraServices, formatNaira, priceList, priceNotes } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function PriceList() {
  return (
    <section id="price-list" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-24 size-[26rem] rounded-full bg-brand-100/40 blur-[110px]"
      />

      <div className="shell relative">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Price list"
              title={
                <>
                  Every item, every price —{" "}
                  <span className="text-brand-600">in the open.</span>
                </>
              }
              description="No weighing surprises and no imagined rates. This is the exact Kasfad price sheet, item by item."
            />
          </Reveal>
          <Reveal delay={80}>
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-800"
            >
              Book a pickup
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </Reveal>
        </div>

        {/* Itemised categories */}
        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {priceList.map((category, index) => (
            <Reveal key={category.id} delay={index * 50}>
              <div className="h-full rounded-2xl border border-ink-900/8 bg-white p-5 shadow-[0_1px_0_rgba(6,30,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_26px_50px_-40px_rgba(6,30,42,0.5)]">
                <h3 className="flex items-center gap-2 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-brand-700">
                  <span aria-hidden className="size-1.5 rounded-full bg-brand-500" />
                  {category.title}
                </h3>
                <ul className="mt-3.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink-900/10 py-2 last:border-0 last:pb-0"
                    >
                      <span className="text-[0.82rem] leading-snug text-ink-800">
                        {item.name}
                        {item.note ? (
                          <span className="mt-0.5 block text-[0.66rem] font-medium text-ink-700/50">
                            {item.note}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 text-[0.82rem] font-extrabold tabular-nums text-ink-950">
                        {item.price === null ? (
                          <span className="text-[0.7rem] font-semibold text-ink-700/50">
                            On request
                          </span>
                        ) : (
                          formatNaira(item.price)
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Additional services + notes */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-2xl bg-ink-900 p-6 text-white sm:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/25 blur-3xl"
              />
              <h3 className="relative flex items-center gap-2 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-200">
                <Sparkles className="size-3.5" aria-hidden />
                Additional services
              </h3>
              <dl className="relative mt-4 space-y-2.5">
                {extraServices.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5 last:border-0 last:pb-0"
                  >
                    <dt className="text-[0.86rem] text-brand-100/75">{item.name}</dt>
                    <dd className="whitespace-nowrap text-[0.86rem] font-bold text-white">
                      {item.price}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-ink-900/8 bg-cream-100 p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-700">
                <Info className="size-3.5" aria-hidden />
                Good to know
              </h3>
              <ul className="mt-4 space-y-2.5">
                {priceNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-500"
                    />
                    <span className="text-[0.82rem] leading-relaxed text-ink-700/80">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <p className="mt-6 text-center text-[0.78rem] text-ink-700/60">
            Prices in Nigerian Naira, per item unless stated. Pickup and delivery are charged from
            ₦1,000 depending on your location in Lagos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

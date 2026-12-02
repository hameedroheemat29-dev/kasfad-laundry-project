import { ArrowRight, Info } from "lucide-react";
import { extraServices, priceLegend, priceList, priceNotes } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function priceCell(item: { price: number | null; priceText?: string }) {
  if (item.priceText) return item.priceText;
  return item.price === null ? "Exclusive" : item.price.toLocaleString("en-NG");
}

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
              description="The full Kasfad price sheet, exactly as issued: category, item and price in Naira."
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

        {/* ---------------- Detailed price table ---------------- */}
        <Reveal>
          <div className="mt-11 overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-[0_24px_60px_-50px_rgba(6,30,42,0.55)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/10 bg-cream-100 px-4 py-3.5 sm:px-6">
              <p className="font-display text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-ink-900">
                Kasfad Laundry Services · Price list
              </p>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-700/55">
                Prices in ₦ · per item
              </p>
            </div>

            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Kasfad Laundry Services price list by category and item
              </caption>
              <thead>
                <tr className="bg-ink-900 text-white">
                  <th
                    scope="col"
                    className="w-[32%] px-3 py-3 text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-6 sm:text-[0.66rem]"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-6 sm:text-[0.66rem]"
                  >
                    Item
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-right text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-6 sm:text-[0.66rem]"
                  >
                    Price (₦)
                  </th>
                </tr>
              </thead>

              {priceList.map((category) => (
                <tbody key={category.id}>
                  {category.items.map((item, index) => (
                    <tr
                      key={item.name}
                      className="border-t border-ink-900/8 align-top even:bg-cream-50/60"
                    >
                      {index === 0 ? (
                        <th
                          scope="rowgroup"
                          rowSpan={category.items.length}
                          className="border-r border-ink-900/8 bg-cream-100/70 px-3 py-2.5 text-left align-top font-display text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-brand-700 sm:px-6 sm:py-3 sm:text-[0.74rem]"
                        >
                          {category.title}
                        </th>
                      ) : null}
                      <td className="px-3 py-2.5 text-[0.78rem] text-ink-800 sm:px-6 sm:py-3 sm:text-[0.86rem]">
                        {item.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-right text-[0.78rem] font-extrabold tabular-nums text-ink-950 sm:px-6 sm:py-3 sm:text-[0.86rem]">
                        {priceCell(item)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>

            <div className="border-t border-ink-900/10 bg-cream-100/70 px-4 py-3 sm:px-6">
              <p className="text-[0.7rem] leading-relaxed text-ink-700/65">{priceLegend}</p>
            </div>
          </div>
        </Reveal>

        {/* ---------------- Additional services + notes ---------------- */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-2xl bg-ink-900 p-6 text-white sm:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/25 blur-3xl"
              />
              <h3 className="relative font-display text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-200">
                Additional services
              </h3>
              <dl className="relative mt-4 space-y-3">
                {extraServices.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0"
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
                Service notes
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
            Delivery is charged separately — from ₦1,000 depending on your location in Lagos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

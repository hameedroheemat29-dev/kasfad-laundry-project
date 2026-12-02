"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Info } from "lucide-react";
import { extraServices, priceLegend, priceList, priceNotes } from "@/lib/site";
import { cn } from "@/lib/utils";

function priceCell(item: { price: number | null; priceText?: string }) {
  if (item.priceText) return item.priceText;
  return item.price === null ? "Exclusive" : item.price.toLocaleString("en-NG");
}

const itemCount = priceList.reduce((total, category) => total + category.items.length, 0);

/**
 * The full Kasfad price sheet, folded into the pricing section so it takes up
 * no page space until someone asks for it. Opening it is a button press, and
 * the `#price-list` anchor (nav, booking form, footer links) opens it too.
 */
export function PriceList() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const openFromHash = useCallback(() => {
    if (window.location.hash !== "#price-list") return;
    setOpen(true);
    // Wait for the panel to render before scrolling to it.
    window.requestAnimationFrame(() => {
      document.getElementById("price-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    // Clicking "Prices" in the nav (or any #price-list link) opens the sheet,
    // even when the hash is already #price-list and no hashchange fires.
    function onAnchorClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest('a[href="#price-list"]')) return;
      setOpen(true);
      window.requestAnimationFrame(() => {
        document.getElementById("price-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    document.addEventListener("click", onAnchorClick);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      document.removeEventListener("click", onAnchorClick);
    };
  }, [openFromHash]);

  return (
    <div
      id="price-list"
      className="relative mx-auto mt-8 max-w-5xl scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-ink-900/10 bg-white shadow-[0_24px_60px_-50px_rgba(6,30,42,0.55)]"
    >
      {/* Summary / toggle — this is what visitors see until they ask for prices */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="price-list-panel"
        className="group flex w-full flex-col items-start gap-4 p-5 text-left transition hover:bg-brand-50/40 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand-700"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-brand-500" />
              Full price list
            </span>
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-ink-700/45">
              {itemCount} items · {priceList.length} categories
            </span>
          </span>
          <span className="mt-2 block font-display text-[1.1rem] font-extrabold leading-tight text-ink-950 sm:text-[1.25rem]">
            Every item, every price — in the open.
          </span>
          <span className="mt-1 block text-[0.82rem] leading-relaxed text-ink-700/70">
            The full Kasfad sheet, exactly as issued: per-item rates from ₦200, additional services
            and the service terms. Delivery from ₦1,000, by location.
          </span>
        </span>

        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-bold transition",
            open
              ? "bg-ink-900 text-white group-hover:bg-ink-800"
              : "bg-brand-600 text-white group-hover:bg-brand-700",
          )}
        >
          {open ? "Hide price list" : "View price list"}
          <ChevronDown
            className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
            aria-hidden
          />
        </span>
      </button>

      {/* The sheet itself */}
      <div id="price-list-panel" ref={panelRef} className={cn("border-t border-ink-900/10", !open && "hidden")}>
        <div className="flex flex-wrap items-center justify-between gap-2 bg-cream-100 px-4 py-3 sm:px-6">
          <p className="font-display text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-ink-900">
            Kasfad Laundry Services · Price list
          </p>
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-ink-700/55">
            Prices in ₦ · per item
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-left">
            <caption className="sr-only">
              Kasfad Laundry Services price list by category and item
            </caption>
            <thead>
              <tr className="bg-ink-900 text-white">
                <th
                  scope="col"
                  className="w-[32%] px-3 py-3 text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-5 sm:text-[0.66rem]"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-5 sm:text-[0.66rem]"
                >
                  Item
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 text-right text-[0.6rem] font-bold uppercase tracking-[0.14em] sm:px-5 sm:text-[0.66rem]"
                >
                  Price (₦)
                </th>
              </tr>
            </thead>

            {priceList.map((category) => (
              <tbody key={category.id}>
                {category.items.map((item, index) => (
                  <tr key={item.name} className="border-t border-ink-900/8 align-top even:bg-cream-50/60">
                    {index === 0 ? (
                      <th
                        scope="rowgroup"
                        rowSpan={category.items.length}
                        className="border-r border-ink-900/8 bg-cream-100/70 px-3 py-2.5 text-left align-top font-display text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-brand-700 sm:px-5 sm:py-3 sm:text-[0.74rem]"
                      >
                        {category.title}
                      </th>
                    ) : null}
                    <td className="px-3 py-2.5 text-[0.78rem] text-ink-800 sm:px-5 sm:py-3 sm:text-[0.86rem]">
                      {item.name}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-right text-[0.78rem] font-extrabold tabular-nums text-ink-950 sm:px-5 sm:py-3 sm:text-[0.86rem]">
                      {priceCell(item)}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <div className="border-t border-ink-900/10 bg-cream-100/70 px-4 py-3 sm:px-6">
          <p className="text-[0.7rem] leading-relaxed text-ink-700/65">{priceLegend}</p>
        </div>

        {/* Additional services + notes */}
        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative h-full overflow-hidden rounded-2xl bg-ink-900 p-6 text-white">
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

          <div className="h-full rounded-2xl border border-ink-900/8 bg-cream-100 p-6">
            <h3 className="flex items-center gap-2 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-700">
              <Info className="size-3.5" aria-hidden />
              Service notes
            </h3>
            <ul className="mt-4 space-y-2.5">
              {priceNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-500" />
                  <span className="text-[0.82rem] leading-relaxed text-ink-700/80">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ink-900/10 bg-white px-4 py-4 sm:flex-row sm:px-6">
          <p className="text-[0.76rem] text-ink-700/60">
            Delivery is charged separately — from ₦1,000 depending on your location in Lagos.
          </p>
          <a
            href="#booking"
            className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2.5 text-[0.8rem] font-bold text-white transition hover:bg-ink-800"
          >
            Book a pickup
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </div>
  );
}

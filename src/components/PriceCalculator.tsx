"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Calculator as CalculatorIcon, Check, X } from "lucide-react";
import { calculateLoad, type LoadItem } from "@/lib/items";
import { DELIVERY_FEE, formatNaira, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ItemBuilder, newItemRow } from "./ItemBuilder";

const PROMPT_KEY = "kasfad.calculator.invite";

export function buildCalculatorMessage(
  total: ReturnType<typeof calculateLoad>,
  express: boolean,
) {
  return [
    "Hello Kasfad Laundry Services 👋",
    "I used the price calculator on your website. Here's what I want cleaned:",
    "",
    ...total.lines.map(
      (line) => `• ${line.qty} × ${line.garment.name} — ${line.careLabel} — ${formatNaira(line.subtotal)}`,
    ),
    "",
    `Items: ${total.itemCount}`,
    `Cleaning: ${formatNaira(total.itemsTotal)}`,
    express ? `Express fast-track (+50%): ${formatNaira(total.expressFee)}` : null,
    `Delivery: from ${formatNaira(total.deliveryFee)} (depends on location)`,
    `Estimated total: ${formatNaira(total.total)}`,
    "",
    "Please confirm the final price and pickup.",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

/**
 * Floating price calculator. It asks once per visitor whether they want a total
 * before booking, stays in the corner after that, and hands the finished
 * estimate to Kasfad's WhatsApp.
 */
export function PriceCalculator() {
  const [open, setOpen] = useState(false);
  const [invited, setInvited] = useState(false);
  const [items, setItems] = useState<LoadItem[]>([newItemRow()]);
  const [express, setExpress] = useState(false);

  const totals = calculateLoad(items, { express, deliveryFee: DELIVERY_FEE });
  const whatsapp = whatsappLink(buildCalculatorMessage(totals, express));

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(PROMPT_KEY)) setInvited(true);
    } catch {
      setInvited(true);
    }
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const dismissInvite = useCallback(() => {
    setInvited(false);
    try {
      window.localStorage.setItem(PROMPT_KEY, "seen");
    } catch {
      /* storage blocked — the invite simply stays dismissed for this visit */
    }
  }, []);

  return (
    <>
      {/* Invitation — asks once whether they want a total */}
      {invited && !open ? (
        <div className="fixed bottom-[5.5rem] left-3 z-40 w-[15.5rem] rounded-2xl border border-ink-900/10 bg-white p-3.5 shadow-[0_18px_40px_-18px_rgba(6,30,42,0.45)] sm:bottom-24 sm:left-6 sm:w-[17rem]">
          <button
            type="button"
            onClick={dismissInvite}
            aria-label="Dismiss calculator invite"
            className="absolute right-2 top-2 grid size-6 place-items-center rounded-full text-ink-700/40 transition hover:bg-ink-900/5 hover:text-ink-900"
          >
            <X className="size-3" aria-hidden />
          </button>
          <p className="pr-5 text-[0.8rem] font-bold leading-snug text-ink-950">
            Want your total before you book?
          </p>
          <p className="mt-1 text-[0.72rem] leading-relaxed text-ink-700/65">
            Add your clothes and see the price instantly.
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                dismissInvite();
              }}
              className="rounded-full bg-brand-600 px-3 py-1.5 text-[0.72rem] font-bold text-white transition hover:bg-brand-700"
            >
              Calculate
            </button>
            <button
              type="button"
              onClick={dismissInvite}
              className="text-[0.72rem] font-semibold text-ink-700/55 transition hover:text-ink-900"
            >
              Not now
            </button>
          </div>
        </div>
      ) : null}

      {/* Panel */}
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Laundry price calculator"
          className="fixed inset-x-3 bottom-[5.5rem] z-50 max-h-[76vh] overflow-y-auto rounded-2xl border border-ink-900/10 bg-white p-4 shadow-[0_30px_70px_-30px_rgba(6,30,42,0.6)] sm:inset-x-auto sm:bottom-24 sm:left-6 sm:w-[26rem]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                Price calculator
              </p>
              <h2 className="mt-1 font-display text-[1.05rem] font-extrabold leading-tight text-ink-950">
                What do you want cleaned?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close calculator"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-ink-900/10 text-ink-700/60 transition hover:border-brand-300 hover:text-ink-900"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          <div className="mt-3">
            <ItemBuilder items={items} onChange={setItems} compact />
          </div>

          <label
            htmlFor="calc-express"
            className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl border border-ink-900/10 p-2.5 text-[0.76rem] font-semibold text-ink-800"
          >
            <input
              id="calc-express"
              type="checkbox"
              checked={express}
              onChange={(event) => setExpress(event.target.checked)}
              className="size-4 accent-brand-600"
            />
            Express — fast-track (+50% of cleaning)
          </label>
          <p className="mt-1.5 px-0.5 text-[0.68rem] leading-relaxed text-ink-700/60">
            Express moves your load to the front of the queue. We confirm the exact ready time when
            we see the items — heavy denim, duvets, thick towels and leather cannot always be washed
            and dried the same day.
          </p>

          <dl className="mt-3 space-y-1 rounded-xl bg-brand-50/70 p-3 text-[0.78rem] font-medium text-ink-700/80">
            <div className="flex items-center justify-between gap-3">
              <dt>Items</dt>
              <dd className="font-semibold text-ink-900">{totals.itemCount}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt>Cleaning</dt>
              <dd className="font-semibold tabular-nums text-ink-900">
                {formatNaira(totals.itemsTotal)}
              </dd>
            </div>
            {totals.expressFee > 0 ? (
              <div className="flex items-center justify-between gap-3">
                <dt>Express</dt>
                <dd className="font-semibold tabular-nums text-ink-900">
                  {formatNaira(totals.expressFee)}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <dt>Delivery · from</dt>
              <dd className="font-semibold tabular-nums text-ink-900">
                {formatNaira(totals.deliveryFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-brand-200 pt-1.5">
              <dt className="font-bold text-ink-900">Estimated total</dt>
              <dd className="font-display text-base font-extrabold text-ink-950">
                {formatNaira(totals.total)}
              </dd>
            </div>
          </dl>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-disabled={totals.itemCount === 0}
            className={cn(
              "mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.82rem] font-bold text-white transition",
              totals.itemCount === 0
                ? "pointer-events-none bg-ink-900/30"
                : "bg-brand-600 hover:bg-brand-700",
            )}
          >
            Send my total to Kasfad on WhatsApp
            <ArrowRight className="size-4" aria-hidden />
          </a>

          <p className="mt-2 flex items-start gap-1.5 text-[0.68rem] leading-relaxed text-ink-700/55">
            <Check className="mt-0.5 size-3 shrink-0 text-brand-500" aria-hidden />
            Prices follow the Kasfad sheet. Delivery is confirmed by your location.
          </p>
        </div>
      ) : null}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => {
          setOpen((value) => !value);
          dismissInvite();
        }}
        aria-expanded={open}
        aria-label="Open the laundry price calculator"
        className="fixed bottom-5 left-3 z-40 inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-3.5 text-white shadow-[0_16px_35px_-14px_rgba(6,30,42,0.85)] transition hover:-translate-y-0.5 hover:bg-ink-800 sm:bottom-7 sm:left-6"
      >
        <CalculatorIcon className="size-5" aria-hidden />
        <span className="text-[0.8rem] font-bold">Calculate</span>
      </button>
    </>
  );
}

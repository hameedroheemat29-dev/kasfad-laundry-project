"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import {
  careByValue,
  careOptions,
  garmentById,
  garmentGroups,
  type CareValue,
  type LoadItem,
} from "@/lib/items";
import { formatNaira } from "@/lib/site";

let rowCounter = 0;
export function newItemRow(garmentId = "shirts-tops-t-shirt"): LoadItem {
  rowCounter += 1;
  return { key: `row-${Date.now()}-${rowCounter}`, garmentId, care: "wash-iron", qty: 1 };
}

/**
 * One row per garment: what it is, the care the customer wants for it, and how
 * many. Shared by the booking form and the price calculator.
 */
export function ItemBuilder({
  items,
  onChange,
  compact = false,
}: {
  items: LoadItem[];
  onChange: (items: LoadItem[]) => void;
  compact?: boolean;
}) {
  function update(key: string, patch: Partial<LoadItem>) {
    onChange(items.map((item) => (item.key === key ? { ...item, ...patch } : item)));
  }

  function remove(key: string) {
    onChange(items.filter((item) => item.key !== key));
  }

  return (
    <div className="space-y-2.5">
      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink-900/15 bg-cream-50 px-4 py-5 text-center text-[0.8rem] font-medium text-ink-700/60">
          Nothing added yet — add the clothes you want cleaned.
        </p>
      ) : null}

      {items.map((item, index) => {
        const garment = garmentById(item.garmentId);
        const care = careByValue(item.care);
        const unit = care.rate ?? garment?.price ?? 0;

        return (
          <div
            key={item.key}
            className="rounded-xl border border-ink-900/10 bg-white p-3 sm:p-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-700/45">
                Item {index + 1}
              </span>
              <button
                type="button"
                onClick={() => remove(item.key)}
                aria-label={`Remove ${garment?.name ?? "this item"}`}
                className="grid size-7 place-items-center rounded-lg text-ink-700/45 transition hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="size-3.5" aria-hidden />
              </button>
            </div>

            <div className={compact ? "mt-1.5 grid gap-2" : "mt-1.5 grid gap-2 sm:grid-cols-2"}>
              <div>
                <label className="sr-only" htmlFor={`garment-${item.key}`}>
                  Garment {index + 1}
                </label>
                <select
                  id={`garment-${item.key}`}
                  value={item.garmentId}
                  onChange={(event) => update(item.key, { garmentId: event.target.value })}
                  className="field py-2.5 text-[0.82rem]"
                >
                  {garmentGroups.map((group) => (
                    <optgroup key={group.id} label={group.title}>
                      {group.items.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name} — {formatNaira(option.price)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label className="sr-only" htmlFor={`care-${item.key}`}>
                  Service for item {index + 1}
                </label>
                <select
                  id={`care-${item.key}`}
                  value={item.care}
                  onChange={(event) => update(item.key, { care: event.target.value as CareValue })}
                  className="field py-2.5 text-[0.82rem]"
                >
                  {careOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                      {option.rate
                        ? ` — ${formatNaira(option.rate)}`
                        : garment
                          ? ` — ${formatNaira(garment.price)}`
                          : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => update(item.key, { qty: Math.max(1, item.qty - 1) })}
                  aria-label={`One fewer of ${garment?.name ?? "this item"}`}
                  className="grid size-8 place-items-center rounded-lg border border-ink-900/12 text-ink-800 transition hover:border-brand-400 hover:text-brand-700"
                >
                  <Minus className="size-3.5" aria-hidden />
                </button>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={item.qty}
                  onChange={(event) =>
                    update(item.key, {
                      qty: Math.max(1, Math.min(200, Number(event.target.value) || 1)),
                    })
                  }
                  aria-label={`Quantity of ${garment?.name ?? "this item"}`}
                  className="field w-16 px-2 py-2 text-center text-[0.82rem]"
                />
                <button
                  type="button"
                  onClick={() => update(item.key, { qty: Math.min(200, item.qty + 1) })}
                  aria-label={`One more of ${garment?.name ?? "this item"}`}
                  className="grid size-8 place-items-center rounded-lg border border-ink-900/12 text-ink-800 transition hover:border-brand-400 hover:text-brand-700"
                >
                  <Plus className="size-3.5" aria-hidden />
                </button>
              </div>

              <p className="text-right text-[0.78rem] font-semibold text-ink-800">
                <span className="block text-[0.66rem] font-medium uppercase tracking-[0.1em] text-ink-700/45">
                  {formatNaira(unit)} each
                </span>
                <span className="font-display text-[0.95rem] font-extrabold text-ink-950">
                  {formatNaira(unit * item.qty)}
                </span>
              </p>
            </div>

            <p className="mt-1 text-[0.68rem] font-medium leading-snug text-ink-700/45">
              {care.hint}
            </p>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() => onChange([...items, newItemRow()])}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-brand-300 bg-brand-50/60 px-4 py-3 text-[0.82rem] font-bold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"
      >
        <Plus className="size-4" aria-hidden />
        Add another item
      </button>
    </div>
  );
}

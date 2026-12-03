"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  Compass,
  Luggage,
  Plane,
  Stamp,
  Users,
  XCircle,
} from "lucide-react";
import { formatDate, formatNaira } from "@/lib/format";
import { bookingTypeLabels, useApp, type Booking, type BookingStatus, type BookingType } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CopyButton } from "../CopyButton";

const typeIcons: Record<BookingType, typeof Plane> = {
  flight: Plane,
  tour: Compass,
  visa: Stamp,
  package: Luggage,
};

const statusMeta: Record<BookingStatus, { label: string; className: string }> = {
  pending: { label: "Pending confirmation", className: "bg-gold-100 text-gold-700" },
  confirmed: { label: "Confirmed", className: "bg-emerald-100 text-emerald-700" },
  cancelled: { label: "Cancelled", className: "bg-ink-900/8 text-ink-700/60" },
};

export function BookingCard({ booking }: { booking: Booking }) {
  const { cancelBooking } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const Icon = typeIcons[booking.type];
  const status = statusMeta[booking.status];

  return (
    <article
      className={cn(
        "rounded-2xl border border-ink-900/8 bg-white p-5 shadow-[0_15px_40px_-30px_rgba(7,21,39,0.45)] transition",
        booking.status === "cancelled" && "opacity-75",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-brand-600">
              {bookingTypeLabels[booking.type]}
            </p>
            <h3 className="mt-0.5 truncate font-display text-[1.02rem] font-extrabold text-ink-950">
              {booking.title}
            </h3>
            <p className="mt-0.5 text-[0.78rem] font-semibold text-ink-700/65">{booking.subtitle}</p>
          </div>
        </div>
        <span className={cn("rounded-full px-3 py-1 text-[0.7rem] font-bold", status.className)}>
          {status.label}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-900/8 pt-4 text-[0.8rem] font-semibold text-ink-700/75">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-4 text-brand-600" aria-hidden />
          {formatDate(booking.travelDate)}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="size-4 text-brand-600" aria-hidden />
          {booking.travellers} {booking.travellers === 1 ? "traveller" : "travellers"}
        </span>
        <span className="ml-auto font-display text-[1.05rem] font-extrabold text-brand-700">
          {formatNaira(booking.amount)}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-cream-100 px-3 py-1 font-mono text-[0.72rem] font-bold tracking-wide text-ink-800">
          {booking.id}
        </span>
        <CopyButton value={booking.id} label="Copy ref" />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="ml-auto inline-flex items-center gap-1 text-[0.78rem] font-bold text-brand-700 transition hover:text-brand-600"
        >
          {expanded ? "Hide details" : "View details"}
          <ChevronDown
            className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")}
            aria-hidden
          />
        </button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden transition-all duration-300",
          expanded ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <dl className="grid gap-x-6 gap-y-2 rounded-2xl bg-cream-100 p-4 sm:grid-cols-2">
            {booking.details.map((item) => (
              <div key={item.label} className="flex justify-between gap-3 text-[0.8rem]">
                <dt className="shrink-0 font-semibold text-ink-700/60">{item.label}</dt>
                <dd className="text-right font-bold text-ink-950">{item.value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-3 text-[0.8rem]">
              <dt className="font-semibold text-ink-700/60">Contact</dt>
              <dd className="text-right font-bold text-ink-950">
                {booking.customer.name} · {booking.customer.phone}
              </dd>
            </div>
            <div className="flex justify-between gap-3 text-[0.8rem]">
              <dt className="font-semibold text-ink-700/60">Email</dt>
              <dd className="text-right font-bold text-ink-950">{booking.customer.email}</dd>
            </div>
          </dl>
          {booking.notes ? (
            <p className="mt-3 rounded-2xl border border-gold-200 bg-gold-50 px-4 py-3 text-[0.8rem] leading-relaxed text-ink-800">
              <strong>Notes:</strong> {booking.notes}
            </p>
          ) : null}

          {booking.status !== "cancelled" ? (
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              {confirming ? (
                <>
                  <span className="text-[0.8rem] font-bold text-ink-800">Cancel this booking?</span>
                  <button
                    type="button"
                    onClick={() => {
                      cancelBooking(booking.id);
                      setConfirming(false);
                    }}
                    className="btn btn-sm bg-red-600 text-white hover:bg-red-500"
                  >
                    Yes, cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="btn btn-outline btn-sm"
                  >
                    Keep booking
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-red-600 transition hover:text-red-500"
                >
                  <XCircle className="size-4" aria-hidden />
                  Cancel booking
                </button>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

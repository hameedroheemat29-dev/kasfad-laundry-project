"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Plane,
  ShieldCheck,
  Ticket,
  X,
} from "lucide-react";
import { formatDate, formatNaira } from "@/lib/format";
import { formatDuration, generateFlights, type FlightOption } from "@/lib/flights";
import { travellerSchema, type TravellerValues } from "@/lib/schemas";
import { useApp, type Booking } from "@/lib/store";
import type { BookingDraft } from "@/lib/booking-flow";
import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

type Step = "results" | "details" | "success";

export function BookingModal({ draft, onClose }: { draft: BookingDraft; onClose: () => void }) {
  const { user, addBooking, notify } = useApp();
  const flights = useMemo(
    () => (draft.flightSearch ? generateFlights(draft.flightSearch) : []),
    [draft],
  );
  const [step, setStep] = useState<Step>(draft.flightSearch ? "results" : "details");
  const [selected, setSelected] = useState<FlightOption | null>(null);
  const [processing, setProcessing] = useState(false);
  const [saved, setSaved] = useState<Booking | null>(null);

  const amount = draft.flightSearch
    ? selected
      ? selected.price * draft.travellers
      : 0
    : draft.amount;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TravellerValues>({
    resolver: zodResolver(travellerSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: user?.name ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      notes: "",
      consent: false,
    },
  });

  const flightDetails = selected
    ? [
        { label: "Airline", value: `${selected.airline.name} · ${selected.flightNo}` },
        {
          label: "Flight time",
          value: `${selected.depart} → ${selected.arrive}${selected.plusDays ? ` (+${selected.plusDays} day)` : ""}`,
        },
        {
          label: "Duration",
          value: `${formatDuration(selected.durationMins)} · ${
            selected.stops
              ? `${selected.stops} stop${selected.stopCode ? ` via ${selected.stopCode}` : ""}`
              : "Non-stop"
          }`,
        },
        { label: "Fare", value: `${formatNaira(selected.price)} × ${draft.travellers}` },
      ]
    : [];

  async function onSubmit(values: TravellerValues) {
    setProcessing(true);
    // Simulated processing — frontend demo, no backend call.
    await new Promise((resolve) => setTimeout(resolve, 900));
    const booking = addBooking({
      type: draft.type,
      title: draft.title,
      subtitle: selected
        ? `${selected.airline.name} ${selected.flightNo} · ${draft.subtitle}`
        : draft.subtitle,
      travelDate: draft.travelDate,
      travellers: draft.travellers,
      amount,
      customer: { name: values.fullName, email: values.email, phone: values.phone },
      details: [...draft.details, ...flightDetails],
      notes: values.notes?.trim() || undefined,
    });
    setSaved(booking);
    setProcessing(false);
    setStep("success");
    notify("success", "Booking received!", `Reference ${booking.id}`);
  }

  const stepLabels = draft.flightSearch
    ? ["Choose flight", "Your details", "Done"]
    : ["Review & confirm", "Done"];
  const activeIndex =
    step === "results" ? 0 : step === "details" ? (draft.flightSearch ? 1 : 0) : stepLabels.length - 1;

  return (
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label="Booking checkout">
      <div
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
        onClick={processing ? undefined : onClose}
      />
      <div className="relative z-10 mx-auto flex min-h-full max-w-[44rem] items-center px-4 py-8">
        <div className="max-h-[88vh] w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-600">
                Secure checkout
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink-950 sm:text-2xl">
                {step === "results"
                  ? "Choose your flight"
                  : step === "details"
                    ? "Review & confirm"
                    : "Booking received!"}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-ink-900/10 text-ink-700 transition hover:bg-ink-900/5"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          {/* Step indicator */}
          <div className="mt-4 flex flex-wrap gap-2">
            {stepLabels.map((label, index) => (
              <span
                key={label}
                className={cn(
                  "rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em]",
                  index === activeIndex
                    ? "bg-ink-900 text-white"
                    : index < activeIndex
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-cream-100 text-ink-700/50",
                )}
              >
                {index + 1} · {label}
              </span>
            ))}
          </div>

          {/* ---------- Step: flight results ---------- */}
          {step === "results" ? (
            <div className="mt-6">
              <p className="text-[0.85rem] font-semibold text-ink-700/80">
                {draft.title} · {formatDate(draft.travelDate)} · {draft.travellers} traveller
                {draft.travellers === 1 ? "" : "s"}
              </p>
              <div className="mt-4 space-y-3" role="radiogroup" aria-label="Available flights">
                {flights.map((flight) => {
                  const isSelected = selected?.id === flight.id;
                  return (
                    <button
                      key={flight.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelected(flight)}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-left transition",
                        isSelected
                          ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/25"
                          : "border-ink-900/10 bg-white hover:border-brand-300 hover:bg-brand-50/40",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-900 font-display text-[0.7rem] font-extrabold text-gold-400">
                            {flight.airline.code}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-ink-950">{flight.airline.name}</p>
                            <p className="text-[0.72rem] font-semibold text-ink-700/60">
                              {flight.flightNo}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="font-display text-lg font-extrabold text-ink-950">
                              {flight.depart}
                            </p>
                            <p className="text-[0.68rem] font-bold text-ink-700/55">
                              {draft.flightSearch?.from}
                            </p>
                          </div>
                          <div className="flex flex-col items-center px-1">
                            <p className="text-[0.65rem] font-bold text-ink-700/55">
                              {formatDuration(flight.durationMins)}
                            </p>
                            <div className="relative my-1 h-px w-14 bg-ink-900/20">
                              <Plane
                                className="absolute -top-[7px] right-0 size-3.5 text-brand-600"
                                aria-hidden
                              />
                            </div>
                            <p
                              className={cn(
                                "text-[0.65rem] font-bold",
                                flight.stops ? "text-gold-600" : "text-emerald-600",
                              )}
                            >
                              {flight.stops
                                ? `${flight.stops} stop${flight.stopCode ? ` · ${flight.stopCode}` : ""}`
                                : "Non-stop"}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="font-display text-lg font-extrabold text-ink-950">
                              {flight.arrive}
                              {flight.plusDays ? (
                                <sup className="ml-0.5 text-[0.6rem] text-gold-600">
                                  +{flight.plusDays}
                                </sup>
                              ) : null}
                            </p>
                            <p className="text-[0.68rem] font-bold text-ink-700/55">
                              {draft.flightSearch?.to}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-lg font-extrabold text-brand-700">
                            {formatNaira(flight.price)}
                          </p>
                          <p className="text-[0.65rem] font-semibold text-ink-700/55">
                            per traveller
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.72rem] font-medium text-ink-700/60">
                  Indicative demo fares · total for {draft.travellers} traveller
                  {draft.travellers === 1 ? "" : "s"}:{" "}
                  <strong className="text-ink-950">{selected ? formatNaira(amount) : "—"}</strong>
                </p>
                <button
                  type="button"
                  disabled={!selected}
                  onClick={() => setStep("details")}
                  className="btn btn-gold"
                >
                  Continue
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          ) : null}

          {/* ---------- Step: details & confirmation ---------- */}
          {step === "details" ? (
            <div className="mt-6">
              <div className="rounded-2xl bg-cream-100 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[1.05rem] font-extrabold text-ink-950">
                      {draft.title}
                    </p>
                    <p className="mt-0.5 text-[0.8rem] font-semibold text-ink-700/70">
                      {selected
                        ? `${selected.airline.name} ${selected.flightNo} · ${draft.subtitle}`
                        : draft.subtitle}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl font-extrabold text-brand-700">
                      {formatNaira(amount)}
                    </p>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink-700/50">
                      Total
                    </p>
                  </div>
                </div>
                <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-ink-900/8 pt-4 sm:grid-cols-2">
                  {[...draft.details, ...flightDetails].map((item) => (
                    <div key={item.label} className="flex justify-between gap-3 text-[0.8rem]">
                      <dt className="font-semibold text-ink-700/60">{item.label}</dt>
                      <dd className="text-right font-bold text-ink-950">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6" noValidate>
                <h4 className="font-display text-[0.95rem] font-extrabold text-ink-950">
                  Lead traveller / contact person
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="field-label">Full name</span>
                    <input
                      type="text"
                      className="field"
                      placeholder="e.g. Aisha Bello"
                      autoComplete="name"
                      aria-invalid={!!errors.fullName}
                      {...register("fullName")}
                    />
                    {errors.fullName ? (
                      <span className="field-error block">{errors.fullName.message}</span>
                    ) : null}
                  </label>
                  <label className="block">
                    <span className="field-label">Email address</span>
                    <input
                      type="email"
                      className="field"
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                    />
                    {errors.email ? (
                      <span className="field-error block">{errors.email.message}</span>
                    ) : null}
                  </label>
                  <label className="block">
                    <span className="field-label">Phone number</span>
                    <input
                      type="tel"
                      className="field"
                      placeholder="+234 801 234 5678"
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      {...register("phone")}
                    />
                    {errors.phone ? (
                      <span className="field-error block">{errors.phone.message}</span>
                    ) : null}
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="field-label">Special requests (optional)</span>
                    <textarea
                      rows={3}
                      className="field resize-none"
                      placeholder="Wheelchair assistance, window seats, dietary needs…"
                      aria-invalid={!!errors.notes}
                      {...register("notes")}
                    />
                    {errors.notes ? (
                      <span className="field-error block">{errors.notes.message}</span>
                    ) : null}
                  </label>
                </div>

                <label className="mt-4 flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-4 shrink-0 accent-brand-600"
                    aria-invalid={!!errors.consent}
                    {...register("consent")}
                  />
                  <span className="text-[0.8rem] leading-snug text-ink-700/80">
                    I agree to the booking terms. Pending bookings can be cancelled free of charge
                    from <strong>My bookings</strong>; our team confirms availability and payment
                    within 24 hours.
                  </span>
                </label>
                {errors.consent ? (
                  <p className="field-error">{errors.consent.message}</p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {draft.flightSearch ? (
                    <button
                      type="button"
                      onClick={() => setStep("results")}
                      className="btn btn-outline"
                      disabled={processing}
                    >
                      <ArrowLeft className="size-4" aria-hidden />
                      Back
                    </button>
                  ) : null}
                  <button type="submit" disabled={processing} className="btn btn-gold flex-1">
                    {processing ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        Processing…
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="size-4" aria-hidden />
                        Confirm booking · {formatNaira(amount)}
                      </>
                    )}
                  </button>
                </div>
                <p className="field-hint mt-3">
                  Demo checkout — no payment is taken and no real ticket is issued.
                </p>
              </form>
            </div>
          ) : null}

          {/* ---------- Step: success ---------- */}
          {step === "success" && saved ? (
            <div className="mt-6 text-center">
              <CheckCircle2 className="mx-auto size-16 text-emerald-500" aria-hidden />
              <p className="mt-4 font-display text-xl font-extrabold text-ink-950">
                Thank you, {saved.customer.name.split(" ")[0]}!
              </p>
              <p className="mx-auto mt-2 max-w-md text-[0.88rem] leading-relaxed text-ink-700/75">
                Your {saved.type === "visa" ? "visa request" : "booking"} has been received. Our
                team will contact you within 24 hours to confirm availability and payment.
              </p>

              <div className="mx-auto mt-5 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4">
                <div className="text-left">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-700/70">
                    Booking reference
                  </p>
                  <p className="font-display text-lg font-extrabold tracking-wide text-ink-950">
                    {saved.id}
                  </p>
                </div>
                <CopyButton value={saved.id} label="Copy" />
              </div>

              <div className="mx-auto mt-4 max-w-sm space-y-1.5 rounded-2xl bg-cream-100 p-4 text-left text-[0.82rem]">
                <p className="flex justify-between gap-3">
                  <span className="font-semibold text-ink-700/60">Trip</span>
                  <span className="text-right font-bold text-ink-950">{saved.title}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="font-semibold text-ink-700/60">Date</span>
                  <span className="font-bold text-ink-950">{formatDate(saved.travelDate)}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="font-semibold text-ink-700/60">Travellers</span>
                  <span className="font-bold text-ink-950">{saved.travellers}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="font-semibold text-ink-700/60">Total</span>
                  <span className="font-bold text-brand-700">{formatNaira(saved.amount)}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="font-semibold text-ink-700/60">Status</span>
                  <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[0.7rem] font-bold text-gold-700">
                    Pending confirmation
                  </span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/account" className="btn btn-navy">
                  <Ticket className="size-4" aria-hidden />
                  View my bookings
                </Link>
                <button type="button" onClick={onClose} className="btn btn-outline">
                  Done
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

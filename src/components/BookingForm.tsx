"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Loader2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { bookingSchema, makeReference, todayISO, type BookingInput } from "@/lib/booking-schema";
import { buildWhatsAppUrl, formatPickupDate, saveBooking, type StoredLine } from "@/lib/bookings";
import { calculateLoad, type LoadItem } from "@/lib/items";
import {
  areas,
  contact,
  DELIVERY_FEE,
  deliveryOptions,
  formatNaira,
  services,
  timeSlots,
} from "@/lib/site";
import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";
import { ItemBuilder, newItemRow } from "./ItemBuilder";

type BookingResult = {
  reference: string;
  total: number;
  itemCount: number;
  services: string[];
  pickupDate: string;
  timeSlot: string;
  whatsappUrl: string;
  whatsappOpened: boolean;
  savedOnDevice: boolean;
};

export function BookingForm() {
  const [minDate, setMinDate] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);
  const [items, setItems] = useState<LoadItem[]>([newItemRow()]);
  const [itemsError, setItemsError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      address: "",
      area: "",
      services: [],
      pickupDate: "",
      timeSlot: "",
      deliveryOption: "standard",
      notes: "",
      consent: false,
    },
  });

  useEffect(() => {
    setMinDate(todayISO());
  }, []);

  const watched = watch();
  const isExpress = watched.deliveryOption === "express";
  const wantsCorporate = (watched.services ?? []).includes("corporate");
  const totals = calculateLoad(items, { express: isExpress, deliveryFee: DELIVERY_FEE });

  const onSubmit = async (values: BookingInput) => {
    if (items.length === 0) {
      setItemsError("Add at least one item so we know what to clean.");
      return;
    }
    setItemsError(null);

    const reference = makeReference();
    const load = calculateLoad(items, {
      express: values.deliveryOption === "express",
      deliveryFee: DELIVERY_FEE,
    });
    const lines: StoredLine[] = load.lines.map((line) => ({
      name: line.garment.name,
      care: line.careLabel,
      qty: line.qty,
      unitPrice: line.unitPrice,
      subtotal: line.subtotal,
    }));

    const stored = {
      ...values,
      items: lines,
      itemCount: load.itemCount,
      itemsTotal: load.itemsTotal,
      expressFee: load.expressFee,
      deliveryFee: load.deliveryFee,
      estimatedTotal: load.total,
      reference,
      createdAt: new Date().toISOString(),
    };

    // Static site: nothing leaves the browser until the request goes to WhatsApp.
    const savedOnDevice = saveBooking(stored);
    const whatsappUrl = buildWhatsAppUrl(stored);

    // Hand straight over to Kasfad's WhatsApp. Called synchronously inside the
    // submit handler so the browser treats it as a user gesture; if the pop-up
    // is blocked the confirmation screen keeps a button that does the same.
    let whatsappOpened = false;
    try {
      whatsappOpened = Boolean(window.open(whatsappUrl, "_blank", "noopener,noreferrer"));
    } catch {
      whatsappOpened = false;
    }

    setResult({
      reference,
      total: load.total,
      itemCount: load.itemCount,
      services: values.services.map(
        (id) => services.find((service) => service.id === id)?.title ?? id,
      ),
      pickupDate: values.pickupDate,
      timeSlot: values.timeSlot,
      whatsappUrl,
      whatsappOpened,
      savedOnDevice,
    });

    reset();
    setItems([newItemRow()]);
  };

  if (result) {
    return (
      <div className="rounded-[1.75rem] border border-ink-900/8 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(6,30,42,0.6)] sm:p-9">
        <div className="flex flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-200">
            <Check className="size-8" strokeWidth={3} aria-hidden />
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold text-ink-950 sm:text-[1.7rem]">
            Your request is ready
          </h3>
          <p className="mt-2 max-w-md text-[0.92rem] leading-relaxed text-ink-700/80">
            {result.whatsappOpened ? (
              <>
                Your request is open in Kasfad&apos;s WhatsApp — press send there and our dispatch
                team will confirm your pickup window.
              </>
            ) : (
              <>
                One last step: send it to Kasfad&apos;s WhatsApp with the button below and
                we&apos;ll confirm your pickup window.
              </>
            )}
          </p>
        </div>

        <dl className="mt-7 space-y-3 rounded-2xl bg-brand-50/70 p-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Booking reference</dt>
            <dd className="font-display text-base font-extrabold tracking-wide text-brand-700">
              {result.reference}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Services</dt>
            <dd className="text-right font-semibold text-ink-900">{result.services.join(" · ")}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Items</dt>
            <dd className="text-right font-semibold text-ink-900">{result.itemCount}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Pickup</dt>
            <dd className="text-right font-semibold text-ink-900">
              {formatPickupDate(result.pickupDate)} · {result.timeSlot}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-brand-200 pt-3">
            <dt className="font-semibold text-ink-700/75">Estimated total</dt>
            <dd className="font-display text-lg font-extrabold text-ink-950">
              {formatNaira(result.total)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            {result.whatsappOpened ? "Open WhatsApp again" : "Send request on WhatsApp"}
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink-900/12 px-5 py-3.5 text-sm font-bold text-ink-900 transition hover:border-brand-300 hover:text-brand-700"
          >
            Book another pickup
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-brand-200/70 bg-brand-50/60 p-4">
          <p className="flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-700/80">
            Paying by transfer
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-display text-base font-extrabold tracking-wide text-ink-950">
              {contact.payment.accountNumber}
            </p>
            <CopyButton value={contact.payment.accountNumber} label="Copy number" />
          </div>
          <p className="mt-1 text-[0.78rem] font-semibold text-ink-900">
            {contact.payment.bank} · {contact.payment.accountName}
          </p>
          <p className="mt-1 text-[0.72rem] font-medium leading-relaxed text-ink-700/60">
            You can also pay on delivery — cash or transfer. Send your receipt on WhatsApp and
            we&apos;ll attach it to this reference.
          </p>
        </div>

        <p className="mt-4 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-700/60">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
          {result.savedOnDevice ? "This reference is also saved on this device. " : ""}
          Keep it handy — quote it when you message us on WhatsApp and we&apos;ll pull up your
          booking instantly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[1.75rem] border border-ink-900/8 bg-white p-5 shadow-[0_30px_70px_-50px_rgba(6,30,42,0.6)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-extrabold text-ink-950 sm:text-[1.4rem]">
            Request a pickup
          </h3>
          <p className="mt-1 text-[0.82rem] font-medium text-ink-700/65">
            Takes about 60 seconds. Fields marked <span className="text-brand-700">*</span> are
            required.{" "}
            <a
              href="#price-list"
              className="font-bold text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-800"
            >
              See the price list
            </a>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-brand-700">
          <Sparkles className="size-3" aria-hidden />
          Wash & iron from ₦500
        </span>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="fullName">
            Full name <span className="text-brand-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Chidinma Okafor"
            className="field"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p className="field-error" id="fullName-error">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="phone">
            Phone / WhatsApp <span className="text-brand-600">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 123 4567"
            className="field"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="field-error" id="phone-error">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="email">
            Email address <span className="text-brand-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="field"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p className="field-error" id="email-error">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="area">
            Pickup area <span className="text-brand-600">*</span>
          </label>
          <input
            id="area"
            type="text"
            list="lagos-areas"
            autoComplete="address-level2"
            placeholder="e.g. Lekki Phase 1, Ajah, Yaba…"
            className="field"
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? "area-error" : "area-hint"}
            {...register("area")}
          />
          <datalist id="lagos-areas">
            {areas.map((area) => (
              <option key={area} value={area} />
            ))}
          </datalist>
          <p className="field-hint" id="area-hint">
            Anywhere in Lagos — type your area if it isn&apos;t in the list.
          </p>
          {errors.area ? (
            <p className="field-error" id="area-error">
              {errors.area.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="address">
            Pickup address <span className="text-brand-600">*</span>
          </label>
          <input
            id="address"
            type="text"
            autoComplete="street-address"
            placeholder="House number, street, landmark"
            className="field"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "address-error" : undefined}
            {...register("address")}
          />
          {errors.address ? (
            <p className="field-error" id="address-error">
              {errors.address.message}
            </p>
          ) : null}
        </div>

        {/* Services — one or many */}
        <div className="sm:col-span-2">
          <span className="field-label">
            Services needed <span className="text-brand-600">*</span>
          </span>
          <p className="field-hint -mt-0.5 mb-2">
            Choose as many as you need — wash &amp; fold, dry cleaning, ironing, bedding and more.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {services.map((service) => {
              const id = `service-${service.id}`;
              const chosen = (watched.services ?? []) as string[];
              const checked = chosen.includes(service.id);
              return (
                <label
                  key={service.id}
                  htmlFor={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition",
                    checked
                      ? "border-brand-500 bg-brand-50 ring-1 ring-brand-400"
                      : "border-[#d7e5e9] bg-white hover:border-brand-300",
                  )}
                >
                  <input
                    id={id}
                    type="checkbox"
                    value={service.id}
                    className="mt-0.5 size-4 accent-brand-600"
                    {...register("services")}
                  />
                  <span className="min-w-0">
                    <span className="block text-[0.83rem] font-bold text-ink-900">
                      {service.title}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] font-medium text-ink-700/65">
                      {service.priceLabel}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.services ? <p className="field-error">{errors.services.message}</p> : null}
        </div>

        {/* Item-by-item request */}
        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="field-label">
              What needs cleaning? <span className="text-brand-600">*</span>
            </span>
            <span className="text-[0.72rem] font-semibold text-ink-700/55">
              {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
            </span>
          </div>
          <p className="field-hint -mt-0.5 mb-2.5">
            One line per garment, then tell us the service you want for it. Prices follow the Kasfad
            sheet.
          </p>
          <ItemBuilder
            items={items}
            onChange={(next) => {
              setItems(next);
              if (next.length > 0) setItemsError(null);
            }}
          />
          {itemsError ? <p className="field-error">{itemsError}</p> : null}
        </div>

        <div>
          <label className="field-label" htmlFor="pickupDate">
            Pickup date <span className="text-brand-600">*</span>
          </label>
          <div className="relative">
            <input
              id="pickupDate"
              type="date"
              min={minDate || undefined}
              className="field pl-9"
              aria-invalid={Boolean(errors.pickupDate)}
              aria-describedby={errors.pickupDate ? "pickupDate-error" : undefined}
              {...register("pickupDate")}
            />
            <CalendarDays
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-600"
              aria-hidden
            />
          </div>
          {errors.pickupDate ? (
            <p className="field-error" id="pickupDate-error">
              {errors.pickupDate.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="timeSlot">
            Preferred time slot <span className="text-brand-600">*</span>
          </label>
          <input
            id="timeSlot"
            type="text"
            list="pickup-windows"
            placeholder="e.g. 10:00 AM – 12:00 PM"
            className="field"
            aria-invalid={Boolean(errors.timeSlot)}
            aria-describedby={errors.timeSlot ? "timeSlot-error" : "timeSlot-hint"}
            {...register("timeSlot")}
          />
          <datalist id="pickup-windows">
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} />
            ))}
          </datalist>
          <p className="field-hint" id="timeSlot-hint">
            Pick a window or type your own time.
          </p>
          {errors.timeSlot ? (
            <p className="field-error" id="timeSlot-error">
              {errors.timeSlot.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <span className="field-label">Delivery speed</span>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {deliveryOptions.map((option) => {
              const id = `delivery-${option.value}`;
              return (
                <label
                  key={option.value}
                  htmlFor={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition",
                    watched.deliveryOption === option.value
                      ? "border-brand-500 bg-brand-50 ring-1 ring-brand-400"
                      : "border-[#d7e5e9] bg-white hover:border-brand-300",
                  )}
                >
                  <input
                    id={id}
                    type="radio"
                    value={option.value}
                    className="mt-0.5 size-4 accent-brand-600"
                    {...register("deliveryOption")}
                  />
                  <span>
                    <span className="block text-[0.83rem] font-bold capitalize text-ink-900">
                      {option.short}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] font-medium text-ink-700/65">
                      {option.surchargeRate === 0
                        ? "No express fee"
                        : `+${Math.round(option.surchargeRate * 100)}% of cleaning`}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          <p className="field-hint mt-2">
            Express puts your load at the front of the queue. We confirm the exact ready time at
            pickup — heavy denim, duvets, thick towels, leather and sneakers cannot always be washed
            and dried the same day, so we tell you when it will really be done.
          </p>
          {errors.deliveryOption ? (
            <p className="field-error">{errors.deliveryOption.message}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="notes">
            Notes for our team <span className="font-medium text-ink-700/50">(optional)</span>
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Delicate items, stains to treat, gate code, best time to call…"
            className="field resize-none"
            aria-invalid={Boolean(errors.notes)}
            {...register("notes")}
          />
          {errors.notes ? <p className="field-error">{errors.notes.message}</p> : null}
        </div>
      </div>

      {/* Live estimate */}
      <div className="mt-5 rounded-2xl border border-brand-200/70 bg-brand-50/60 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-700">
            Estimated total
          </p>
          <p className="font-display text-xl font-extrabold text-ink-950">
            {formatNaira(totals.total)}
          </p>
        </div>

        {totals.itemCount > 0 ? (
          <div className="mt-2 space-y-1 text-[0.78rem] font-medium text-ink-700/75">
            <div className="flex items-center justify-between gap-3">
              <span>
                Cleaning · {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
              </span>
              <span className="tabular-nums text-ink-900">{formatNaira(totals.itemsTotal)}</span>
            </div>
            {totals.expressFee > 0 ? (
              <div className="flex items-center justify-between gap-3">
                <span>Express service · +50%</span>
                <span className="tabular-nums text-ink-900">
                  {formatNaira(totals.expressFee)}
                </span>
              </div>
            ) : null}
            {isExpress ? (
              <p className="pt-1 text-[0.74rem] font-semibold leading-relaxed text-brand-800">
                Ready time: to be confirmed — we tell you exactly when the load will be done, and
                some items need longer than a day to dry.
              </p>
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <span>Delivery · from, by location</span>
              <span className="tabular-nums text-ink-900">{formatNaira(totals.deliveryFee)}</span>
            </div>
            {wantsCorporate ? (
              <p className="pt-1 text-[0.74rem] font-medium leading-relaxed text-brand-800">
                Corporate &amp; bulk is quoted per contract — we&apos;ll confirm that price with you.
              </p>
            ) : null}
            <p className="pt-1 text-[0.72rem] leading-relaxed text-ink-700/55">
              Estimate only — the final bill is confirmed when we count your items at pickup, and
              delivery may rise above ₦1,000 depending on your location in Lagos.
            </p>
          </div>
        ) : (
          <p className="mt-1.5 text-[0.78rem] font-medium text-ink-700/70">
            Add your clothes above and the total updates as you go. Final price is confirmed at
            pickup.
          </p>
        )}
      </div>

      <label
        htmlFor="consent"
        className="mt-5 flex items-start gap-3 rounded-xl border border-transparent px-1 py-1 text-[0.8rem] font-medium leading-relaxed text-ink-700/80"
      >
        <input
          id="consent"
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 accent-brand-600"
          aria-invalid={Boolean(errors.consent)}
          {...register("consent")}
        />
        <span>
          I agree that Kasfad may contact me by phone, WhatsApp or email about this pickup and my
          laundry care.
        </span>
      </label>
      {errors.consent ? <p className="field-error">{errors.consent.message}</p> : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Preparing your request…
          </>
        ) : (
          <>
            Create my booking request
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </>
        )}
      </button>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[0.73rem] font-medium text-ink-700/60">
        <MessageSquare className="size-3.5 text-brand-500" aria-hidden />
        Your request goes straight to Kasfad&apos;s WhatsApp — no account needed.
      </p>
      <p className="mt-1.5 text-center text-[0.73rem] font-medium text-ink-700/60">
        Prefer to talk?{" "}
        <a href={contact.phones[0].href} className="font-semibold text-brand-700 hover:underline">
          Call {contact.phones[0].display}
        </a>
        {" "}— we&apos;ll take your request over the phone.
      </p>
    </form>
  );
}

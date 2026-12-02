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
import { buildWhatsAppUrl, formatPickupDate, saveBooking } from "@/lib/bookings";
import {
  areas,
  deliveryOptions,
  estimateTotal,
  formatNaira,
  contact,
  loadSizes,
  services,
  timeSlots,
} from "@/lib/site";
import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

type BookingResult = {
  reference: string;
  estimate: number | null;
  service: string;
  pickupDate: string;
  timeSlot: string;
  whatsappUrl: string;
  whatsappOpened: boolean;
  savedOnDevice: boolean;
};

export function BookingForm() {
  const [minDate, setMinDate] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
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
      service: "" as BookingInput["service"],
      itemCount: "",
      pickupDate: "",
      timeSlot: "" as BookingInput["timeSlot"],
      deliveryOption: "standard",
      notes: "",
      consent: false,
    },
  });

  useEffect(() => {
    setMinDate(todayISO());
  }, []);

  const watched = watch();
  const itemCount = Number(watched.itemCount) || 0;
  const estimate = estimateTotal({
    service: watched.service,
    itemCount: watched.itemCount,
    deliveryOption: watched.deliveryOption,
  });
  const isQuote = services.find((service) => service.id === watched.service)?.unit === "quote";

  const onSubmit = async (values: BookingInput) => {
    const reference = makeReference();
    const total = estimateTotal({
      service: values.service,
      itemCount: values.itemCount,
      deliveryOption: values.deliveryOption,
    })?.total ?? null;
    const stored = {
      ...values,
      itemCount: Number(values.itemCount),
      reference,
      estimatedTotal: total,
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
      estimate: total,
      service: services.find((service) => service.id === values.service)?.title ?? values.service,
      pickupDate: values.pickupDate,
      timeSlot: values.timeSlot,
      whatsappUrl,
      whatsappOpened,
      savedOnDevice,
    });
    reset();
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
          <div className="flex items-center justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Service</dt>
            <dd className="text-right font-semibold text-ink-900">{result.service}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="font-semibold text-ink-700/75">Pickup</dt>
            <dd className="text-right font-semibold text-ink-900">
              {formatPickupDate(result.pickupDate)} · {result.timeSlot}
            </dd>
          </div>
          {result.estimate ? (
            <div className="flex items-center justify-between gap-4 border-t border-brand-200 pt-3">
              <dt className="font-semibold text-ink-700/75">Estimated total</dt>
              <dd className="font-display text-lg font-extrabold text-ink-950">
                {formatNaira(result.estimate)}
              </dd>
            </div>
          ) : null}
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
          {result.savedOnDevice
            ? "This reference is also saved on this device. "
            : ""}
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
      className="rounded-[1.75rem] border border-ink-900/8 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(6,30,42,0.6)] sm:p-8"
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

        <div>
          <label className="field-label" htmlFor="service">
            Service needed <span className="text-brand-600">*</span>
          </label>
          <select
            id="service"
            className="field"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title} — {service.priceLabel}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className="field-error" id="service-error">
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="itemCount">
            How many items? <span className="text-brand-600">*</span>
          </label>
          <div className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() =>
                setValue("itemCount", String(Math.max(1, itemCount - 1)), {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              aria-label="One item fewer"
              className="grid w-11 shrink-0 place-items-center rounded-xl border border-ink-900/12 text-lg font-bold text-ink-800 transition hover:border-brand-400 hover:text-brand-700"
            >
              −
            </button>
            <input
              id="itemCount"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              step={1}
              placeholder="e.g. 8"
              className="field text-center"
              aria-invalid={Boolean(errors.itemCount)}
              aria-describedby={errors.itemCount ? "itemCount-error" : "itemCount-hint"}
              {...register("itemCount")}
            />
            <button
              type="button"
              onClick={() =>
                setValue("itemCount", String(Math.min(100, (itemCount || 0) + 1)), {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              aria-label="One more item"
              className="grid w-11 shrink-0 place-items-center rounded-xl border border-ink-900/12 text-lg font-bold text-ink-800 transition hover:border-brand-400 hover:text-brand-700"
            >
              +
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {loadSizes.map((size) => (
              <button
                key={size.value}
                type="button"
                onClick={() =>
                  setValue("itemCount", String(size.units), {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className="rounded-full border border-ink-900/10 bg-white px-2.5 py-1 text-[0.68rem] font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700"
              >
                {size.label} · {size.range}
              </button>
            ))}
          </div>
          {errors.itemCount ? (
            <p className="field-error" id="itemCount-error">
              {errors.itemCount.message}
            </p>
          ) : (
            <p className="field-hint" id="itemCount-hint">
              Count shirts, trousers, gowns, bedding — one line each.
            </p>
          )}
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
            {isQuote
              ? "Custom quote"
              : estimate
                ? formatNaira(estimate.total)
                : "—"}
          </p>
        </div>
        {isQuote ? (
          <p className="mt-1.5 text-[0.78rem] font-medium text-ink-700/70">
            Corporate and bulk loads are quoted per contract. Send the form and we&apos;ll come back
            with a price.
          </p>
        ) : estimate ? (
          <div className="mt-2 space-y-1 text-[0.78rem] font-medium text-ink-700/75">
            <div className="flex items-center justify-between gap-3">
              <span>
                Cleaning · {formatNaira(estimate.service.rate)} × {estimate.itemCount} items
              </span>
              <span className="tabular-nums text-ink-900">{formatNaira(estimate.cleaning)}</span>
            </div>
            {estimate.expressFee > 0 ? (
              <div className="flex items-center justify-between gap-3">
                <span>Express service · +50%</span>
                <span className="tabular-nums text-ink-900">
                  {formatNaira(estimate.expressFee)}
                </span>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-3">
              <span>Delivery · from, by location</span>
              <span className="tabular-nums text-ink-900">{formatNaira(estimate.deliveryFee)}</span>
            </div>
            <p className="pt-1 text-[0.72rem] leading-relaxed text-ink-700/55">
              Estimate only — the final bill is confirmed when we count your items at pickup, and
              delivery may rise above ₦1,000 depending on your location in Lagos.
            </p>
          </div>
        ) : (
          <p className="mt-1.5 text-[0.78rem] font-medium text-ink-700/70">
            Choose a service and how many items to see a price estimate. Final price is confirmed at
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

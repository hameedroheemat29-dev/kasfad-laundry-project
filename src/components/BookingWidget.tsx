"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeftRight,
  ArrowRight,
  Compass,
  Luggage,
  Plane,
  Search,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import {
  airports,
  airportByCode,
  cabinClasses,
  packages,
  roomMultipliers,
  roomTypes,
  tours,
  visaCountries,
  visaServiceFees,
  visaTypes,
} from "@/lib/data";
import { addDaysISO, formatDate, formatNaira, todayISO } from "@/lib/format";
import {
  flightSearchSchema,
  packageSearchSchema,
  tourSearchSchema,
  visaRequestSchema,
  type FlightSearchValues,
  type PackageSearchValues,
  type TourSearchValues,
  type VisaRequestValues,
} from "@/lib/schemas";
import { BOOKING_EVENT, type BookingDraft, type BookingRequest, type BookingTab } from "@/lib/booking-flow";
import { cn } from "@/lib/utils";
import { BookingModal } from "./BookingModal";

type Prefill = (BookingRequest & { nonce: number }) | null;

const tabs: { id: BookingTab; label: string; icon: typeof Plane }[] = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "tours", label: "Tours", icon: Compass },
  { id: "visa", label: "Visa services", icon: Stamp },
  { id: "packages", label: "Packages", icon: Luggage },
];

export function BookingWidget() {
  const [tab, setTab] = useState<BookingTab>("flights");
  const [prefill, setPrefill] = useState<Prefill>(null);
  const [draft, setDraft] = useState<BookingDraft | null>(null);

  useEffect(() => {
    function onRequest(event: Event) {
      const detail = (event as CustomEvent<BookingRequest>).detail;
      if (!detail) return;
      setTab(detail.tab);
      setPrefill({ ...detail, nonce: Date.now() });
    }
    window.addEventListener(BOOKING_EVENT, onRequest);
    return () => window.removeEventListener(BOOKING_EVENT, onRequest);
  }, []);

  return (
    <div
      id="book"
      className="scroll-mt-28 rounded-3xl border border-white/60 bg-white p-5 shadow-[0_35px_80px_-30px_rgba(7,21,39,0.65)] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-extrabold text-ink-950 sm:text-xl">
          Book your next trip
        </h2>
        <p className="flex items-center gap-1.5 text-[0.72rem] font-bold text-brand-700">
          <ShieldCheck className="size-4" aria-hidden />
          Free cancellation while pending
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Booking type"
        className="mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-cream-100 p-1.5 sm:flex sm:flex-wrap"
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[0.82rem] font-bold transition",
              tab === id
                ? "bg-ink-900 text-white shadow"
                : "text-ink-700/80 hover:bg-white hover:text-ink-950",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <div className={cn(tab !== "flights" && "hidden")}>
          <FlightSearchForm onDraft={setDraft} prefill={prefill} />
        </div>
        <div className={cn(tab !== "tours" && "hidden")}>
          <TourSearchForm onDraft={setDraft} prefill={prefill} />
        </div>
        <div className={cn(tab !== "visa" && "hidden")}>
          <VisaRequestForm onDraft={setDraft} prefill={prefill} />
        </div>
        <div className={cn(tab !== "packages" && "hidden")}>
          <PackageSearchForm onDraft={setDraft} prefill={prefill} />
        </div>
      </div>

      {draft ? <BookingModal draft={draft} onClose={() => setDraft(null)} /> : null}
    </div>
  );
}

/* ---------------- Shared field wrapper ---------------- */

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error block">{error}</span> : null}
    </label>
  );
}

function travellersOptions(max: number) {
  return Array.from({ length: max }, (_, i) => {
    const n = i + 1;
    return (
      <option key={n} value={n}>
        {n} {n === 1 ? "traveller" : "travellers"}
      </option>
    );
  });
}

/* ---------------- Flights ---------------- */

function FlightSearchForm({
  onDraft,
  prefill,
}: {
  onDraft: (draft: BookingDraft) => void;
  prefill: Prefill;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FlightSearchValues>({
    resolver: zodResolver(flightSearchSchema),
    mode: "onTouched",
    defaultValues: {
      tripType: "round",
      from: "LOS",
      to: "DXB",
      departDate: addDaysISO(14),
      returnDate: addDaysISO(21),
      passengers: "1",
      cabin: "Economy",
    },
  });

  useEffect(() => {
    if (prefill?.tab === "flights" && prefill.to) {
      setValue("to", prefill.to, { shouldValidate: true });
    }
  }, [prefill, setValue]);

  const tripType = watch("tripType");

  function swap() {
    const { from, to } = getValues();
    setValue("from", to);
    setValue("to", from, { shouldValidate: true });
  }

  function onSubmit(values: FlightSearchValues) {
    const from = airportByCode[values.from];
    const to = airportByCode[values.to];
    const round = values.tripType === "round";
    onDraft({
      type: "flight",
      title: `${from.city} → ${to.city} · ${round ? "Round trip" : "One way"}`,
      subtitle: `${values.cabin} · ${values.passengers} traveller${values.passengers === "1" ? "" : "s"}`,
      travelDate: values.departDate,
      travellers: Number(values.passengers),
      amount: 0,
      details: [
        { label: "Route", value: `${from.city} (${from.code}) → ${to.city} (${to.code})` },
        { label: "Departure", value: formatDate(values.departDate) },
        ...(round && values.returnDate
          ? [{ label: "Return", value: formatDate(values.returnDate) }]
          : []),
        { label: "Cabin", value: values.cabin },
        { label: "Passengers", value: values.passengers },
      ],
      flightSearch: {
        tripType: values.tripType,
        from: values.from,
        to: values.to,
        departDate: values.departDate,
        returnDate: round ? values.returnDate : undefined,
        passengers: Number(values.passengers),
        cabin: values.cabin,
      },
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="From" error={errors.from?.message} className="relative">
          <select className="field" aria-invalid={!!errors.from} {...register("from")}>
            {airports.map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} ({a.code})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={swap}
            aria-label="Swap departure and destination"
            className="absolute -right-[19px] top-[2.15rem] z-10 hidden size-7 place-items-center rounded-full border border-brand-200 bg-white text-brand-600 shadow transition hover:bg-brand-50 lg:grid"
          >
            <ArrowLeftRight className="size-3.5" aria-hidden />
          </button>
        </Field>
        <Field label="To" error={errors.to?.message}>
          <select className="field" aria-invalid={!!errors.to} {...register("to")}>
            {airports.map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} ({a.code})
              </option>
            ))}
          </select>
        </Field>
        <Field label="Departure" error={errors.departDate?.message}>
          <input
            type="date"
            className="field"
            min={todayISO()}
            aria-invalid={!!errors.departDate}
            suppressHydrationWarning
            {...register("departDate")}
          />
        </Field>
        <Field label="Return" error={errors.returnDate?.message}>
          <input
            type="date"
            className="field"
            min={todayISO()}
            disabled={tripType === "oneway"}
            aria-invalid={!!errors.returnDate}
            suppressHydrationWarning
            {...register("returnDate")}
          />
        </Field>
        <Field label="Trip type" error={errors.tripType?.message}>
          <select className="field" {...register("tripType")}>
            <option value="round">Round trip</option>
            <option value="oneway">One way</option>
          </select>
        </Field>
        <Field label="Passengers" error={errors.passengers?.message}>
          <select className="field" aria-invalid={!!errors.passengers} {...register("passengers")}>
            {travellersOptions(9)}
          </select>
        </Field>
        <Field label="Cabin class" error={errors.cabin?.message}>
          <select className="field" {...register("cabin")}>
            {cabinClasses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <div className="flex items-end">
          <button type="submit" className="btn btn-gold w-full">
            <Search className="size-4" aria-hidden />
            Search flights
          </button>
        </div>
      </div>
      <p className="field-hint mt-3">
        Demo search — indicative fares in Naira. No payment is taken until our team confirms your
        booking.
      </p>
    </form>
  );
}

/* ---------------- Tours ---------------- */

function TourSearchForm({
  onDraft,
  prefill,
}: {
  onDraft: (draft: BookingDraft) => void;
  prefill: Prefill;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TourSearchValues>({
    resolver: zodResolver(tourSearchSchema),
    mode: "onTouched",
    defaultValues: { tourId: "tour-dubai", date: addDaysISO(30), travellers: "2" },
  });

  useEffect(() => {
    if (prefill?.tab === "tours" && prefill.tourId) {
      setValue("tourId", prefill.tourId, { shouldValidate: true });
    }
  }, [prefill, setValue]);

  const tour = tours.find((t) => t.id === watch("tourId"));

  function onSubmit(values: TourSearchValues) {
    const selected = tours.find((t) => t.id === values.tourId);
    if (!selected) return;
    const travellers = Number(values.travellers);
    onDraft({
      type: "tour",
      title: `${selected.title} · ${selected.days} days`,
      subtitle: `${travellers} traveller${travellers === 1 ? "" : "s"}`,
      travelDate: values.date,
      travellers,
      amount: selected.price * travellers,
      details: [
        { label: "Tour", value: selected.title },
        { label: "Duration", value: `${selected.days} days` },
        { label: "Start date", value: formatDate(values.date) },
        { label: "Travellers", value: values.travellers },
        { label: "Price per person", value: formatNaira(selected.price) },
        { label: "Highlights", value: selected.highlights.join(" · ") },
      ],
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_0.9fr_auto]">
        <Field label="Choose a tour" error={errors.tourId?.message} className="sm:col-span-2 lg:col-span-1">
          <select className="field" aria-invalid={!!errors.tourId} {...register("tourId")}>
            {tours.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} · {t.days} days — {formatNaira(t.price)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Start date" error={errors.date?.message}>
          <input
            type="date"
            className="field"
            min={todayISO()}
            aria-invalid={!!errors.date}
            suppressHydrationWarning
            {...register("date")}
          />
        </Field>
        <Field label="Travellers" error={errors.travellers?.message}>
          <select className="field" aria-invalid={!!errors.travellers} {...register("travellers")}>
            {travellersOptions(12)}
          </select>
        </Field>
        <button type="submit" className="btn btn-gold sm:col-span-2 lg:col-span-1">
          Book this tour
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      {tour ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {tour.highlights.map((h) => (
            <span
              key={h}
              className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[0.72rem] font-bold text-brand-700"
            >
              {h}
            </span>
          ))}
          <span className="text-[0.75rem] font-bold text-ink-700/70">
            {formatNaira(tour.price)} per person
          </span>
        </div>
      ) : null}
    </form>
  );
}

/* ---------------- Visa ---------------- */

function VisaRequestForm({
  onDraft,
  prefill,
}: {
  onDraft: (draft: BookingDraft) => void;
  prefill: Prefill;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<VisaRequestValues>({
    resolver: zodResolver(visaRequestSchema),
    mode: "onTouched",
    defaultValues: {
      country: "United Arab Emirates",
      visaType: "Tourist",
      nationality: "Nigerian",
      travelDate: addDaysISO(45),
      applicants: "1",
    },
  });

  useEffect(() => {
    if (prefill?.tab === "visa" && prefill.country) {
      setValue("country", prefill.country, { shouldValidate: true });
    }
  }, [prefill, setValue]);

  const visaType = watch("visaType");
  const fee = visaServiceFees[visaType] ?? visaServiceFees.Tourist;

  function onSubmit(values: VisaRequestValues) {
    const applicants = Number(values.applicants);
    const serviceFee = visaServiceFees[values.visaType];
    onDraft({
      type: "visa",
      title: `${values.country} · ${values.visaType} visa`,
      subtitle: `${applicants} applicant${applicants === 1 ? "" : "s"}`,
      travelDate: values.travelDate,
      travellers: applicants,
      amount: serviceFee * applicants,
      details: [
        { label: "Country", value: values.country },
        { label: "Visa type", value: values.visaType },
        { label: "Nationality", value: values.nationality },
        { label: "Travel date", value: formatDate(values.travelDate) },
        { label: "Applicants", value: values.applicants },
        { label: "Service fee", value: `${formatNaira(serviceFee)} × ${applicants}` },
        { label: "Note", value: "Embassy fees are quoted separately before submission." },
      ],
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Destination country" error={errors.country?.message}>
          <select className="field" aria-invalid={!!errors.country} {...register("country")}>
            {visaCountries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Visa type" error={errors.visaType?.message}>
          <select className="field" {...register("visaType")}>
            {visaTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Nationality" error={errors.nationality?.message}>
          <select className="field" {...register("nationality")}>
            <option>Nigerian</option>
            <option>Ghanaian</option>
            <option>Beninese</option>
            <option>Cameroonian</option>
            <option>Other</option>
          </select>
        </Field>
        <Field label="Intended travel date" error={errors.travelDate?.message}>
          <input
            type="date"
            className="field"
            min={todayISO()}
            aria-invalid={!!errors.travelDate}
            suppressHydrationWarning
            {...register("travelDate")}
          />
        </Field>
        <Field label="Applicants" error={errors.applicants?.message}>
          <select className="field" aria-invalid={!!errors.applicants} {...register("applicants")}>
            {travellersOptions(9)}
          </select>
        </Field>
        <div className="flex items-end">
          <button type="submit" className="btn btn-gold w-full">
            <Stamp className="size-4" aria-hidden />
            Request assistance
          </button>
        </div>
      </div>
      <p className="field-hint mt-3">
        Our service fee for {visaType.toLowerCase()} visas is {formatNaira(fee)} per applicant —
        embassy fees are quoted separately. We review every document before submission.
      </p>
    </form>
  );
}

/* ---------------- Packages ---------------- */

function PackageSearchForm({
  onDraft,
  prefill,
}: {
  onDraft: (draft: BookingDraft) => void;
  prefill: Prefill;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PackageSearchValues>({
    resolver: zodResolver(packageSearchSchema),
    mode: "onTouched",
    defaultValues: {
      packageId: "pkg-umrah",
      startDate: addDaysISO(45),
      travellers: "2",
      roomType: "Standard",
    },
  });

  useEffect(() => {
    if (prefill?.tab === "packages" && prefill.packageId) {
      setValue("packageId", prefill.packageId, { shouldValidate: true });
    }
  }, [prefill, setValue]);

  const pkg = packages.find((p) => p.id === watch("packageId"));
  const roomType = watch("roomType");
  const perPerson = pkg ? Math.round(pkg.price * (roomMultipliers[roomType] ?? 1)) : 0;

  function onSubmit(values: PackageSearchValues) {
    const selected = packages.find((p) => p.id === values.packageId);
    if (!selected) return;
    const travellers = Number(values.travellers);
    const multiplier = roomMultipliers[values.roomType];
    const pricePerPerson = Math.round(selected.price * multiplier);
    onDraft({
      type: "package",
      title: selected.title,
      subtitle: `${travellers} traveller${travellers === 1 ? "" : "s"} · ${values.roomType} room`,
      travelDate: values.startDate,
      travellers,
      amount: pricePerPerson * travellers,
      details: [
        { label: "Package", value: selected.title },
        { label: "Duration", value: selected.duration },
        { label: "Route", value: selected.route },
        { label: "Start date", value: formatDate(values.startDate) },
        { label: "Room type", value: values.roomType },
        { label: "Travellers", value: values.travellers },
        { label: "Price per person", value: formatNaira(pricePerPerson) },
      ],
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.9fr_0.9fr_auto]">
        <Field label="Choose a package" error={errors.packageId?.message} className="sm:col-span-2 lg:col-span-1">
          <select className="field" aria-invalid={!!errors.packageId} {...register("packageId")}>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} — {formatNaira(p.price)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Start date" error={errors.startDate?.message}>
          <input
            type="date"
            className="field"
            min={todayISO()}
            aria-invalid={!!errors.startDate}
            suppressHydrationWarning
            {...register("startDate")}
          />
        </Field>
        <Field label="Travellers" error={errors.travellers?.message}>
          <select className="field" aria-invalid={!!errors.travellers} {...register("travellers")}>
            {travellersOptions(8)}
          </select>
        </Field>
        <Field label="Room type" error={errors.roomType?.message}>
          <select className="field" {...register("roomType")}>
            {roomTypes.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
        <button type="submit" className="btn btn-gold sm:col-span-2 lg:col-span-1">
          Reserve package
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      {pkg ? (
        <p className="field-hint mt-3">
          {pkg.duration} · {pkg.route} · from {formatNaira(perPerson)} per person in a{" "}
          {roomType.toLowerCase()} room. Reserve with a 40% deposit — balance in instalments.
        </p>
      ) : null}
    </form>
  );
}

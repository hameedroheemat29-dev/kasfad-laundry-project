"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarCheck,
  Clock,
  Compass,
  Headset,
  Luggage,
  LogOut,
  Mail,
  Phone,
  Plane,
  Plus,
  Save,
  Stamp,
  Ticket,
  UserRound,
} from "lucide-react";
import { contact, whatsappHref } from "@/lib/site";
import { firstName, formatDate, todayISO } from "@/lib/format";
import { profileSchema, type ProfileValues } from "@/lib/schemas";
import { useApp, type BookingType } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SupportForm } from "../SupportForm";
import { BookingCard } from "./BookingCard";

type Tab = "bookings" | "profile" | "support";
type Filter = "all" | BookingType;

const filterOptions: { id: Filter; label: string; icon?: typeof Plane }[] = [
  { id: "all", label: "All" },
  { id: "flight", label: "Flights", icon: Plane },
  { id: "tour", label: "Tours", icon: Compass },
  { id: "visa", label: "Visas", icon: Stamp },
  { id: "package", label: "Packages", icon: Luggage },
];

export function Dashboard() {
  const { user, bookings, logout, updateProfile } = useApp();
  const [tab, setTab] = useState<Tab>("bookings");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "profile" || hash === "support" || hash === "bookings") setTab(hash);
  }, []);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: { fullName: user?.name ?? "", phone: user?.phone ?? "" },
  });

  const counts = useMemo(() => {
    const today = todayISO();
    return {
      total: bookings.length,
      upcoming: bookings.filter((b) => b.status !== "cancelled" && b.travelDate >= today).length,
      pending: bookings.filter((b) => b.status === "pending").length,
    };
  }, [bookings]);

  const visible = useMemo(
    () => (filter === "all" ? bookings : bookings.filter((b) => b.type === filter)),
    [bookings, filter],
  );

  if (!user) return null;

  const tabs: { id: Tab; label: string; icon: typeof Ticket }[] = [
    { id: "bookings", label: "My bookings", icon: Ticket },
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "support", label: "Support", icon: Headset },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-600">
            My account
          </p>
          <h1 className="mt-1 font-display text-[1.9rem] font-extrabold text-ink-950 sm:text-[2.3rem]">
            Welcome back, {firstName(user.name)} ✈️
          </h1>
          <p className="mt-1 text-[0.85rem] font-semibold text-ink-700/65">{user.email}</p>
        </div>
        <button type="button" onClick={logout} className="btn btn-outline">
          <LogOut className="size-4" aria-hidden />
          Sign out
        </button>
      </div>

      {/* Stats */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Ticket, label: "Total bookings", value: counts.total },
          { icon: CalendarCheck, label: "Upcoming trips", value: counts.upcoming },
          { icon: Clock, label: "Awaiting confirmation", value: counts.pending },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-2xl border border-ink-900/8 bg-white p-5"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-display text-[1.5rem] font-extrabold leading-none text-ink-950">
                {value}
              </p>
              <p className="mt-1 text-[0.75rem] font-bold text-ink-700/60">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-1 rounded-2xl bg-white p-1.5 shadow-[0_15px_40px_-30px_rgba(7,21,39,0.4)]">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[0.84rem] font-bold transition sm:flex-none",
              tab === id ? "bg-ink-900 text-white shadow" : "text-ink-700/75 hover:bg-cream-100",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      {/* ---------- My bookings ---------- */}
      {tab === "bookings" ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map(({ id, label, icon: Icon }) => {
              const count =
                id === "all" ? bookings.length : bookings.filter((b) => b.type === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  aria-pressed={filter === id}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.76rem] font-bold transition",
                    filter === id
                      ? "border-ink-900 bg-ink-900 text-white"
                      : "border-ink-900/12 bg-white text-ink-700/75 hover:border-brand-400 hover:text-brand-700",
                  )}
                >
                  {Icon ? <Icon className="size-3.5" aria-hidden /> : null}
                  {label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-[0.65rem]",
                      filter === id ? "bg-white/20" : "bg-cream-100",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
            <Link href="/#book" className="btn btn-gold btn-sm ml-auto">
              <Plus className="size-4" aria-hidden />
              New booking
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {visible.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-ink-900/15 bg-white p-12 text-center">
                <Plane className="mx-auto size-12 text-brand-300" aria-hidden />
                <h3 className="mt-4 font-display text-lg font-extrabold text-ink-950">
                  {filter === "all" ? "No bookings yet" : `No ${filter} bookings`}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-[0.85rem] text-ink-700/70">
                  Your flights, tours, visa requests and packages will appear here the moment you
                  book them.
                </p>
                <Link href="/#book" className="btn btn-gold mt-6">
                  Book your first trip
                </Link>
              </div>
            ) : (
              visible.map((booking) => <BookingCard key={booking.id} booking={booking} />)
            )}
          </div>
          <p className="field-hint mt-4">
            Demo mode — bookings made in this browser are listed here and stored locally.
          </p>
        </div>
      ) : null}

      {/* ---------- Profile ---------- */}
      {tab === "profile" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={profileForm.handleSubmit((values) =>
              updateProfile({ name: values.fullName, phone: values.phone }),
            )}
            className="rounded-3xl border border-ink-900/8 bg-white p-7"
            noValidate
          >
            <h2 className="font-display text-lg font-extrabold text-ink-950">Personal details</h2>
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="field-label">Full name</span>
                <input
                  type="text"
                  className="field"
                  autoComplete="name"
                  aria-invalid={!!profileForm.formState.errors.fullName}
                  {...profileForm.register("fullName")}
                />
                {profileForm.formState.errors.fullName ? (
                  <span className="field-error block">
                    {profileForm.formState.errors.fullName.message}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="field-label">Phone number</span>
                <input
                  type="tel"
                  className="field"
                  autoComplete="tel"
                  aria-invalid={!!profileForm.formState.errors.phone}
                  {...profileForm.register("phone")}
                />
                {profileForm.formState.errors.phone ? (
                  <span className="field-error block">
                    {profileForm.formState.errors.phone.message}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="field-label">Email address</span>
                <input type="email" className="field" value={user.email} disabled readOnly />
                <span className="field-hint block">
                  Your email is your sign-in ID and can&apos;t be changed in this demo.
                </span>
              </label>
            </div>
            <button type="submit" className="btn btn-brand mt-6">
              <Save className="size-4" aria-hidden />
              Save changes
            </button>
          </form>
          <div className="h-full rounded-3xl bg-ink-950 p-7 text-white">
            <span className="grid size-14 place-items-center rounded-full bg-gold-400 font-display text-lg font-extrabold text-ink-950">
              {user.name
                .split(" ")
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase())
                .join("")}
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold">{user.name}</h3>
            <p className="mt-1 text-[0.82rem] text-brand-100/70">{user.email}</p>
            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-[0.84rem]">
              <div className="flex justify-between gap-3">
                <dt className="text-brand-100/60">Member since</dt>
                <dd className="font-bold">{formatDate(user.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-brand-100/60">Phone</dt>
                <dd className="font-bold">{user.phone}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-brand-100/60">Total bookings</dt>
                <dd className="font-bold">{counts.total}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}

      {/* ---------- Support ---------- */}
      {tab === "support" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-ink-900/8 bg-white p-7">
            <h2 className="font-display text-lg font-extrabold text-ink-950">
              How can we help, {firstName(user.name)}?
            </h2>
            <p className="mt-1.5 text-[0.85rem] text-ink-700/70">
              Ask about a booking, a visa document or a new trip — we reply within 24 hours.
            </p>
            <div className="mt-6">
              <SupportForm defaultTopic="Existing booking support" />
            </div>
          </div>
          <div className="h-full rounded-3xl bg-ink-950 p-7 text-white">
            <Headset className="size-8 text-gold-400" aria-hidden />
            <h3 className="mt-4 font-display text-lg font-extrabold">Direct lines</h3>
            <ul className="mt-5 space-y-4 text-[0.86rem]">
              {contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="flex items-center gap-2.5 font-bold transition hover:text-gold-300"
                  >
                    <Phone className="size-4 text-gold-400" aria-hidden />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="flex items-center gap-2.5 font-bold transition hover:text-gold-300"
                >
                  <Mail className="size-4 text-gold-400" aria-hidden />
                  {contact.supportEmail}
                </a>
              </li>
            </ul>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn mt-7 w-full bg-[#25D366] text-white hover:bg-[#1fbe5b]"
            >
              Chat on WhatsApp
            </a>
            <p className="mt-5 text-[0.78rem] leading-relaxed text-brand-100/60">
              Emergency support for travellers abroad is available 24/7 on the first line.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

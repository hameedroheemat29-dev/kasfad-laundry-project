"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Loader2, Sparkles } from "lucide-react";
import { DEMO_EMAIL, DEMO_PASSWORD, useApp } from "@/lib/store";
import { Footer } from "../Footer";
import { Navbar } from "../Navbar";
import { AuthPanel } from "./AuthPanel";
import { Dashboard } from "./Dashboard";

const memberBenefits = [
  "Track every flight, tour, visa and package in one place",
  "Faster checkout with your details pre-filled",
  "Free cancellation while a booking is pending",
  "Member-only deals and early package access",
];

export function AccountScreen() {
  const { hydrated, user, loginDemo } = useApp();

  return (
    <>
      <Navbar solid />
      <main className="min-h-screen bg-cream-100 pb-20 pt-28 sm:pt-32">
        <div className="shell">
          {!hydrated ? (
            <div className="flex min-h-[50vh] items-center justify-center">
              <Loader2 className="size-8 animate-spin text-brand-500" aria-label="Loading your account" />
            </div>
          ) : user ? (
            <Dashboard />
          ) : (
            <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Promo panel */}
              <div className="relative overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
                <Image
                  src="/images/dest-zanzibar.jpg"
                  alt="A dhow sailboat on turquoise water in Zanzibar"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover opacity-25"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" />
                <div className="relative">
                  <span className="eyebrow border-white/20 bg-white/10 text-gold-300">
                    <Sparkles className="size-3.5" aria-hidden />
                    Members area
                  </span>
                  <h1 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] sm:text-[2.5rem]">
                    Your journeys,
                    <br />
                    all in one place.
                  </h1>
                  <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-brand-100/80">
                    Sign in or create a free account to book faster and manage every trip from one
                    dashboard.
                  </p>
                  <ul className="mt-7 space-y-3">
                    {memberBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-[0.88rem] text-brand-100/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-400" strokeWidth={3} aria-hidden />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-gold-300">
                      Just exploring?
                    </p>
                    <p className="mt-1.5 text-[0.84rem] text-brand-100/85">
                      Open the demo account with sample bookings — no sign-up needed.
                    </p>
                    <p className="mt-3 rounded-xl bg-ink-950/60 px-3.5 py-2.5 font-mono text-[0.75rem] text-brand-100">
                      {DEMO_EMAIL} · {DEMO_PASSWORD}
                    </p>
                    <button type="button" onClick={loginDemo} className="btn btn-gold mt-4 w-full">
                      <Sparkles className="size-4" aria-hidden />
                      Open demo account
                    </button>
                  </div>

                  <p className="mt-6 text-[0.8rem] text-brand-100/60">
                    Prefer to book as a guest?{" "}
                    <Link href="/#book" className="font-bold text-gold-300 hover:text-gold-200">
                      Book a trip now
                    </Link>{" "}
                    — you can create an account later.
                  </p>
                </div>
              </div>

              <AuthPanel />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

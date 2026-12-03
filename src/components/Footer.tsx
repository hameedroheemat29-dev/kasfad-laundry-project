"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { contact, navLinks, site } from "@/lib/site";
import { newsletterSchema } from "@/lib/schemas";
import { useApp } from "@/lib/store";
import { Logo } from "./Logo";

const serviceLinks = [
  { label: "Flight tickets", href: "/#book" },
  { label: "Tour booking", href: "/#book" },
  { label: "Visa services", href: "/#book" },
  { label: "Travel packages", href: "/#packages" },
  { label: "Popular destinations", href: "/#destinations" },
];

export function Footer() {
  const { notify } = useApp();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email");
      return;
    }
    setError(null);
    setEmail("");
    notify("success", "You're on the list!", "Travel deals will land in your inbox.");
  }

  return (
    <footer className="bg-ink-950 text-brand-100/80">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[0.88rem] leading-relaxed">
            {site.name} — your trusted partner for flights, tours, visas and complete travel
            packages from Lagos to the world.
          </p>
          <form onSubmit={subscribe} className="mt-6" noValidate>
            <label htmlFor="newsletter-email" className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-gold-300">
              Get travel deals in your inbox
            </label>
            <div className="mt-2 flex max-w-sm gap-2">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-gold-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-ink-950 transition hover:bg-gold-300"
              >
                <Send className="size-4" aria-hidden />
              </button>
            </div>
            {error ? <p className="mt-2 text-[0.75rem] font-semibold text-red-300">{error}</p> : null}
          </form>
        </div>

        <nav aria-label="Explore">
          <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-[0.86rem]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-gold-300">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/account" className="transition hover:text-gold-300">
                My account & bookings
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-[0.86rem]">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-gold-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white">
            Contact & support
          </h3>
          <ul className="mt-4 space-y-3 text-[0.86rem]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
              {contact.addressLine}, {contact.city}
            </li>
            {contact.phones.map((phone) => (
              <li key={phone.href} className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-gold-400" aria-hidden />
                <a href={phone.href} className="transition hover:text-gold-300">
                  {phone.display}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
              <a href={`mailto:${contact.email}`} className="transition hover:text-gold-300">
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
              <span>
                Mon–Fri 8:30 AM – 6:00 PM
                <br />
                Sat 9:00 AM – 4:00 PM
              </span>
            </li>
          </ul>
          <Link
            href="/#contact"
            className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-gold-300 transition hover:text-gold-200"
          >
            Customer support
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-[0.72rem] text-brand-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Demo build — contact details are placeholders; bookings & accounts stay in your browser.</p>
        </div>
      </div>
    </footer>
  );
}

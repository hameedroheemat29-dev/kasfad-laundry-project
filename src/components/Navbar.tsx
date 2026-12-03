"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, Mail, Menu, Phone, ShieldCheck, Ticket, UserRound, X } from "lucide-react";
import { contact, navLinks, primaryPhone, site } from "@/lib/site";
import { firstName } from "@/lib/format";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

/**
 * Site header. Transparent over the hero on the landing page, solid everywhere
 * else (pass `solid` on inner pages or when scrolled).
 */
export function Navbar({ solid = false }: { solid?: boolean }) {
  const { user, hydrated } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isSolid = solid || scrolled;
  const linkColor = isSolid
    ? "text-ink-800 hover:text-brand-700"
    : "text-white/85 hover:text-white";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isSolid
            ? "bg-white/95 shadow-[0_10px_35px_-18px_rgba(7,21,39,0.4)] backdrop-blur"
            : "bg-transparent",
        )}
      >
        {/* Contact strip — collapses away on scroll */}
        <div
          className={cn(
            "hidden overflow-hidden bg-ink-950 text-brand-100 transition-all duration-300 sm:block",
            isSolid ? "max-h-0" : "max-h-12",
          )}
        >
          <div className="shell flex items-center justify-between gap-6 py-2 text-[0.72rem] font-medium">
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-gold-400" aria-hidden />
              Licensed travel agency · {contact.city} · {site.tagline}
            </p>
            <div className="flex items-center gap-5">
              <a
                href={primaryPhone.href}
                className="flex items-center gap-1.5 transition hover:text-gold-300"
              >
                <Phone className="size-3.5" aria-hidden />
                {primaryPhone.display}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-1.5 transition hover:text-gold-300"
              >
                <Mail className="size-3.5" aria-hidden />
                {contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="shell flex items-center justify-between gap-4 py-3">
          <Link href="/" aria-label={`${site.shortName} — home`} className="shrink-0">
            <Logo tone={isSolid ? "dark" : "light"} />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn("text-[0.86rem] font-bold transition", linkColor)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/account"
              className={cn(
                "inline-flex items-center gap-1.5 text-[0.86rem] font-bold transition",
                linkColor,
              )}
            >
              <Ticket className="size-4" aria-hidden />
              My bookings
            </Link>
            <Link href="/account" className="btn btn-gold btn-sm">
              <UserRound className="size-4" aria-hidden />
              {hydrated && user ? `Hi, ${firstName(user.name)}` : "Sign in"}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={cn(
              "grid size-10 place-items-center rounded-xl border transition lg:hidden",
              isSolid
                ? "border-ink-900/10 bg-white text-ink-900"
                : "border-white/25 bg-white/10 text-white",
            )}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[min(88vw,22rem)] flex-col bg-ink-950 p-6 transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-xl border border-white/15 text-white"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg font-bold text-white/90 transition hover:bg-white/5 hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-3 font-display text-lg font-bold text-white/90 transition hover:bg-white/5 hover:text-gold-300"
            >
              <Ticket className="size-5" aria-hidden />
              My bookings
            </Link>
          </nav>

          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="btn btn-gold mt-6 w-full"
          >
            <UserRound className="size-4" aria-hidden />
            {hydrated && user ? `Hi, ${firstName(user.name)}` : "Sign in / Create account"}
          </Link>

          <div className="mt-auto space-y-2 border-t border-white/10 pt-5 text-[0.8rem] text-brand-100/75">
            <p className="flex items-center gap-2">
              <Phone className="size-4 text-gold-400" aria-hidden />
              {primaryPhone.display}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 text-gold-400" aria-hidden />
              {contact.email}
            </p>
            <p className="flex items-center gap-2">
              <Clock className="size-4 text-gold-400" aria-hidden />
              Mon–Fri 8:30 AM – 6:00 PM · Sat 9 AM – 4 PM
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

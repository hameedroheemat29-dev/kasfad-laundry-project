"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CreditCard, Menu, MessageCircle, Phone, Sparkles, X } from "lucide-react";
import { contact, navLinks, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  return (
    <>
      <div className="hidden bg-ink-900 text-brand-100 sm:block">
        <div className="shell flex items-center justify-between gap-6 py-2 text-[0.72rem] font-medium">
          <p className="flex items-center gap-2">
            <Sparkles className="size-3.5 text-brand-300" aria-hidden />
            Pickup & delivery across Lagos, 7 days a week · Express same-day available
          </p>
          <div className="flex items-center gap-4">
            {contact.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Phone className="size-3" aria-hidden />
                {phone.display}
              </a>
            ))}
            <span aria-hidden className="h-3 w-px bg-white/20" />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <MessageCircle className="size-3" aria-hidden />
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-ink-900/10 bg-white/85 shadow-[0_10px_40px_-24px_rgba(6,30,42,0.5)] backdrop-blur-xl"
            : "border-transparent bg-cream-50/60 backdrop-blur-sm",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-2.5 py-2 text-[0.82rem] font-semibold text-ink-800/80 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-ink-900/10 bg-white px-4 py-2.5 text-sm font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-700 xl:inline-flex"
            >
              <MessageCircle className="size-4 text-brand-600" aria-hidden />
              Message us on WhatsApp
            </a>
            <a
              href="#booking"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-ink-900/15 transition hover:bg-ink-800"
            >
              Book a pickup
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink-900/10 bg-white text-ink-900 transition hover:border-brand-300 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "overflow-hidden border-t border-ink-900/5 bg-white transition-[max-height,opacity] duration-300 lg:hidden",
            open ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <nav aria-label="Mobile" className="shell flex flex-col gap-1 py-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-[0.95rem] font-semibold text-ink-900 transition hover:bg-brand-50"
              >
                {link.label}
                <ArrowRight className="size-4 text-brand-500" aria-hidden />
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 rounded-2xl bg-brand-50 p-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-ink-900"
              >
                <MessageCircle className="size-4 text-brand-600" aria-hidden />
                Message us on WhatsApp
              </a>
              {contact.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-2 text-[0.82rem] font-semibold text-ink-800/85"
                >
                  <Phone className="size-4 text-brand-600" aria-hidden />
                  {phone.display}
                </a>
              ))}
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-ink-700/80">
                <CreditCard className="size-4 text-brand-600" aria-hidden />
                Moniepoint transfer · {contact.payment.accountNumber}
              </p>
            </div>
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white"
            >
              Book a pickup
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

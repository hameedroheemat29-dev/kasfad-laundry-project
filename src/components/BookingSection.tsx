import { ArrowUpRight, Check, Clock, CreditCard, MessageCircle, Phone } from "lucide-react";
import { contact, whatsappHref } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { Reveal } from "./Reveal";

const perks = [
  "Pickup & delivery from ₦1,000",
  "Live updates on WhatsApp",
  "Pay on delivery — cash or Moniepoint transfer",
  "Care guarantee on every item",
];

export function BookingSection() {
  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f9fa_100%)] py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 rounded-full bg-brand-100/50 blur-[120px]"
      />
      <div className="shell relative grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-900 p-6 text-white sm:p-8 lg:sticky lg:top-28">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-brand-500/25 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pressing-service.jpg"
                alt="A Kasfad specialist steam pressing a crisp white shirt"
                width={1408}
                height={768}
                loading="lazy"
                decoding="async"
                className="h-36 w-full object-cover sm:h-44"
              />
            </div>

            <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-200">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-300" />
              Book a pickup
            </span>

            <h2 className="mt-4 font-display text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[2.2rem]">
              Two minutes now.
              <br />
              <span className="text-brand-300">A whole weekend back.</span>
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-brand-100/70">
              Tell us what needs cleaning and when we should come. We&apos;ll confirm your pickup
              window by call or WhatsApp.
            </p>

            <ul className="mt-6 space-y-2.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-[0.86rem] text-brand-100/85">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/25 text-brand-200">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-200/80">
                Rather speak to someone?
              </p>
              <div className="mt-3 space-y-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-sm font-bold text-white transition hover:text-brand-200"
                >
                  <MessageCircle className="size-4 text-brand-300" aria-hidden />
                  Message us on WhatsApp
                  <ArrowUpRight className="size-3.5 text-brand-300" aria-hidden />
                </a>
                {contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center gap-2.5 text-sm font-semibold text-brand-100/85 transition hover:text-brand-200"
                  >
                    <Phone className="size-4 text-brand-300" aria-hidden />
                    {phone.display}
                  </a>
                ))}
                <p className="flex items-center gap-2.5 text-sm font-semibold text-brand-100/85">
                  <CreditCard className="size-4 text-brand-300" aria-hidden />
                  {contact.payment.bank} · {contact.payment.accountNumber}
                </p>
                <p className="pl-[1.6rem] text-[0.72rem] font-medium text-brand-100/50">
                  {contact.payment.accountName} — pay by transfer or on delivery
                </p>
              </div>
              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <p className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-brand-200/70">
                  <Clock className="size-3.5" aria-hidden />
                  Opening hours
                </p>
                <p className="mt-1 text-[0.72rem] font-medium leading-relaxed text-brand-100/60">
                  Mon – Fri 7am – 8pm · Sat 8am – 7pm · Sun 10am – 4pm
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}

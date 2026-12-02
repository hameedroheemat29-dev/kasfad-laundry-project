"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { contact, faqs, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-700">
            <span aria-hidden className="size-1.5 rounded-full bg-brand-500" />
            FAQ
          </span>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink-950 sm:text-[2.4rem]">
            Questions, answered before you ask.
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-700/80">
            Still unsure about something? We&apos;d rather you ask than guess — a quick message is
            all it takes.
          </p>
          <div className="mt-7 space-y-2.5 rounded-2xl border border-ink-900/8 bg-white p-5">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-600/70">
              Talk to a human
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-700"
            >
              Message us on WhatsApp
            </a>
            <p className="text-[0.72rem] font-medium leading-relaxed text-ink-700/60">
              WhatsApp opens with your message already written — just press send.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {contact.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-sm font-bold text-ink-900 transition hover:text-brand-700"
                >
                  {phone.display}
                </a>
              ))}
              <span className="text-[0.72rem] font-medium text-ink-700/50">call us</span>
            </div>
            <div className="rounded-xl border border-ink-900/8 bg-brand-50/60 px-3.5 py-2.5">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-600/60">
                Pay by transfer
              </p>
              <p className="mt-1 text-[0.78rem] font-semibold text-ink-900">
                {contact.payment.bank} · {contact.payment.accountNumber}
              </p>
              <p className="text-[0.72rem] font-medium text-ink-700/65">
                {contact.payment.accountName}
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-ink-900/8 border-y border-ink-900/8">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition"
                  >
                    <span
                      className={cn(
                        "font-display text-[1.02rem] font-bold transition",
                        isOpen ? "text-brand-700" : "text-ink-950",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full border transition duration-300",
                        isOpen
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-ink-900/15 bg-white text-ink-800",
                      )}
                    >
                      {isOpen ? (
                        <Minus className="size-4" aria-hidden />
                      ) : (
                        <Plus className="size-4" aria-hidden />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  className={cn(
                    "grid overflow-hidden transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pr-12 text-[0.92rem] leading-relaxed text-ink-700/80">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

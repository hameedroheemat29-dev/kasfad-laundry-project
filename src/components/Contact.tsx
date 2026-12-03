"use client";

import { Clock, Headset, Mail, MapPin, Phone } from "lucide-react";
import { contact, whatsappHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SupportForm } from "./SupportForm";

export function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Contact & customer support"
          title="Talk to a real travel expert."
          description="Questions about a fare, a visa document or an existing booking? Reach us any way you like — we're here before, during and after your trip."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl bg-ink-950 p-8 text-white">
              <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-ink-950">
                <Headset className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-[1.35rem] font-extrabold">
                We&apos;re always within reach
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-brand-100/75">
                Average response time: under 2 hours during work hours. Emergency support for
                travellers abroad is available 24/7.
              </p>

              <ul className="mt-7 space-y-5 text-[0.88rem]">
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden />
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand-100/50">
                      Call us
                    </p>
                    {contact.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="block font-bold text-white transition hover:text-gold-300"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden />
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand-100/50">
                      Email us
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block font-bold text-white transition hover:text-gold-300"
                    >
                      {contact.email}
                    </a>
                    <a
                      href={`mailto:${contact.supportEmail}`}
                      className="block font-bold text-white transition hover:text-gold-300"
                    >
                      {contact.supportEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden />
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand-100/50">
                      Visit our office
                    </p>
                    <p className="font-bold text-white">
                      {contact.addressLine}, {contact.city}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden />
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand-100/50">
                      Office hours
                    </p>
                    {contact.hours.map((entry) => (
                      <p key={entry.day} className="text-[0.84rem] text-brand-100/85">
                        <span className="font-bold text-white">{entry.day}:</span> {entry.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn mt-8 w-full bg-[#25D366] text-white hover:bg-[#1fbe5b]"
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                  <path d="M17.6 6.3A7.8 7.8 0 0 0 12.1 4a7.9 7.9 0 0 0-6.8 11.9L4 20.1l4.3-1.3a7.9 7.9 0 0 0 11-7.1 7.8 7.8 0 0 0-1.7-5.4Zm-5.5 12a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.5.7.7-2.4-.2-.3a6.6 6.6 0 1 1 5.6 3Zm3.6-4.9c-.2-.1-1.2-.6-1.4-.6-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.3.2-.4.1a5.4 5.4 0 0 1-2.7-2.4c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.6-1.4c-.2-.4-.3-.3-.5-.3h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.6 1.9.5 2.3.4a2.5 2.5 0 0 0 1.6-1.2 2 2 0 0 0 .2-1.2c-.1-.1-.2-.2-.4-.3Z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-3xl border border-ink-900/8 bg-cream-50 p-8">
              <h3 className="font-display text-[1.15rem] font-extrabold text-ink-950">
                Send us a message
              </h3>
              <p className="mt-1.5 text-[0.85rem] text-ink-700/70">
                Fill the form and a travel consultant will get back to you.
              </p>
              <div className="mt-6">
                <SupportForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

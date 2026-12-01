import Image from "next/image";
import { ArrowRight, Clock3, MapPin, ShieldCheck, Truck } from "lucide-react";
import { steps, whatsappHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="shell grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-[28rem] lg:max-w-none">
            <div
              aria-hidden
              className="absolute -left-4 -top-4 hidden size-24 rounded-2xl bg-brand-100/80 lg:block"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(6,30,42,0.6)]">
              <Image
                src="/images/pickup-delivery.jpg"
                alt="A Kasfad rider collecting a laundry bag from a customer's doorstep in Port Harcourt"
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md">
                <p className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-200">
                  <Truck className="size-3.5" aria-hidden />
                  Pickup & delivery
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  Doorstep collection across Port Harcourt — 7 days a week.
                </p>
              </div>
            </div>

            <div className="absolute -right-3 top-8 hidden rounded-2xl bg-white p-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-900/5 sm:block lg:-right-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-600/70">
                Average pickup
              </p>
              <p className="mt-1 flex items-baseline gap-1 font-display text-2xl font-extrabold text-ink-950">
                45<span className="text-sm font-bold">min</span>
              </p>
              <p className="mt-1 flex items-center gap-1 text-[0.68rem] font-semibold text-emerald-600">
                <Clock3 className="size-3" aria-hidden />
                on-time, every time
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title={
                <>
                  From your hamper to your wardrobe in{" "}
                  <span className="text-brand-600">four easy steps</span>.
                </>
              }
              description="No queues, no ironing board, no weekend lost to laundry. Book once and we handle the rest."
            />
          </Reveal>

          <ol className="relative mt-10 space-y-6">
            <span
              aria-hidden
              className="absolute left-[1.35rem] top-3 bottom-8 w-px border-l border-dashed border-brand-300/70"
            />
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <li className="relative flex gap-5">
                  <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-white font-display text-sm font-extrabold text-brand-700 ring-1 ring-brand-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-lg font-bold text-ink-950">{step.title}</h3>
                    <p className="mt-1 max-w-md text-[0.92rem] leading-relaxed text-ink-700/80">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={160}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-cream-100 px-5 py-4 text-[0.78rem] font-semibold text-ink-700">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand-600" aria-hidden />
                Care guarantee
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-brand-600" aria-hidden />
                GRA Phase 2 studio
              </span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 text-brand-700 transition hover:gap-2.5"
              >
                Chat with us on WhatsApp
                <ArrowRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

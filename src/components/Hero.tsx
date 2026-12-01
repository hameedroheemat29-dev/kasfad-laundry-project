import Image from "next/image";
import { ArrowRight, Check, Clock, MapPin, Sparkles, Star } from "lucide-react";
import { site, stats } from "@/lib/site";
import { Reveal } from "./Reveal";

const promises = [
  "Free pickup on 10kg+",
  "24-hour express option",
  "Pay on delivery",
];

const marqueeItems = [
  "Wash & Fold",
  "Dry Cleaning",
  "Ironing & Pressing",
  "Duvets & Bedding",
  "Sneakers & Bags",
  "Corporate Laundry",
  "Curtains & Drapes",
  "Stain Removal",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#eefafc_0%,#f6fcfd_45%,#fbfdfd_100%)] pb-0 pt-10 lg:pt-14"
    >
      {/* soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 size-[34rem] rounded-full bg-brand-200/40 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-10 size-[28rem] rounded-full bg-brand-100/70 blur-[100px]"
      />

      <div className="shell relative">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-20">
          {/* Copy */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <Sparkles className="size-3.5" aria-hidden />
                Port Harcourt&apos;s laundry specialists
              </span>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-6 font-display text-[2.5rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-ink-950 sm:text-6xl xl:text-[4.1rem]">
                Laundry day,
                <br />
                <span className="text-brand-600 decoration-brand-300 decoration-[0.1em] underline-offset-[0.16em] sm:decoration-[0.09em] [text-decoration-skip-ink:none] underline">
                  handled with care.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-700/85 sm:text-lg">
                We pick up your laundry, treat every fabric the way it deserves, and bring it
                back folded, pressed and beautifully fresh — right to your door in Port Harcourt.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#booking"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  Book a free pickup
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/12 bg-white/80 px-7 py-4 text-sm font-bold text-ink-900 backdrop-blur transition hover:border-brand-300 hover:text-brand-700"
                >
                  Explore our services
                </a>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {promises.map((promise) => (
                  <li
                    key={promise}
                    className="flex items-center gap-2 text-[0.82rem] font-semibold text-ink-700"
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {promise}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink-900/8 pt-6 text-[0.78rem] font-medium text-ink-700/80">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Open now
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5 text-brand-600" aria-hidden />
                  Mon – Fri, 7:00 AM – 8:00 PM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-brand-600" aria-hidden />
                  Serving all of Port Harcourt
                </span>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <Reveal delay={140} className="relative">
            <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
              <div
                aria-hidden
                className="absolute -right-6 -top-6 hidden size-32 rounded-full border border-dashed border-brand-400/50 sm:block"
              />
              <div
                aria-hidden
                className="absolute -bottom-5 -left-5 size-28 rounded-full bg-brand-200/50 blur-xl"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 shadow-[0_40px_80px_-40px_rgba(6,30,42,0.55)] sm:aspect-square lg:aspect-[4/5]">
                <Image
                  src="/images/hero-laundry.jpg"
                  alt="A Kasfad laundry attendant folding freshly cleaned towels at our Port Harcourt studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-ink-950/0 to-ink-950/0" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/12 p-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-full bg-white/90 text-brand-700">
                      <Sparkles className="size-4" aria-hidden />
                    </span>
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Studio quality
                      </p>
                      <p className="text-sm font-bold text-white">Cleaned, pressed, QC-checked</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* floating: pickup confirmed */}
              <div className="absolute -left-3 top-10 hidden items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-xl shadow-ink-900/10 ring-1 ring-ink-900/5 backdrop-blur sm:flex lg:-left-8">
                <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-600/70">
                    Pickup confirmed
                  </p>
                  <p className="text-[0.82rem] font-bold text-ink-900">Today · 8:00 – 10:00 AM</p>
                </div>
              </div>

              {/* floating: rating */}
              <div className="absolute -right-2 bottom-24 rounded-2xl bg-white p-4 shadow-xl shadow-ink-900/10 ring-1 ring-ink-900/5 sm:-right-6">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-1.5 font-display text-2xl font-extrabold leading-none text-ink-950">
                  4.9
                  <span className="ml-0.5 text-sm font-semibold text-ink-600/70">/5</span>
                </p>
                <p className="mt-1 text-[0.68rem] font-semibold text-ink-600/80">
                  320+ happy homes
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* stats band */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-900 p-1.5 shadow-[0_30px_60px_-30px_rgba(6,30,42,0.6)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-brand-500/25 blur-3xl"
            />
            <dl className="relative grid grid-cols-2 gap-px overflow-hidden rounded-[1.4rem] bg-white/10 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-ink-900 px-5 py-6 text-center sm:py-7">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-extrabold text-white sm:text-[1.8rem]">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[0.63rem] font-bold uppercase tracking-[0.16em] text-brand-300">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <Marquee />
    </section>
  );
}

function Marquee() {
  return (
    <div className="relative mt-12 overflow-hidden border-y border-ink-900/8 bg-white py-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent"
      />
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-8 text-[0.74rem] font-bold uppercase tracking-[0.22em] text-ink-700/60"
          >
            {item}
            <span aria-hidden className="size-1.5 rounded-full bg-brand-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

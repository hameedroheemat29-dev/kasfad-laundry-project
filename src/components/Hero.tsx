import { ArrowRight, Check, Clock, MapPin, Sparkles } from "lucide-react";
import { site, stats } from "@/lib/site";
import { Reveal } from "./Reveal";

const promises = [
  "Wash & iron from ₦500",
  "Express fast-track option",
  "Pay on delivery",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#eefafc_0%,#eefafc_58%,#fbfdfd_100%)] pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pt-0"
    >
      {/* Hero stage: headline & CTAs alongside/above the real laundry room photo */}
      <div className="relative lg:pb-20 lg:pt-14 2xl:pb-28 2xl:pt-20">
        {/* Desktop background (lg+): anchored right so the machine, towels and Kasfad basket stay complete */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 hidden lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-laundry-day-branded.jpg?v=2"
            alt=""
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[100%_62%]"
          />
        </div>

        {/* Desktop brand wash (lg+): crisp copy on the left, full laundry scene visible on the right */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 hidden lg:block lg:bg-[linear-gradient(96deg,rgba(238,250,252,0.98)_0%,rgba(240,251,252,0.90)_34%,rgba(244,252,252,0.34)_56%,rgba(252,254,254,0.03)_72%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-20 bg-gradient-to-b from-transparent to-[#fbfdfd]/90 lg:block"
        />

        <div className="shell relative">
          {/* Copy */}
          <div className="max-w-xl lg:max-w-[31rem] xl:max-w-[34rem]">
            <Reveal>
              <span className="eyebrow">
                <Sparkles className="size-3.5" aria-hidden />
                Lagos&apos; laundry specialists
              </span>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-5 font-display text-[1.95rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950 sm:mt-6 sm:text-5xl xl:text-[4.1rem]">
                Laundry day,
                <br />
                <span className="text-brand-600">handled with care.</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-700/85 sm:text-lg">
                We pick up your laundry, treat every fabric the way it deserves, and bring it
                back folded, pressed and beautifully fresh — right to your door in Lagos.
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
                  <span className="inline-flex size-2 rounded-full bg-emerald-500" />
                  Open now
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5 text-brand-600" aria-hidden />
                  Mon – Fri, 7:00 AM – 8:00 PM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-brand-600" aria-hidden />
                  Serving all of Lagos
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mobile & tablet (< lg): full uncropped background scene blended cleanly below the copy */}
        <div aria-hidden className="relative mt-3 sm:mt-4 lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-laundry-day-branded.jpg?v=2"
            alt=""
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#eefafc] via-[#eefafc]/60 to-transparent sm:h-16" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#fbfdfd] to-transparent sm:h-14" />
        </div>
      </div>

      {/* stats band */}
      <div className="shell relative -mt-3 sm:-mt-5 lg:-mt-10">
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
    </section>
  );
}

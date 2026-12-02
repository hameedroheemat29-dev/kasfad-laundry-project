import { ArrowRight, Check, Info, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Wash Only",
    price: "₦200",
    unit: "/ item · from",
    blurb: "Everyday wear washed, dried and folded, ready for the wardrobe.",
    features: [
      "Machine washed, colour-sorted",
      "Skin-friendly, eco detergents",
      "Folded and bagged",
      "24-hour standard turnaround",
      "Pickup & delivery from ₦1,000",
    ],
    cta: "Start with wash only",
    featured: false,
  },
  {
    name: "Wash & Iron",
    price: "₦500",
    unit: "/ item · from",
    blurb: "Our most requested service — washed properly, then steam pressed.",
    features: [
      "Washed, pressed and hung",
      "Crease, collar and cuff finish",
      "24-hour standard turnaround",
      "Express same-day service (+50%)",
      "Stain treatment on request",
      "Care guarantee on every item",
    ],
    cta: "Book wash & iron",
    featured: true,
  },
  {
    name: "Iron Only",
    price: "₦300",
    unit: "/ item · from",
    blurb: "Already clean? We handle the pressing, so you look sharp.",
    features: [
      "Steam pressed on hangers",
      "Crisp collars and pleats",
      "24-hour turnaround",
      "Same-day option available",
      "Re-press if we miss a crease",
    ],
    cta: "Book ironing only",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f3f9fa_0%,#ffffff_100%)] py-20 sm:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Simple pricing"
            title={
              <>
                Clear rates. <span className="text-brand-600">No surprise fees.</span>
              </>
            }
            description="Pick the care level that fits your week. Every option includes quality checks, and pickup or delivery from ₦1,000."
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[1.75rem] p-7 transition duration-300 sm:p-8",
                  plan.featured
                    ? "bg-ink-900 text-white shadow-[0_40px_80px_-40px_rgba(6,30,42,0.75)] lg:-translate-y-3"
                    : "border border-ink-900/8 bg-white text-ink-900 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_30px_60px_-45px_rgba(6,30,42,0.45)]",
                )}
              >
                {plan.featured ? (
                  <>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-14 -top-16 size-48 rounded-full bg-brand-500/25 blur-3xl"
                    />
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-brand-500 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-white">
                      <Sparkles className="size-3" aria-hidden />
                      Most popular
                    </span>
                  </>
                ) : null}

                <h3
                  className={cn(
                    "relative font-display text-lg font-bold",
                    plan.featured ? "text-white" : "text-ink-950",
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "relative mt-2 text-[0.86rem] leading-relaxed",
                    plan.featured ? "text-brand-100/70" : "text-ink-700/75",
                  )}
                >
                  {plan.blurb}
                </p>

                <div className="relative mt-6 flex items-baseline gap-1.5">
                  <span
                    className={cn(
                      "font-display text-[2.4rem] font-extrabold leading-none tracking-tight",
                      plan.featured ? "text-white" : "text-ink-950",
                    )}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm font-semibold",
                      plan.featured ? "text-brand-200/80" : "text-ink-700/60",
                    )}
                  >
                    {plan.unit}
                  </span>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full",
                          plan.featured ? "bg-brand-500/25 text-brand-200" : "bg-brand-100 text-brand-700",
                        )}
                      >
                        <Check className="size-3" strokeWidth={3.5} aria-hidden />
                      </span>
                      <span
                        className={cn(
                          "text-[0.87rem] leading-snug",
                          plan.featured ? "text-brand-100/85" : "text-ink-700/85",
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#booking"
                  className={cn(
                    "relative mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition",
                    plan.featured
                      ? "bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-400"
                      : "bg-ink-900 text-white hover:bg-ink-800",
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-4">
            <p className="flex items-start justify-center gap-2 text-center text-[0.8rem] leading-relaxed text-ink-700/70">
              <Info className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
              These are starting prices per item. Shirts, native wear, suits, bedding and household
              items each have their own rate — the final bill is confirmed when we count your items.
            </p>
            <a
              href="#price-list"
              className="group inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-sm transition hover:border-brand-400 hover:bg-brand-50"
            >
              See the full item-by-item price list
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

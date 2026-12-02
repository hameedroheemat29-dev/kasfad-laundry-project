import { ArrowRight, Check, ClipboardCheck } from "lucide-react";
import { standard } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * What "handled with care" actually means, step by step. This is the section
 * the why-us CTA ("Experience the Kasfad standard") lands on, and the strip at
 * the bottom sends people straight into the booking form.
 */
export function KasfadStandard() {
  return (
    <section
      id="standard"
      className="relative scroll-mt-24 border-y border-ink-900/8 bg-cream-100/70 py-16 sm:py-20"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The Kasfad standard"
            title={
              <>
                Every load, the same <span className="text-brand-600">five checks.</span>
              </>
            }
            description="No load skips a step. This is the routine your laundry goes through from the moment we collect it to the moment it is back in your wardrobe."
          />
        </Reveal>

        <Reveal delay={80}>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-5">
            {standard.map((item) => (
              <li key={item.step} className="flex flex-col bg-white p-5 sm:p-6">
                <span className="font-display text-[0.7rem] font-extrabold tracking-[0.22em] text-brand-600">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-[0.98rem] font-bold leading-snug text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-700/75">{item.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink-900 px-6 py-5 sm:flex-row sm:items-center">
            <p className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-brand-100/75">
              <ClipboardCheck className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
              <span>
                <span className="font-semibold text-white">Your booking reference follows the load</span>{" "}
                — quote it and we can tell you exactly where your clothes are.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#booking"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-[0.82rem] font-bold text-white transition hover:bg-brand-400"
              >
                Book a pickup
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-3 text-[0.82rem] font-semibold text-brand-100/85 transition hover:border-brand-300 hover:text-white"
              >
                <Check className="size-3.5" aria-hidden />
                See the rates
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

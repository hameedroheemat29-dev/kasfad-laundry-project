import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section id="reviews" className="bg-cream-100 py-20 sm:py-24">
      <div className="shell">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Customer reviews"
              title={
                <>
                  Trusted by <span className="text-brand-600">4,800+</span> homes and businesses.
                </>
              }
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="flex items-center gap-4 rounded-2xl border border-ink-900/8 bg-white px-5 py-4 shadow-sm">
              <div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-1.5 text-[0.75rem] font-semibold text-ink-700/70">
                  4.9 average · 320+ reviews
                </p>
              </div>
              <div className="border-l border-ink-900/10 pl-4 text-center">
                <p className="font-display text-2xl font-extrabold leading-none text-ink-950">98%</p>
                <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-brand-700">
                  on time
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 90}>
              <figure className="relative flex h-full flex-col rounded-[1.6rem] border border-ink-900/8 bg-white p-7 shadow-[0_1px_0_rgba(6,30,42,0.03)]">
                <Quote
                  className="absolute right-6 top-6 size-8 text-brand-100"
                  aria-hidden
                  fill="currentColor"
                />
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, star) => (
                    <Star key={star} className="size-3.5 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="relative mt-4 flex-1 text-[0.93rem] leading-relaxed text-ink-800/90">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-900/8 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-brand-600 font-display text-xs font-extrabold text-white">
                    {initials(item.name)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-950">{item.name}</p>
                    <p className="text-[0.75rem] font-medium text-ink-700/60">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

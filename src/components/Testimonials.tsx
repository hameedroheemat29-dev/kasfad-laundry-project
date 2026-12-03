import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-cream-100 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Traveller stories"
          title="Trusted by thousands of Nigerian travellers."
          description="Real journeys, real reviews — from Umrah pilgrimages to family holidays and honeymoons."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-ink-900/8 bg-white p-7 shadow-[0_18px_45px_-30px_rgba(7,21,39,0.4)]">
                <Quote className="size-7 text-gold-400" aria-hidden />
                <div className="mt-3 flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-gold-400 text-gold-400" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.92rem] leading-relaxed text-ink-800/90">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-900/8 pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-100 font-display text-[0.85rem] font-extrabold text-brand-700">
                    {testimonial.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-bold text-ink-950">{testimonial.name}</p>
                    <p className="text-[0.75rem] font-semibold text-ink-700/60">{testimonial.role}</p>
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

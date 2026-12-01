import { ArrowRight, Droplets, Layers, ShieldCheck, UserCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  {
    icon: Layers,
    title: "Fabric-first sorting",
    body: "Whites, colours, delicates and denim are washed in separate loads — never one big mixed wash.",
  },
  {
    icon: Droplets,
    title: "Your detergent, your way",
    body: "Baby-safe, sensitive skin or your own favourite brand. Tell us once and we keep it on file.",
  },
  {
    icon: UserCheck,
    title: "Vetted, trained attendants",
    body: "Every cleaner and rider is background-checked, uniformed and trained on garment care labels.",
  },
  {
    icon: ShieldCheck,
    title: "Tracked from pickup to drop-off",
    body: "You get a receipt at collection and updates at wash, press and delivery. Nothing goes missing.",
  },
];

export function WhyKasfad() {
  return (
    <section id="why-kasfad" className="relative bg-white pb-20 pt-4 sm:pb-24">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-12 sm:px-10 sm:py-14 lg:rounded-[2.5rem] lg:px-14 lg:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-brand-500/20 blur-[90px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 right-0 size-80 rounded-full bg-brand-400/15 blur-[100px]"
            />

            <div className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <SectionHeading
                  tone="light"
                  eyebrow="Why choose us"
                  title={
                    <>
                      Why Lagos families and businesses{" "}
                      <span className="text-brand-300">choose Kasfad.</span>
                    </>
                  }
                  description="Anyone can run a washing machine. We built Kasfad around the small things that keep your clothes looking new for longer."
                />

                <ul className="mt-9 space-y-5">
                  {reasons.map((reason, index) => (
                    <Reveal key={reason.title} delay={index * 70}>
                      <li className="flex gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-300 ring-1 ring-white/10">
                          <reason.icon className="size-[1.15rem]" aria-hidden />
                        </span>
                        <div>
                          <h3 className="font-display text-[1.02rem] font-bold text-white">
                            {reason.title}
                          </h3>
                          <p className="mt-1 text-[0.88rem] leading-relaxed text-brand-100/70">
                            {reason.body}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ul>

                <Reveal delay={140}>
                  <a
                    href="#booking"
                    className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink-900 transition hover:-translate-y-0.5 hover:bg-brand-50"
                  >
                    Experience the Kasfad standard
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </a>
                </Reveal>
              </div>

              <Reveal delay={120} className="relative">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-[1.75rem] ring-1 ring-white/15 lg:max-w-none">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/washing-machines.jpg"
                    alt="Two front-loading washing machines with a basket of freshly laundered towels in the Kasfad laundry room"
                    width={899}
                    height={1125}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

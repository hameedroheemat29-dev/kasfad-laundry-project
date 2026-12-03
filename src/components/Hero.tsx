import Image from "next/image";
import { Plane, ShieldCheck, Star } from "lucide-react";
import { site } from "@/lib/site";
import { BookingWidget } from "./BookingWidget";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <Image
        src="/images/hero-travel.jpg"
        alt="A passenger airliner flying above golden sunset clouds"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/45 to-ink-950/90"
      />

      <div className="shell relative z-10 pb-16 pt-32 sm:pt-40">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold-300 backdrop-blur">
            <Plane className="size-3.5" aria-hidden />
            {site.brandSub} · Travels & Tours
          </span>
          <h1 className="mt-6 font-display text-[2.5rem] font-extrabold leading-[1.04] text-white sm:text-[3.3rem] lg:text-[3.7rem]">
            The world is waiting.
            <br />
            <span className="text-gold-400">Let&apos;s take you there.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-white/80 sm:text-[1.08rem]">
            Book flight tickets, tours, visa assistance and complete travel packages online —
            trusted by 15,000+ travellers from Lagos to the world.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] font-bold text-white/85">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-gold-400" aria-hidden />
              Licensed travel agency
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-gold-400 text-gold-400" aria-hidden />
              4.9/5 customer rating
            </span>
            <span className="flex items-center gap-1.5">
              <Plane className="size-4 text-gold-400" aria-hidden />
              40+ destinations
            </span>
          </div>
        </div>

        <div className="mt-10">
          <BookingWidget />
        </div>
      </div>
    </section>
  );
}

import { stats } from "@/lib/site";

export function Stats() {
  return (
    <section aria-label="Company statistics" className="bg-gold-400">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-[1.9rem] font-extrabold leading-none text-ink-950 sm:text-[2.3rem]">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-ink-900/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

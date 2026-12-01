import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em]",
          tone === "light"
            ? "border border-white/15 bg-white/10 text-brand-200"
            : "border border-brand-200 bg-brand-50 text-brand-700",
        )}
      >
        <span
          aria-hidden
          className={cn("size-1.5 rounded-full", tone === "light" ? "bg-brand-300" : "bg-brand-500")}
        />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem]",
          tone === "light" ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-[0.98rem] leading-relaxed sm:text-[1.05rem]",
            tone === "light" ? "text-brand-100/75" : "text-ink-700/80",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl shadow-[0_10px_25px_-12px_rgba(7,21,39,0.7)]",
          tone === "light" ? "bg-gold-400" : "bg-ink-900",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className={cn("size-5", tone === "light" ? "text-ink-950" : "text-gold-400")}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 2 11 13" />
          <path d="m22 2-7 20-4-9-9-4 20-7z" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-[1.02rem] font-extrabold tracking-tight",
            tone === "light" ? "text-white" : "text-ink-950",
          )}
        >
          {site.brandTop}
        </span>
        <span
          className={cn(
            "block text-[0.55rem] font-bold uppercase tracking-[0.16em]",
            tone === "light" ? "text-gold-300" : "text-brand-600",
          )}
        >
          {site.brandSub}
        </span>
      </span>
    </span>
  );
}

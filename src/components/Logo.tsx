import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
  showWordmark?: boolean;
};

export function Logo({ className, tone = "dark", showWordmark = true }: LogoProps) {
  return (
    <Link
      href="#top"
      aria-label="Kasfad Laundry Services — back to top"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-mark.png"
        alt=""
        width={122}
        height={158}
        decoding="async"
        className="h-11 w-auto transition-transform duration-500 group-hover:-rotate-3 sm:h-12"
      />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-2xl font-extrabold tracking-tight sm:text-[1.7rem]",
              tone === "light" ? "text-white" : "text-ink-900",
            )}
          >
            KASFAD
          </span>
          <span
            className={cn(
              "mt-1 text-[0.58rem] font-bold uppercase tracking-[0.26em]",
              tone === "light" ? "text-brand-300" : "text-brand-600",
            )}
          >
            Laundry Services
          </span>
        </span>
      ) : null}
    </Link>
  );
}

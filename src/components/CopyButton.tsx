"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Copies the account number (or any short string like a booking reference)
 * to the clipboard. Falls back to a legacy execCommand copy when the
 * clipboard API is unavailable — e.g. non-HTTPS previews.
 */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  tone = "light",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${label} ${value}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] transition",
        tone === "dark"
          ? "border-white/15 bg-white/5 text-brand-100/70 hover:border-brand-300 hover:text-white"
          : "border-brand-300/60 bg-white text-brand-700 hover:border-brand-500 hover:bg-brand-50",
        className,
      )}
    >
      {copied ? (
        <Check className="size-3" strokeWidth={3} aria-hidden />
      ) : (
        <Copy className="size-3" aria-hidden />
      )}
      {copied ? copiedLabel : label}
    </button>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface PriceTagProps {
  children: ReactNode;
  tone?: "yellow" | "paper";
  className?: string;
}

/**
 * The signature HMARC price tag: a notched paper tag with a punched hole.
 * Used for the hero note, featured labels, and quiet highlights.
 */
export function PriceTag({ children, tone = "yellow", className }: PriceTagProps) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center rounded-l-[3px] py-2 pl-7 pr-5 text-sm font-semibold shadow-[0_6px_18px_-12px_rgb(43_21_51_/_0.5)]",
        tone === "yellow" ? "bg-yellow text-ink" : "bg-paper text-ink",
        "tag-notch",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute left-3 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-ink/40"
      />
      {children}
    </span>
  );
}

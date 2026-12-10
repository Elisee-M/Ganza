import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Tone = "yellow" | "lilac" | "plum" | "success" | "danger" | "muted";

const tones: Record<Tone, string> = {
  yellow: "bg-yellow text-ink",
  lilac: "bg-lilac text-plum",
  plum: "bg-plum text-cream",
  success: "bg-success/10 text-success",
  danger: "bg-danger/10 text-danger",
  muted: "bg-cream text-muted",
};

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  notch?: boolean;
}

export function Badge({ children, tone = "lilac", className, notch }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em]",
        tones[tone],
        notch && "tag-notch pr-4",
        className,
      )}
    >
      {children}
    </span>
  );
}

import { Plus } from "lucide-react";
import type { ReactNode } from "react";

interface DisclosureProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ title, children, defaultOpen }: DisclosureProps) {
  return (
    <details
      className="group border-t border-line py-1"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          className="size-4 shrink-0 text-plum transition-transform duration-200 group-open:rotate-45"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </summary>
      <div className="pb-4 text-sm leading-relaxed text-muted">{children}</div>
    </details>
  );
}

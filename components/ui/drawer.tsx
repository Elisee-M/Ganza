"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Side = "right" | "left" | "bottom";

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  side?: Side;
  children: ReactNode;
  footer?: ReactNode;
  hideHeader?: boolean;
  className?: string;
}

const sideClasses: Record<Side, string> = {
  right:
    "inset-y-0 right-0 h-full w-full max-w-[420px] border-l data-[state=closed]:translate-x-full",
  left:
    "inset-y-0 left-0 h-full w-full max-w-[380px] border-r data-[state=closed]:-translate-x-full",
  bottom:
    "inset-x-0 bottom-0 max-h-[88dvh] w-full rounded-t-card border-t data-[state=closed]:translate-y-full",
};

export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  side = "right",
  children,
  footer,
  hideHeader = false,
  className,
}: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/45 opacity-0 transition-opacity duration-200 ease-out data-[state=open]:opacity-100" />
        <Dialog.Content
          className={cn(
            "fixed z-50 flex flex-col border-line bg-paper shadow-float transition-transform duration-200 ease-out focus:outline-none",
            sideClasses[side],
            className,
          )}
        >
          <div
            className={cn(
              "flex items-start justify-between gap-4 border-b border-line px-5 py-4",
              hideHeader && "sr-only",
            )}
          >
            <div>
              <Dialog.Title className="font-display text-xl font-semibold text-ink">
                {title}
              </Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-1 text-sm text-muted">
                  {description}
                </Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close
              className="grid size-10 shrink-0 place-items-center rounded-field text-muted transition-colors hover:bg-cream hover:text-ink"
              aria-label="Close"
            >
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            {children}
          </div>
          {footer ? (
            <div className="border-t border-line px-5 py-4">{footer}</div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

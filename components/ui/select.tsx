import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import { fieldStyles } from "./input";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export function Select({ label, id, className, children, ...props }: SelectProps) {
  const fieldId = id ?? props.name;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={fieldId}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          {label}
        </label>
      ) : null}
      <select
        id={fieldId}
        className={cn(
          fieldStyles,
          "cursor-pointer appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10",
          className,
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23675b6e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

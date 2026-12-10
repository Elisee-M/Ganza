"use client";

import { sortOptions } from "@/lib/services/product-service";
import type { SortOption } from "@/lib/types/catalog";
import { fieldStyles } from "@/components/ui/input";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
      <label htmlFor="sort" className="whitespace-nowrap text-sm text-muted">
        Sort by
      </label>
      <select
        id="sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className={`${fieldStyles} h-10 min-w-0 cursor-pointer sm:min-w-[11rem]`}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

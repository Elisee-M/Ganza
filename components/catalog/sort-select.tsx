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
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="whitespace-nowrap text-sm text-muted">
        Sort by
      </label>
      <select
        id="sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className={`${fieldStyles} h-10 w-auto min-w-[11rem] cursor-pointer`}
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

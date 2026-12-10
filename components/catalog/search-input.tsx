"use client";

import { Search, X } from "lucide-react";
import { fieldStyles } from "@/components/ui/input";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  autoFocus?: boolean;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  autoFocus = false,
  placeholder = "Search by name, brand, or category",
}: SearchInputProps) {
  return (
    <form role="search" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="product-search" className="mb-1.5 block text-sm font-semibold text-ink">
        Search products
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoFocus={autoFocus}
          placeholder={placeholder}
          className={`${fieldStyles} pl-10 pr-11 [&::-webkit-search-cancel-button]:appearance-none`}
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-field text-muted transition-colors hover:bg-cream hover:text-ink"
          >
            <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </form>
  );
}

"use client";

import { X } from "lucide-react";
import type { CategoryId, ProductFilters } from "@/lib/types/catalog";
import { categories } from "@/lib/data/categories";
import { formatPrice } from "@/lib/utils/format";

interface ActiveFiltersProps {
  filters: ProductFilters;
  baseCategory?: CategoryId;
  onUpdate: (next: ProductFilters, replace?: boolean) => void;
  onClear: () => void;
}

interface Chip {
  key: string;
  label: string;
  remove: () => void;
}

export function ActiveFilters({
  filters,
  baseCategory,
  onUpdate,
  onClear,
}: ActiveFiltersProps) {
  const chips: Chip[] = [];

  if (filters.q?.trim()) {
    chips.push({
      key: "q",
      label: `“${filters.q.trim()}”`,
      remove: () => onUpdate({ ...filters, q: "" }),
    });
  }

  if (!baseCategory) {
    for (const id of filters.categories ?? []) {
      const category = categories.find((item) => item.id === id);
      if (!category) continue;
      chips.push({
        key: `category-${id}`,
        label: category.name,
        remove: () =>
          onUpdate({
            ...filters,
            categories: (filters.categories ?? []).filter((item) => item !== id),
          }),
      });
    }
  }

  for (const brand of filters.brands ?? []) {
    chips.push({
      key: `brand-${brand}`,
      label: brand,
      remove: () =>
        onUpdate({
          ...filters,
          brands: (filters.brands ?? []).filter((item) => item !== brand),
        }),
    });
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const label =
      filters.minPrice !== undefined && filters.maxPrice !== undefined
        ? `${formatPrice(filters.minPrice)} – ${formatPrice(filters.maxPrice)}`
        : filters.minPrice !== undefined
          ? `From ${formatPrice(filters.minPrice)}`
          : `Up to ${formatPrice(filters.maxPrice ?? 0)}`;
    chips.push({
      key: "price",
      label,
      remove: () =>
        onUpdate({ ...filters, minPrice: undefined, maxPrice: undefined }),
    });
  }

  if (filters.inStockOnly) {
    chips.push({
      key: "stock",
      label: "In stock only",
      remove: () => onUpdate({ ...filters, inStockOnly: false }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        Active
      </span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.remove}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-lilac py-1 pl-3 pr-2 text-xs font-semibold text-plum transition-colors hover:bg-plum hover:text-cream"
          aria-label={`Remove filter ${chip.label}`}
        >
          {chip.label}
          <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="ml-1 text-xs font-semibold text-muted underline underline-offset-4 transition-colors hover:text-plum"
      >
        Clear all
      </button>
    </div>
  );
}

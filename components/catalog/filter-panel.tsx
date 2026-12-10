"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { categories as allCategories } from "@/lib/data/categories";
import {
  getAllProducts,
  getBrands,
  getCategoryCounts,
} from "@/lib/services/product-service";
import type { CategoryId, ProductFilters } from "@/lib/types/catalog";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface FilterPanelProps {
  filters: ProductFilters;
  baseCategory?: CategoryId;
  onUpdate: (next: ProductFilters, replace?: boolean) => void;
  onClear: () => void;
  className?: string;
}

export function FilterPanel({
  filters,
  baseCategory,
  onUpdate,
  onClear,
  className,
}: FilterPanelProps) {
  const categoryKey = (filters.categories ?? []).join(",");
  const selectedCategories = useMemo<CategoryId[]>(
    () => (categoryKey ? (categoryKey.split(",") as CategoryId[]) : []),
    [categoryKey],
  );
  const selectedBrands = filters.brands ?? [];
  const counts = useMemo(() => getCategoryCounts(), []);

  const [minText, setMinText] = useState(
    filters.minPrice !== undefined ? String(filters.minPrice) : "",
  );
  const [maxText, setMaxText] = useState(
    filters.maxPrice !== undefined ? String(filters.maxPrice) : "",
  );

  // Reset the local price fields when the filters change outside this panel
  // (for example "Clear all"). Adjusting state during render is the React
  // pattern for deriving state from changed props.
  const [syncedMin, setSyncedMin] = useState(filters.minPrice);
  const [syncedMax, setSyncedMax] = useState(filters.maxPrice);
  if (syncedMin !== filters.minPrice) {
    setSyncedMin(filters.minPrice);
    setMinText(filters.minPrice !== undefined ? String(filters.minPrice) : "");
  }
  if (syncedMax !== filters.maxPrice) {
    setSyncedMax(filters.maxPrice);
    setMaxText(filters.maxPrice !== undefined ? String(filters.maxPrice) : "");
  }

  const brandOptions = useMemo(() => {
    if (selectedCategories.length === 0) return getBrands();
    return [
      ...new Set(
        getAllProducts()
          .filter((product) => selectedCategories.includes(product.category))
          .map((product) => product.brand),
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [selectedCategories]);

  const hasActive =
    Boolean(filters.q) ||
    selectedBrands.length > 0 ||
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    Boolean(filters.inStockOnly) ||
    (!baseCategory && selectedCategories.length > 0);

  function toggleCategory(id: CategoryId) {
    const next = selectedCategories.includes(id)
      ? selectedCategories.filter((category) => category !== id)
      : [...selectedCategories, id];
    onUpdate({ ...filters, categories: next });
  }

  function toggleBrand(brand: string) {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((item) => item !== brand)
      : [...selectedBrands, brand];
    onUpdate({ ...filters, brands: next });
  }

  function applyPrice(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const min = Number(minText.replace(/[^\d]/g, ""));
    const max = Number(maxText.replace(/[^\d]/g, ""));
    onUpdate({
      ...filters,
      minPrice: Number.isFinite(min) && min > 0 ? min : undefined,
      maxPrice: Number.isFinite(max) && max > 0 ? max : undefined,
    });
  }

  return (
    <div className={cn("space-y-7", className)}>
      <div className="flex items-center justify-between gap-3 lg:hidden">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Filters
        </p>
        {hasActive ? (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-semibold text-plum underline underline-offset-4"
          >
            Clear all
          </button>
        ) : null}
      </div>

      {!baseCategory ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-plum">Category</legend>
          <ul className="space-y-0.5">
            {allCategories.map((category) => {
              const checked = selectedCategories.includes(category.id);
              return (
                <li key={category.id}>
                  <label className="flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-field px-1 text-sm text-ink transition-colors hover:text-plum">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(category.id)}
                        className="size-4 accent-plum"
                      />
                      {category.name}
                    </span>
                    <span className="text-xs tabular-nums text-muted">
                      {counts[category.id]}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="eyebrow mb-3 text-plum">Brand</legend>
        <ul className="max-h-64 space-y-0.5 overflow-y-auto pr-1">
          {brandOptions.map((brand) => (
            <li key={brand}>
              <label className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-field px-1 text-sm text-ink transition-colors hover:text-plum">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="size-4 accent-plum"
                />
                {brand}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <form onSubmit={applyPrice}>
        <p className="eyebrow mb-3 text-plum">Price (RWF)</p>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <label htmlFor="price-min" className="sr-only">
              Minimum price
            </label>
            <input
              id="price-min"
              inputMode="numeric"
              value={minText}
              onChange={(event) => setMinText(event.target.value)}
              placeholder="Min"
              className="h-10 w-full rounded-field border border-line bg-paper px-3 text-sm placeholder:text-muted/70 focus:border-plum focus:outline-none"
            />
          </div>
          <span className="text-muted">–</span>
          <div className="min-w-0 flex-1">
            <label htmlFor="price-max" className="sr-only">
              Maximum price
            </label>
            <input
              id="price-max"
              inputMode="numeric"
              value={maxText}
              onChange={(event) => setMaxText(event.target.value)}
              placeholder="Max"
              className="h-10 w-full rounded-field border border-line bg-paper px-3 text-sm placeholder:text-muted/70 focus:border-plum focus:outline-none"
            />
          </div>
        </div>
        {filters.minPrice !== undefined || filters.maxPrice !== undefined ? (
          <p className="mt-2 text-xs text-muted">
            Showing {formatPrice(filters.minPrice ?? 0)} to{" "}
            {filters.maxPrice !== undefined
              ? formatPrice(filters.maxPrice)
              : "any price"}
          </p>
        ) : null}
        <button
          type="submit"
          className="mt-2 text-xs font-semibold text-plum underline underline-offset-4"
        >
          Apply price
        </button>
      </form>

      <label className="flex min-h-10 cursor-pointer items-center justify-between gap-3 border-t border-line pt-5 text-sm text-ink">
        <span>In stock only</span>
        <input
          type="checkbox"
          checked={Boolean(filters.inStockOnly)}
          onChange={(event) =>
            onUpdate({ ...filters, inStockOnly: event.target.checked })
          }
          className="size-4 accent-plum"
        />
      </label>

      {hasActive ? (
        <button
          type="button"
          onClick={onClear}
          className="hidden items-center gap-1.5 text-sm font-semibold text-plum underline underline-offset-4 lg:inline-flex"
        >
          <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
          Clear all filters
        </button>
      ) : null}
    </div>
  );
}

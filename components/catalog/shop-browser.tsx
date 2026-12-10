"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchX, SlidersHorizontal } from "lucide-react";
import { ActiveFilters } from "@/components/catalog/active-filters";
import { FilterPanel } from "@/components/catalog/filter-panel";
import { ProductGrid } from "@/components/catalog/product-grid";
import { SearchInput } from "@/components/catalog/search-input";
import { SortSelect } from "@/components/catalog/sort-select";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { getCategory } from "@/lib/data/categories";
import { filterProducts } from "@/lib/services/product-service";
import type { CategoryId, ProductFilters } from "@/lib/types/catalog";
import { countActiveFilters, parseFilters, toSearchParams } from "@/lib/utils/filters";
import { formatCount } from "@/lib/utils/format";

interface ShopBrowserProps {
  baseCategory?: CategoryId;
}

export function ShopBrowser({ baseCategory }: ShopBrowserProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const filters = useMemo(() => {
    const parsed = parseFilters(new URLSearchParams(searchParams.toString()));
    if (baseCategory) parsed.categories = [baseCategory];
    return parsed;
  }, [searchParams, baseCategory]);

  const [query, setQuery] = useState(filters.q ?? "");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep the search box in sync when the URL query changes outside typing
  // (back/forward navigation, "Clear all"). Adjusting state during render
  // is the React pattern for deriving state from changed props.
  const [syncedQuery, setSyncedQuery] = useState(filters.q ?? "");
  if (syncedQuery !== (filters.q ?? "")) {
    setSyncedQuery(filters.q ?? "");
    setQuery(filters.q ?? "");
  }

  const results = useMemo(() => filterProducts(filters), [filters]);

  const update = useCallback(
    (next: ProductFilters, replace = false) => {
      const params = toSearchParams({
        ...next,
        categories: baseCategory ? [] : next.categories,
      });
      const queryString = params.toString();
      const target = queryString ? `${pathname}?${queryString}` : pathname;
      if (replace) {
        router.replace(target, { scroll: false });
      } else {
        router.push(target, { scroll: false });
      }
    },
    [baseCategory, pathname, router],
  );

  useEffect(() => {
    const current = filters.q ?? "";
    if (query === current) return;
    const timeout = setTimeout(() => {
      update({ ...filters, q: query }, true);
    }, 250);
    return () => clearTimeout(timeout);
  }, [query, filters, update]);

  const activeCount = countActiveFilters({
    ...filters,
    categories: baseCategory ? undefined : filters.categories,
  });

  const clearAll = useCallback(() => {
    update(
      {
        sort: filters.sort,
        categories: baseCategory ? [baseCategory] : [],
      },
      true,
    );
    setQuery("");
  }, [baseCategory, filters.sort, update]);

  return (
    <div>
      <SearchInput
        value={query}
        onChange={setQuery}
        autoFocus={searchParams.get("focus") === "search"}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block" aria-label="Product filters">
          <div className="sticky top-24">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
              <h2 className="font-sans text-sm font-semibold text-ink">Filters</h2>
              {activeCount > 0 ? (
                <span className="text-xs text-muted">{activeCount} active</span>
              ) : null}
            </div>
            <FilterPanel
              filters={filters}
              baseCategory={baseCategory}
              onUpdate={update}
              onClear={clearAll}
            />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="text-sm text-muted" aria-live="polite">
              {formatCount(results.length, "product")}
              {baseCategory ? ` in ${getCategory(baseCategory)?.name ?? "this category"}` : " found"}
            </p>
            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-field border border-line bg-paper px-3.5 text-sm font-semibold text-ink transition-colors hover:border-plum/40 lg:hidden"
              >
                <SlidersHorizontal className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Filters
                {activeCount > 0 ? (
                  <span className="grid min-w-5 place-items-center rounded-full bg-plum px-1 text-[0.65rem] leading-5 text-cream">
                    {activeCount}
                  </span>
                ) : null}
              </button>
              <SortSelect
                value={filters.sort ?? "featured"}
                onChange={(sort) => update({ ...filters, sort })}
              />
            </div>
          </div>

          <div className="mt-4">
            <ActiveFilters
              filters={filters}
              baseCategory={baseCategory}
              onUpdate={update}
              onClear={clearAll}
            />
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results} className="mt-8" />
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-lilac text-plum">
                <SearchX className="size-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold">
                  No products match these filters
                </h2>
                <p className="mt-1 max-w-sm text-sm text-muted">
                  Try a shorter search, a different brand, or a wider price range.
                </p>
              </div>
              <Button variant="secondary" onClick={clearAll}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <Drawer
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        title="Filters"
        description="Narrow the catalogue"
        side="left"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={clearAll} className="flex-1">
              Clear all
            </Button>
            <Button onClick={() => setFiltersOpen(false)} className="flex-1">
              Show {results.length}
            </Button>
          </div>
        }
      >
        <FilterPanel
          filters={filters}
          baseCategory={baseCategory}
          onUpdate={update}
          onClear={clearAll}
        />
      </Drawer>
    </div>
  );
}

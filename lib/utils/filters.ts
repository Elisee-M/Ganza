import { categories } from "@/lib/data/categories";
import type {
  CategoryId,
  ProductFilters,
  SortOption,
} from "@/lib/types/catalog";
import { sortOptions } from "@/lib/services/product-service";

export const validCategoryIds = categories.map((category) => category.id);

export function isCategoryId(value: string): value is CategoryId {
  return validCategoryIds.includes(value as CategoryId);
}

export function isSortOption(value: string): value is SortOption {
  return sortOptions.some((option) => option.value === value);
}

function csv(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function toPrice(value: string | null): number | undefined {
  if (value === null || value.trim() === "") return undefined;
  const parsed = Number(value.replace(/[^\d]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

/** Read shareable filter state from a URL query string. */
export function parseFilters(params: URLSearchParams): ProductFilters {
  const sortParam = params.get("sort") ?? "featured";
  const categoriesParam = csv(params.get("category")).filter(isCategoryId);

  return {
    q: params.get("q") ?? "",
    categories: categoriesParam,
    brands: csv(params.get("brand")),
    minPrice: toPrice(params.get("min")),
    maxPrice: toPrice(params.get("max")),
    inStockOnly: params.get("stock") === "in",
    sort: isSortOption(sortParam) ? sortParam : "featured",
  };
}

/** Write filter state back to a URL query string (stable order). */
export function toSearchParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.categories?.length) {
    params.set("category", filters.categories.join(","));
  }
  if (filters.brands?.length) params.set("brand", filters.brands.join(","));
  if (filters.minPrice !== undefined) params.set("min", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("max", String(filters.maxPrice));
  if (filters.inStockOnly) params.set("stock", "in");
  if (filters.sort && filters.sort !== "featured") params.set("sort", filters.sort);

  return params;
}

export function countActiveFilters(filters: ProductFilters): number {
  let count = 0;
  if (filters.q?.trim()) count += 1;
  count += filters.categories?.length ?? 0;
  count += filters.brands?.length ?? 0;
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) count += 1;
  if (filters.inStockOnly) count += 1;
  return count;
}

/** Pure catalogue queries over the static sample data. */

import { categories, getCategory } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import type {
  CategoryId,
  Product,
  ProductFilters,
  SortOption,
} from "@/lib/types/catalog";

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = products.filter((product) => product.isFeatured);
  return (featured.length > 0 ? featured : products).slice(0, limit);
}

export function getProductsByCategory(category: CategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (candidate) =>
        candidate.category === product.category && candidate.id !== product.id,
    )
    .slice(0, limit);
}

export function getCategoryCounts(): Record<CategoryId, number> {
  const counts = {} as Record<CategoryId, number>;
  for (const category of categories) {
    counts[category.id] = getProductsByCategory(category.id).length;
  }
  return counts;
}

export function getBrands(): string[] {
  return [...new Set(products.map((product) => product.brand))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function matchesQuery(product: Product, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const categoryName = getCategory(product.category)?.name ?? "";
  const searchable = [
    product.name,
    product.brand,
    categoryName,
    product.shortDescription,
    product.description,
    ...product.highlights,
  ]
    .join(" ")
    .toLowerCase();

  return normalized
    .split(/\s+/)
    .every((term) => searchable.includes(term));
}

export function filterProducts(filters: ProductFilters): Product[] {
  const {
    q = "",
    categories: categoryFilter,
    brands,
    minPrice,
    maxPrice,
    inStockOnly = false,
    sort = "featured",
  } = filters;

  const filtered = products.filter((product) => {
    if (categoryFilter && categoryFilter.length > 0) {
      if (!categoryFilter.includes(product.category)) return false;
    }
    if (brands && brands.length > 0 && !brands.includes(product.brand)) {
      return false;
    }
    if (minPrice !== undefined && product.price < minPrice) return false;
    if (maxPrice !== undefined && product.price > maxPrice) return false;
    if (inStockOnly && product.stock <= 0) return false;
    if (q && !matchesQuery(product, q)) return false;
    return true;
  });

  return sortProducts(filtered, sort);
}

export function sortProducts(list: Product[], sort: SortOption): Product[] {
  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    default:
      return sorted.sort((a, b) => {
        const featuredDelta = Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
        if (featuredDelta !== 0) return featuredDelta;
        return a.name.localeCompare(b.name);
      });
  }
}

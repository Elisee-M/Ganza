import { describe, expect, it } from "vitest";
import {
  filterProducts,
  getBrands,
  getCategoryCounts,
  getFeaturedProducts,
  getProductBySlug,
  sortProducts,
} from "@/lib/services/product-service";
import { products } from "@/lib/data/products";

describe("sample catalogue", () => {
  it("contains 28 products with at least four per category", () => {
    expect(products).toHaveLength(28);
    const counts = getCategoryCounts();
    for (const [category, count] of Object.entries(counts)) {
      expect(count, category).toBeGreaterThanOrEqual(4);
    }
  });

  it("has unique ids and slugs", () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("includes out-of-stock and low-stock examples", () => {
    expect(products.some((p) => p.stock === 0)).toBe(true);
    expect(products.some((p) => p.stock >= 1 && p.stock <= 3)).toBe(true);
    expect(products.every((p) => p.stock >= 0 && p.stock <= 12)).toBe(true);
  });

  it("marks eight featured products", () => {
    expect(getFeaturedProducts(100)).toHaveLength(8);
  });

  it("resolves products by slug", () => {
    expect(getProductBySlug("hp-15s-laptop")?.name).toBe("HP 15s Laptop");
    expect(getProductBySlug("does-not-exist")).toBeUndefined();
  });

  it("lists brands without duplicates", () => {
    const brands = getBrands();
    expect(new Set(brands).size).toBe(brands.length);
    expect(brands).toContain("Samsung");
  });
});

describe("filterProducts", () => {
  it("searches name, brand, and category", () => {
    expect(filterProducts({ q: "samsung" }).length).toBeGreaterThan(0);
    expect(
      filterProducts({ q: "samsung" }).every((p) => p.brand === "Samsung"),
    ).toBe(true);
    expect(filterProducts({ q: "laptop" }).length).toBeGreaterThan(0);
  });

  it("combines category and brand filters", () => {
    const result = filterProducts({ categories: ["phones"], brands: ["Tecno"] });
    expect(result).toHaveLength(1);
    expect(result[0].brand).toBe("Tecno");
  });

  it("applies price bounds and stock filter", () => {
    const cheap = filterProducts({ maxPrice: 10000 });
    expect(cheap.every((p) => p.price <= 10000)).toBe(true);
    expect(cheap.length).toBeGreaterThan(0);

    const inStock = filterProducts({ inStockOnly: true });
    expect(inStock.every((p) => p.stock > 0)).toBe(true);
  });

  it("returns nothing for a nonsense query", () => {
    expect(filterProducts({ q: "zzqqxx" })).toHaveLength(0);
  });
});

describe("sortProducts", () => {
  it("sorts by price ascending and descending", () => {
    const asc = sortProducts(products, "price-asc");
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);
    const desc = sortProducts(products, "price-desc");
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[desc.length - 1].price);
  });

  it("sorts by name and puts featured first", () => {
    const byName = sortProducts(products.slice(0, 5), "name");
    const names = byName.map((p) => p.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));

    const featured = sortProducts(products, "featured");
    const firstNonFeatured = featured.findIndex((p) => !p.isFeatured);
    const lastFeatured = featured
      .map((p, i) => (p.isFeatured ? i : -1))
      .reduce((a, b) => Math.max(a, b));
    expect(firstNonFeatured === -1 || lastFeatured < firstNonFeatured).toBe(true);
  });
});

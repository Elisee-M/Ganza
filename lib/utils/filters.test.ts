import { describe, expect, it } from "vitest";
import { formatCount, formatPrice, getStockState } from "@/lib/utils/format";
import {
  countActiveFilters,
  parseFilters,
  toSearchParams,
} from "@/lib/utils/filters";

describe("formatPrice", () => {
  it("formats amounts with thousands separators", () => {
    expect(formatPrice(585000)).toBe("RWF 585,000");
    expect(formatPrice(6000)).toBe("RWF 6,000");
    expect(formatPrice(0)).toBe("RWF 0");
  });
});

describe("getStockState", () => {
  it("labels out of stock, low stock, and in stock", () => {
    expect(getStockState(0)).toMatchObject({ label: "Out of stock", available: false });
    expect(getStockState(2).label).toBe("Only 2 left");
    expect(getStockState(2).available).toBe(true);
    expect(getStockState(9).label).toBe("In stock");
  });
});

describe("formatCount", () => {
  it("pluralizes", () => {
    expect(formatCount(1, "product")).toBe("1 product");
    expect(formatCount(5, "product")).toBe("5 products");
    expect(formatCount(2, "category", "categories")).toBe("2 categories");
  });
});

describe("filter URL state", () => {
  it("round-trips filters through URLSearchParams", () => {
    const filters = {
      q: "laptop",
      categories: ["computers" as const],
      brands: ["HP"],
      minPrice: 100000,
      inStockOnly: true,
      sort: "price-asc" as const,
    };
    const parsed = parseFilters(toSearchParams(filters));
    expect(parsed.q).toBe("laptop");
    expect(parsed.categories).toEqual(["computers"]);
    expect(parsed.brands).toEqual(["HP"]);
    expect(parsed.minPrice).toBe(100000);
    expect(parsed.inStockOnly).toBe(true);
    expect(parsed.sort).toBe("price-asc");
  });

  it("ignores invalid categories and sorts", () => {
    const parsed = parseFilters(
      new URLSearchParams("category=banana&sort=sideways"),
    );
    expect(parsed.categories).toEqual([]);
    expect(parsed.sort).toBe("featured");
  });

  it("counts active filters, excluding sort", () => {
    expect(
      countActiveFilters({ q: "x", brands: ["HP", "Dell"], inStockOnly: true, sort: "name" }),
    ).toBe(4);
    expect(countActiveFilters({})).toBe(0);
  });
});

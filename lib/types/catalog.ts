export type CategoryId =
  | "computers"
  | "phones"
  | "audio"
  | "power"
  | "protection"
  | "creator";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export type Condition = "new" | "refurbished";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  currency: "RWF";
  condition: Condition;
  stock: number;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  isFeatured?: boolean;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export interface ProductFilters {
  q?: string;
  categories?: CategoryId[];
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sort?: SortOption;
}

export function formatPrice(amount: number): string {
  return `RWF ${new Intl.NumberFormat("en-US").format(amount)}`;
}

export function formatCount(amount: number, singular: string, plural?: string): string {
  const noun = amount === 1 ? singular : (plural ?? `${singular}s`);
  return `${amount} ${noun}`;
}

export interface StockState {
  label: string;
  tone: "in-stock" | "low-stock" | "out-of-stock";
  available: boolean;
}

export function getStockState(stock: number): StockState {
  if (stock <= 0) {
    return { label: "Out of stock", tone: "out-of-stock", available: false };
  }
  if (stock <= 3) {
    return {
      label: `Only ${stock} left`,
      tone: "low-stock",
      available: true,
    };
  }
  return { label: "In stock", tone: "in-stock", available: true };
}

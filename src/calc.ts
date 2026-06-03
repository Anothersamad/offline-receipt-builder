import type { BusinessDoc } from "./types";

export interface Totals {
  subtotal: number;
  discountAmount: number;
  taxableBase: number;
  taxAmount: number;
  total: number;
  balanceDue: number;
}

export function computeTotals(doc: BusinessDoc): Totals {
  const subtotal = doc.items.reduce(
    (sum, item) => sum + num(item.quantity) * num(item.unitPrice),
    0,
  );
  const discountAmount = subtotal * (num(doc.discountRate) / 100);
  const taxableBase = subtotal - discountAmount;
  const taxAmount = taxableBase * (num(doc.taxRate) / 100);
  const total = taxableBase + taxAmount;
  const balanceDue = total - num(doc.amountPaid);
  return { subtotal, discountAmount, taxableBase, taxAmount, total, balanceDue };
}

function num(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

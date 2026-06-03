import type { BusinessDoc, DocType, LineItem } from "./types";

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function emptyItem(): LineItem {
  return { id: uid(), description: "", quantity: 1, unitPrice: 0 };
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function makeDefaultDoc(type: DocType = "invoice"): BusinessDoc {
  return {
    type,
    number: type === "invoice" ? "INV-0001" : "RCP-0001",
    date: today(),
    dueDate: addDays(14),
    currency: "NGN",
    logo: null,
    accentColor: "#2563eb",
    from: {
      name: "Your Business Name",
      email: "you@business.com",
      phone: "+234 800 000 0000",
      address: "12 Market Street\nLagos, Nigeria",
    },
    to: {
      name: "Client Name",
      email: "client@example.com",
      phone: "",
      address: "Client address",
    },
    items: [
      { id: uid(), description: "Service or product", quantity: 1, unitPrice: 10000 },
    ],
    taxRate: 7.5,
    discountRate: 0,
    notes: "Thank you for your business!",
    paymentInfo: "Bank: Example Bank\nAccount: 0123456789\nName: Your Business Name",
    amountPaid: 0,
    paymentMethod: "Bank transfer",
  };
}

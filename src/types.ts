export type DocType = "invoice" | "receipt";

export interface Party {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface BusinessDoc {
  type: DocType;
  number: string;
  date: string;
  dueDate: string;
  currency: string;
  logo: string | null;
  accentColor: string;
  from: Party;
  to: Party;
  items: LineItem[];
  taxRate: number;
  discountRate: number;
  notes: string;
  paymentInfo: string;
  amountPaid: number;
  paymentMethod: string;
}

export interface SavedDoc {
  id: string;
  name: string;
  updatedAt: number;
  doc: BusinessDoc;
}

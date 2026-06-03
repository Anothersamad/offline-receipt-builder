export interface Currency {
  code: string;
  label: string;
  locale: string;
}

export const CURRENCIES: Currency[] = [
  { code: "NGN", label: "Nigerian Naira (₦)", locale: "en-NG" },
  { code: "USD", label: "US Dollar ($)", locale: "en-US" },
  { code: "EUR", label: "Euro (€)", locale: "en-IE" },
  { code: "GBP", label: "British Pound (£)", locale: "en-GB" },
  { code: "GHS", label: "Ghanaian Cedi (₵)", locale: "en-GH" },
  { code: "KES", label: "Kenyan Shilling (KSh)", locale: "en-KE" },
  { code: "ZAR", label: "South African Rand (R)", locale: "en-ZA" },
  { code: "CAD", label: "Canadian Dollar (C$)", locale: "en-CA" },
  { code: "AUD", label: "Australian Dollar (A$)", locale: "en-AU" },
  { code: "INR", label: "Indian Rupee (₹)", locale: "en-IN" },
  { code: "JPY", label: "Japanese Yen (¥)", locale: "ja-JP" },
  { code: "CNY", label: "Chinese Yuan (¥)", locale: "zh-CN" },
];

export function formatMoney(amount: number, currency: string): string {
  const cur = CURRENCIES.find((c) => c.code === currency);
  const locale = cur?.locale ?? "en-US";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(amount) ? amount : 0);
  } catch {
    return `${currency} ${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
  }
}

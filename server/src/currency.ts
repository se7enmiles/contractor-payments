// Sample exchange rates to USD, for the demo only.
// In a real product these would come from a rates service.
export const RATES_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  AMD: 0.0026,
  INR: 0.012,
  BRL: 0.18,
};

export const SUPPORTED_CURRENCIES = Object.keys(RATES_TO_USD);

export function isSupportedCurrency(code: string): boolean {
  return code in RATES_TO_USD;
}

export function toUsd(amount: number, currency: string): number {
  const rate = RATES_TO_USD[currency];
  if (rate === undefined) throw new Error(`Unsupported currency: ${currency}`);
  return Math.round(amount * rate * 100) / 100;
}

export interface PaymentLike {
  amount: number;
  currency: string;
  status: 'pending' | 'paid';
}

export function summarize(payments: PaymentLike[]) {
  const totals = { paidUsd: 0, pendingUsd: 0, count: payments.length };
  for (const p of payments) {
    const usd = toUsd(p.amount, p.currency);
    if (p.status === 'paid') totals.paidUsd += usd;
    else totals.pendingUsd += usd;
  }
  totals.paidUsd = Math.round(totals.paidUsd * 100) / 100;
  totals.pendingUsd = Math.round(totals.pendingUsd * 100) / 100;
  return totals;
}

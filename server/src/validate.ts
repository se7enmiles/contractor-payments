import { isSupportedCurrency } from './currency';

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export interface NewContractor { name: string; country: string; currency: string }
export interface NewPayment { contractorId: number; amount: number; currency: string; dueDate: string }

export function validateContractor(body: any): Result<NewContractor> {
  const name = String(body?.name ?? '').trim();
  const country = String(body?.country ?? '').trim();
  const currency = String(body?.currency ?? '').trim().toUpperCase();
  if (!name) return { ok: false, error: 'Name is required' };
  if (!country) return { ok: false, error: 'Country is required' };
  if (!isSupportedCurrency(currency)) return { ok: false, error: 'Unsupported currency' };
  return { ok: true, value: { name, country, currency } };
}

export function validatePayment(body: any): Result<NewPayment> {
  const contractorId = Number(body?.contractorId);
  const amount = Number(body?.amount);
  const currency = String(body?.currency ?? '').trim().toUpperCase();
  const dueDate = String(body?.dueDate ?? '');
  if (!Number.isInteger(contractorId) || contractorId <= 0) return { ok: false, error: 'Contractor is required' };
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Amount must be greater than 0' };
  if (!isSupportedCurrency(currency)) return { ok: false, error: 'Unsupported currency' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return { ok: false, error: 'Due date must be YYYY-MM-DD' };
  return { ok: true, value: { contractorId, amount, currency, dueDate } };
}

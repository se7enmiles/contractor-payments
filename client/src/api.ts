import type { Contractor, Payment, Summary } from './types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? 'Request failed');
  return data as T;
}

export const api = {
  currencies: () => request<string[]>('/api/currencies'),
  contractors: () => request<Contractor[]>('/api/contractors'),
  addContractor: (body: Omit<Contractor, 'id'>) =>
    request<Contractor>('/api/contractors', { method: 'POST', body: JSON.stringify(body) }),
  payments: () => request<Payment[]>('/api/payments'),
  addPayment: (body: { contractorId: number; amount: number; currency: string; dueDate: string }) =>
    request<{ id: number }>('/api/payments', { method: 'POST', body: JSON.stringify(body) }),
  setStatus: (id: number, status: Payment['status']) =>
    request(`/api/payments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  summary: () => request<Summary>('/api/summary'),
};

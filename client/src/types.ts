export interface Contractor { id: number; name: string; country: string; currency: string }
export interface Payment {
  id: number; contractorId: number; contractorName: string;
  amount: number; currency: string; amountUsd: number; dueDate: string; status: 'pending' | 'paid';
}
export interface Summary { paidUsd: number; pendingUsd: number; count: number }

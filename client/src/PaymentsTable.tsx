import { api } from './api';
import type { Payment } from './types';

export function PaymentsTable({ payments, onChanged }: { payments: Payment[]; onChanged: () => void }) {
  async function toggle(p: Payment) {
    await api.setStatus(p.id, p.status === 'paid' ? 'pending' : 'paid');
    onChanged();
  }

  if (payments.length === 0) return <p className="empty">No payments yet. Add a contractor, then a payment.</p>;

  return (
    <table>
      <thead><tr><th>Contractor</th><th>Amount</th><th>In USD</th><th>Due</th><th>Status</th></tr></thead>
      <tbody>
        {payments.map((p) => (
          <tr key={p.id}>
            <td>{p.contractorName}</td>
            <td className="num">{p.amount.toLocaleString()} {p.currency}</td>
            <td className="num">${p.amountUsd.toLocaleString()}</td>
            <td>{p.dueDate}</td>
            <td><button className={`status ${p.status}`} onClick={() => toggle(p)}>{p.status}</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

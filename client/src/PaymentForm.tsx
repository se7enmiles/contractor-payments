import { FormEvent, useState } from 'react';
import { api } from './api';
import type { Contractor } from './types';

export function PaymentForm({ contractors, onSaved }: { contractors: Contractor[]; onSaved: () => void }) {
  const [contractorId, setContractorId] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const selected = contractors.find((c) => c.id === Number(contractorId));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!selected) return setError('Choose a contractor');
    try {
      await api.addPayment({ contractorId: selected.id, amount: Number(amount), currency: selected.currency, dueDate });
      setAmount(''); setDueDate(''); setError(null);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Add payment</h2>
      <select value={contractorId} onChange={(e) => setContractorId(e.target.value)}>
        <option value="">Contractor…</option>
        {contractors.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.currency})</option>)}
      </select>
      <input type="number" min="0" step="0.01" placeholder={`Amount ${selected?.currency ?? ''}`}
        value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <button type="submit">Add</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

import { FormEvent, useState } from 'react';
import { api } from './api';

export function ContractorForm({ currencies, onSaved }: { currencies: string[]; onSaved: () => void }) {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    try {
      await api.addContractor({ name, country, currency });
      setName(''); setCountry(''); setError(null);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Add contractor</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        {currencies.map((c) => <option key={c}>{c}</option>)}
      </select>
      <button type="submit">Add</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

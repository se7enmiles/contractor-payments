import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import type { Contractor, Payment, Summary } from './types';

export function usePaymentsData() {
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [summary, setSummary] = useState<Summary>({ paidUsd: 0, pendingUsd: 0, count: 0 });
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      const [c, p, s, cur] = await Promise.all([api.contractors(), api.payments(), api.summary(), api.currencies()]);
      setContractors(c); setPayments(p); setSummary(s); setCurrencies(cur); setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  return { contractors, payments, summary, currencies, error, reload };
}

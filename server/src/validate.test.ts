import { validateContractor, validatePayment } from './validate';

describe('validateContractor', () => {
  it('accepts a valid contractor and normalizes currency', () => {
    expect(validateContractor({ name: ' Ani ', country: 'Armenia', currency: 'amd' }))
      .toEqual({ ok: true, value: { name: 'Ani', country: 'Armenia', currency: 'AMD' } });
  });
  it('rejects an empty name', () => {
    expect(validateContractor({ name: '', country: 'Armenia', currency: 'AMD' }).ok).toBe(false);
  });
});

describe('validatePayment', () => {
  it('rejects a zero amount', () => {
    const r = validatePayment({ contractorId: 1, amount: 0, currency: 'USD', dueDate: '2026-12-31' });
    expect(r).toEqual({ ok: false, error: 'Amount must be greater than 0' });
  });
  it('rejects a bad date', () => {
    expect(validatePayment({ contractorId: 1, amount: 5, currency: 'USD', dueDate: '31/12/2026' }).ok).toBe(false);
  });
});

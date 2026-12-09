import { summarize, toUsd } from './currency';

describe('toUsd', () => {
  it('converts with the sample rate and rounds to cents', () => {
    expect(toUsd(100, 'EUR')).toBe(108);
    expect(toUsd(50000, 'AMD')).toBe(130);
  });
  it('throws on an unknown currency', () => {
    expect(() => toUsd(10, 'XYZ')).toThrow('Unsupported currency');
  });
});

describe('summarize', () => {
  it('splits totals into paid and pending in USD', () => {
    const result = summarize([
      { amount: 100, currency: 'USD', status: 'paid' },
      { amount: 100, currency: 'EUR', status: 'pending' },
      { amount: 50000, currency: 'AMD', status: 'pending' },
    ]);
    expect(result).toEqual({ paidUsd: 100, pendingUsd: 238, count: 3 });
  });
});

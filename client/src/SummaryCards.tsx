import type { Summary } from './types';

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export function SummaryCards({ summary }: { summary: Summary }) {
  return (
    <section className="cards">
      <div className="card"><span>Paid</span><strong>{usd(summary.paidUsd)}</strong></div>
      <div className="card"><span>Pending</span><strong>{usd(summary.pendingUsd)}</strong></div>
      <div className="card"><span>Payments</span><strong>{summary.count}</strong></div>
    </section>
  );
}

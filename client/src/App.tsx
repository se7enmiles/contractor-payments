import { usePaymentsData } from './usePaymentsData';
import { SummaryCards } from './SummaryCards';
import { ContractorForm } from './ContractorForm';
import { PaymentForm } from './PaymentForm';
import { PaymentsTable } from './PaymentsTable';

export default function App() {
  const { contractors, payments, summary, currencies, error, reload } = usePaymentsData();
  return (
    <main>
      <h1>Contractor Payments</h1>
      <p className="lead">Track payments to a global team in local currencies, with totals in USD.</p>
      {error && <p className="error">API error: {error}</p>}
      <SummaryCards summary={summary} />
      <div className="forms">
        <ContractorForm currencies={currencies} onSaved={reload} />
        <PaymentForm contractors={contractors} onSaved={reload} />
      </div>
      <PaymentsTable payments={payments} onChanged={reload} />
      <p className="note">Exchange rates are fixed sample values for this demo.</p>
    </main>
  );
}

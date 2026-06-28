import { useGameStore } from '../../state/useGameStore';

export function CustomerQueue() {
  const customers = useGameStore(s => s.queue.customers);

  return (
    <div className="customer-queue">
      {Array.from({ length: 4 }).map((_, i) => {
        const customer = customers[i];
        if (!customer) {
          return (
            <div key={i} className="customer-slot customer-slot--empty">
              <span className="customer-slot__emoji">➖</span>
            </div>
          );
        }
        const patiencePercent = Math.round(customer.patience * 100);
        const patienceClass =
          patiencePercent > 60 ? 'patience--happy' :
          patiencePercent > 30 ? 'patience--annoyed' :
          'patience--angry';

        return (
          <div key={customer.id} className="customer-slot">
            <span className="customer-slot__emoji">🧑</span>
            <span className="customer-slot__order">🍔</span>
            <div className={`patience-bar ${patienceClass}`}>
              <div
                className="patience-bar__fill"
                style={{ width: `${patiencePercent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { useGameStore } from '../../state/useGameStore';

export function ServeArea() {
  const cookedPatties = useGameStore(s => s.kitchen.cookedPatties);
  const hasCustomer = useGameStore(s => s.queue.customers.length > 0);
  const tapServe = useGameStore(s => s.tapServe);
  const canServe = cookedPatties > 0 && hasCustomer;

  return (
    <div className="serve-area">
      <div className="serve-area__holding">
        <span className="serve-area__label">Ready to serve:</span>
        <span className="serve-area__count">
          {Array.from({ length: cookedPatties }).map((_, i) => (
            <span key={i}>🍔</span>
          ))}
          {cookedPatties === 0 && <span className="serve-area__empty">none</span>}
        </span>
      </div>
      <button
        className={`serve-btn ${canServe ? 'serve-btn--active' : 'serve-btn--disabled'}`}
        onClick={tapServe}
        disabled={!canServe}
      >
        📤 SERVE
      </button>
    </div>
  );
}

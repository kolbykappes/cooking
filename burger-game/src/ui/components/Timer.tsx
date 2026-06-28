import { useGameStore } from '../../state/useGameStore';

export function Timer() {
  const timeRemaining = useGameStore(s => s.session.timeRemaining);
  const seconds = Math.ceil(Math.max(0, timeRemaining));
  const urgent = seconds <= 10;

  return (
    <div className={`timer ${urgent ? 'timer--urgent' : ''}`}>
      <span className="timer__icon">⏱️</span>
      <span className="timer__value">{seconds}s</span>
    </div>
  );
}

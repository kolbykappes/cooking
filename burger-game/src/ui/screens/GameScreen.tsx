import { useGameStore } from '../../state/useGameStore';
import { Timer } from '../components/Timer';
import { CustomerQueue } from '../components/CustomerQueue';
import { GrillStation } from '../components/GrillStation';
import { ServeArea } from '../components/ServeArea';

export function GameScreen() {
  const phase = useGameStore(s => s.session.phase);
  const servedCount = useGameStore(s => s.queue.servedCount);
  const targetOrders = useGameStore(s => s.session.targetOrders);
  const countdownTimer = useGameStore(s => s.session.countdownTimer);
  const score = useGameStore(s => s.session.score);

  if (phase === 'countdown') {
    return (
      <div className="game-screen">
        <div className="countdown-overlay">
          <div className="countdown-overlay__level">Level 1</div>
          <div className="countdown-overlay__goal">Serve {targetOrders} burgers!</div>
          <div className="countdown-overlay__number">{Math.ceil(countdownTimer)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="game-screen">
      <div className="top-bar">
        <Timer />
        <div className="progress">
          🎯 {servedCount}/{targetOrders}
        </div>
        <div className="score">
          💰 {score}
        </div>
      </div>
      <CustomerQueue />
      <GrillStation />
      <ServeArea />
    </div>
  );
}

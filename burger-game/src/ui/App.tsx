import { useGameStore } from '../state/useGameStore';
import { GameScreen } from './screens/GameScreen';
import { ResultScreen } from './screens/ResultScreen';

export function App() {
  const phase = useGameStore(s => s.session.phase);
  const startGame = useGameStore(s => s.startGame);

  if (phase === 'won' || phase === 'lost') {
    return (
      <div className="app-container">
        <ResultScreen />
      </div>
    );
  }

  if (phase === 'countdown' || phase === 'playing') {
    return (
      <div className="app-container">
        <GameScreen />
      </div>
    );
  }

  // Initial state — show start screen
  return (
    <div className="app-container">
      <div className="start-screen">
        <div className="start-screen__title">🍔 Burger Rush</div>
        <div className="start-screen__subtitle">Cook. Serve. Repeat.</div>
        <button className="start-btn" onClick={startGame}>
          ▶️ Start Level
        </button>
      </div>
    </div>
  );
}

import { useGameStore } from '../../state/useGameStore';

export function ResultScreen() {
  const phase = useGameStore(s => s.session.phase);
  const score = useGameStore(s => s.session.score);
  const servedCount = useGameStore(s => s.queue.servedCount);
  const lostCount = useGameStore(s => s.queue.lostCount);
  const timeRemaining = useGameStore(s => s.session.timeRemaining);
  const startGame = useGameStore(s => s.startGame);

  const won = phase === 'won';

  return (
    <div className="result-screen">
      <div className="result-screen__header">
        {won ? '🎉 Level Complete!' : '⏰ Time\'s Up!'}
      </div>
      <div className="result-screen__stats">
        <div className="stat">
          <span className="stat__label">Score</span>
          <span className="stat__value">💰 {Math.max(0, score)}</span>
        </div>
        <div className="stat">
          <span className="stat__label">Served</span>
          <span className="stat__value">🍔 {servedCount}</span>
        </div>
        <div className="stat">
          <span className="stat__label">Lost</span>
          <span className="stat__value">😤 {lostCount}</span>
        </div>
        {won && (
          <div className="stat">
            <span className="stat__label">Time left</span>
            <span className="stat__value">⏱️ {Math.ceil(timeRemaining)}s</span>
          </div>
        )}
      </div>
      <button className="play-again-btn" onClick={startGame}>
        🔄 Play Again
      </button>
    </div>
  );
}

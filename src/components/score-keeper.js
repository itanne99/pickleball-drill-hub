import { useState, useEffect } from 'react';

function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div className="flex flex-col items-center gap-4 flex-1">
      <h3 className="text-lg font-medium text-text-secondary">{name}</h3>
      <div className="text-7xl sm:text-8xl font-bold font-mono text-text-primary">
        {score}
      </div>
      <div className="flex gap-3">
        <button
          onClick={onDecrement}
          className="w-16 h-16 rounded-xl bg-surface border border-border text-text-primary text-2xl font-bold hover:bg-surface-elevated active:scale-95 transition-transform duration-150"
          aria-label={`Decrease ${name} score`}
        >
          -1
        </button>
        <button
          onClick={onIncrement}
          className="w-16 h-16 rounded-xl bg-accent text-white text-2xl font-bold hover:bg-accent-hover active:scale-95 transition-transform duration-150"
          aria-label={`Increase ${name} score`}
        >
          +1
        </button>
      </div>
    </div>
  );
}

function loadState() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem('drillcourt-score');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function saveState(state) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('drillcourt-score', JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export default function ScoreKeeper() {
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [game, setGame] = useState(1);
  const [setNumber, setSetNumber] = useState(1);

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setScore1(saved.score1 ?? 0);
      setScore2(saved.score2 ?? 0);
      setGame(saved.game ?? 1);
      setSetNumber(saved.setNumber ?? 1);
    }
  }, []);

  useEffect(() => {
    saveState({ score1, score2, game, setNumber });
  }, [score1, score2, game, setNumber]);

  const resetScores = () => {
    setScore1(0);
    setScore2(0);
  };

  const newGame = () => {
    resetScores();
    setGame((g) => g + 1);
  };

  const newSet = () => {
    resetScores();
    setGame(1);
    setSetNumber((s) => s + 1);
  };

  return (
    <div className="space-y-8">
      <div className="text-center text-text-secondary">
        <p className="text-sm">
          Set {setNumber} • Game {game}
        </p>
      </div>

      <div className="flex gap-6 justify-center">
        <PlayerScore
          name="Player 1"
          score={score1}
          onIncrement={() => setScore1((s) => s + 1)}
          onDecrement={() => setScore1((s) => Math.max(0, s - 1))}
        />
        <PlayerScore
          name="Player 2"
          score={score2}
          onIncrement={() => setScore2((s) => s + 1)}
          onDecrement={() => setScore2((s) => Math.max(0, s - 1))}
        />
      </div>

      <div className="space-y-3">
        <button
          onClick={resetScores}
          className="btn-secondary w-full"
        >
          Reset Scores
        </button>
        <button
          onClick={newGame}
          className="btn-secondary w-full"
        >
          New Game
        </button>
        <button
          onClick={newSet}
          className="btn-secondary w-full"
        >
          New Set
        </button>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';

const SCORING_TYPES = ['simple', 'rally', 'traditional'];
const TARGET_SCORES = [11, 15, 21];

function TeamScore({ name, score, onIncrement, onDecrement, isServing, showServeToggle, onToggleServe }) {
  return (
    <div className="flex flex-col items-center gap-4 flex-1">
      <div className="flex items-center gap-2">
        {showServeToggle && (
          <button
            onClick={onToggleServe}
            className={`w-3 h-3 rounded-full transition-colors duration-150 ${isServing ? 'bg-accent' : 'bg-border hover:bg-text-tertiary'}`}
            aria-label={isServing ? `${name} is serving. Tap to switch serve.` : `Tap to give serve to ${name}`}
            title={isServing ? 'Serving - tap to switch' : 'Tap to give serve'}
          />
        )}
        <h3 className="text-lg font-medium text-text-secondary">{name}</h3>
      </div>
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

function ConfirmDialog({ title, message, onConfirm, onCancel, confirmLabel = 'Confirm' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-sm space-y-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-secondary flex-1 text-error">
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function GameOverOverlay({ winner, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-sm space-y-4 text-center">
        <h3 className="text-2xl font-bold text-success">{winner}</h3>
        <p className="text-text-secondary">Start the next game?</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1">
            Stay
          </button>
          <button onClick={onConfirm} className="btn-primary flex-1">
            Next Game
          </button>
        </div>
      </div>
    </div>
  );
}

function MatchOverOverlay({ winner, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="card w-full max-w-sm space-y-4 text-center">
        <h3 className="text-2xl font-bold text-success">{winner}</h3>
        <p className="text-text-secondary">Start a new match?</p>
        <button onClick={onConfirm} className="btn-primary w-full">
          New Match
        </button>
      </div>
    </div>
  );
}

function loadState() {
  if (globalThis.window === undefined) return;
  try {
    const saved = localStorage.getItem('drillcourt-score');
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return;
  }
}

function saveState(state) {
  if (globalThis.window === undefined) return;
  try {
    localStorage.setItem('drillcourt-score', JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function checkGameOver(score1, score2, targetScore) {
  if (score1 < targetScore && score2 < targetScore) return;
  if (Math.abs(score1 - score2) >= 2) {
    return score1 > score2 ? 'Team 1' : 'Team 2';
  }
}

export default function ScoreKeeper() {
  const saved = globalThis.window ? loadState() : undefined;
  const [score1, setScore1] = useState(saved?.score1 ?? 0);
  const [score2, setScore2] = useState(saved?.score2 ?? 0);
  const [game, setGame] = useState(saved?.game ?? 1);
  const [setNumber, setSetNumber] = useState(saved?.setNumber ?? 1);
  const [team1Games, setTeam1Games] = useState(saved?.team1Games ?? 0);
  const [team2Games, setTeam2Games] = useState(saved?.team2Games ?? 0);
  const [scoringType, setScoringType] = useState(saved?.scoringType ?? 'simple');
  const [targetScore, setTargetScore] = useState(saved?.targetScore ?? 11);
  const [servingTeam, setServingTeam] = useState(saved?.servingTeam ?? 1);
  const [confirmAction, setConfirmAction] = useState();
  const [gameOverWinner, setGameOverWinner] = useState();
  const [matchOverWinner, setMatchOverWinner] = useState();

  useEffect(() => {
    saveState({
      score1,
      score2,
      game,
      setNumber,
      team1Games,
      team2Games,
      scoringType,
      targetScore,
      servingTeam,
    });
  }, [score1, score2, game, setNumber, team1Games, team2Games, scoringType, targetScore, servingTeam]);

  const incrementScore = (team) => {
    if (scoringType === 'traditional' && team !== servingTeam) return;

    if (team === 1) {
      setScore1((s) => s + 1);
      if (scoringType === 'traditional') setServingTeam(1);
    } else {
      setScore2((s) => s + 1);
      if (scoringType === 'traditional') setServingTeam(2);
    }
  };

  const decrementScore = (team) => {
    if (team === 1) {
      setScore1((s) => Math.max(0, s - 1));
    } else {
      setScore2((s) => Math.max(0, s - 1));
    }
  };

  const handleIncrement = (team) => {
    incrementScore(team);
    const newScore1 = team === 1 ? score1 + 1 : score1;
    const newScore2 = team === 2 ? score2 + 1 : score2;
    const winner = checkGameOver(newScore1, newScore2, targetScore);
    if (winner) {
      setGameOverWinner(winner);
    }
  };

  const handleNextGame = () => {
    const winner = gameOverWinner;
    if (winner === 'Team 1') {
      setTeam1Games((g) => g + 1);
    } else {
      setTeam2Games((g) => g + 1);
    }

    setScore1(0);
    setScore2(0);
    setGame((g) => g + 1);
    setGameOverWinner(undefined);

    const newTeam1Games = winner === 'Team 1' ? team1Games + 1 : team1Games;
    const newTeam2Games = winner === 'Team 2' ? team2Games + 1 : team2Games;
    if (newTeam1Games >= 2 || newTeam2Games >= 2) {
      setMatchOverWinner(winner);
    }
  };

  const handleNewMatch = () => {
    setScore1(0);
    setScore2(0);
    setGame(1);
    setSetNumber((s) => s + 1);
    setTeam1Games(0);
    setTeam2Games(0);
    setServingTeam(1);
    setMatchOverWinner(undefined);
  };

  const handleResetGame = () => {
    setScore1(0);
    setScore2(0);
    setConfirmAction(undefined);
  };

  const handleNewGameManual = () => {
    setScore1(0);
    setScore2(0);
    setGame((g) => g + 1);
    setConfirmAction(undefined);
  };

  const handleNewMatchManual = () => {
    handleNewMatch();
    setConfirmAction(undefined);
  };

  const handleTargetScoreChange = (newTarget) => {
    setTargetScore(newTarget);
    setScore1(0);
    setScore2(0);
  };

  const handleScoringTypeChange = (newType) => {
    setScoringType(newType);
    setScore1(0);
    setScore2(0);
  };

  const isServing = (team) => scoringType === 'traditional' && servingTeam === team;

  const getConfirmTitle = () => {
    if (confirmAction === 'reset') return 'Reset scores?';
    if (confirmAction === 'newGame') return 'Start new game?';
    return 'Start new match?';
  };

  const getConfirmMessage = () => {
    if (confirmAction === 'reset') return 'Reset scores to 0-0? This cannot be undone.';
    if (confirmAction === 'newGame') return 'Start a new game? Current scores will be lost.';
    return 'Start a new match? All progress will be lost.';
  };

  const getConfirmHandler = () => {
    if (confirmAction === 'reset') return handleResetGame;
    if (confirmAction === 'newGame') return handleNewGameManual;
    return handleNewMatchManual;
  };

  const getConfirmLabel = () => (confirmAction === 'reset' ? 'Reset' : 'Start');

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs font-medium text-text-secondary mb-1">
            Scoring
          </label>
          <select
            value={scoringType}
            onChange={(event_) => handleScoringTypeChange(event_.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-text-primary text-sm"
          >
            {SCORING_TYPES.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-text-secondary mb-1">
            Target
          </label>
          <select
            value={targetScore}
            onChange={(event_) => handleTargetScoreChange(Number(event_.target.value))}
            className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-text-primary text-sm"
          >
            {TARGET_SCORES.map((score) => (
              <option key={score} value={score}>
                {score}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-center text-text-secondary">
        <p className="text-sm">
          Set {setNumber} • Game {game} • First to {targetScore} (win by 2)
        </p>
        {(team1Games > 0 || team2Games > 0) && (
          <p className="text-xs mt-1">
            Games: Team 1 ({team1Games}) - Team 2 ({team2Games})
          </p>
        )}
      </div>

      <div className="flex gap-6 justify-center">
        <TeamScore
          name="Team 1"
          score={score1}
          onIncrement={() => handleIncrement(1)}
          onDecrement={() => decrementScore(1)}
          isServing={isServing(1)}
          showServeToggle={scoringType === 'traditional'}
          onToggleServe={() => setServingTeam(isServing(1) ? 2 : 1)}
        />
        <TeamScore
          name="Team 2"
          score={score2}
          onIncrement={() => handleIncrement(2)}
          onDecrement={() => decrementScore(2)}
          isServing={isServing(2)}
          showServeToggle={scoringType === 'traditional'}
          onToggleServe={() => setServingTeam(isServing(2) ? 1 : 2)}
        />
      </div>

      <div className="space-y-3">
        <button
          onClick={() => setConfirmAction('reset')}
          className="btn-secondary w-full"
        >
          Reset Game
        </button>
        <button
          onClick={() => setConfirmAction('newGame')}
          className="btn-secondary w-full"
        >
          New Game
        </button>
        <button
          onClick={() => setConfirmAction('newMatch')}
          className="btn-secondary w-full"
        >
          New Match
        </button>
      </div>

      {confirmAction && (
        <ConfirmDialog
          title={getConfirmTitle()}
          message={getConfirmMessage()}
          onConfirm={getConfirmHandler()}
          onCancel={() => setConfirmAction(undefined)}
          confirmLabel={getConfirmLabel()}
        />
      )}

      {gameOverWinner && (
        <GameOverOverlay
          winner={`${gameOverWinner} wins Game ${game}!`}
          onConfirm={handleNextGame}
          onCancel={() => setGameOverWinner(undefined)}
        />
      )}

      {matchOverWinner && (
        <MatchOverOverlay
          winner={`${matchOverWinner} wins the match!`}
          onConfirm={handleNewMatch}
        />
      )}
    </div>
  );
}

import { useState, useMemo } from 'react';
import drills from '../data/drills.json';
import WorkoutRunner from './workout-runner';
import Modal from './modal';

const CATEGORIES = ['all', 'volleys', 'dinks', 'serves', 'groundstrokes', 'footwork'];
const DIFFICULTIES = ['all', 'beginner', 'intermediate', 'advanced'];

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  return `${mins}m`;
}

function DrillCard({ drill, onAddToWorkout, isInWorkout }) {
  const difficultyColors = {
    beginner: 'text-success',
    intermediate: 'text-warning',
    advanced: 'text-error',
  };

  return (
    <article className="card space-y-3">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-text-primary">{drill.name}</h3>
        <span className={`text-xs font-medium uppercase tracking-wide ${difficultyColors[drill.difficulty]}`}>
          {drill.difficulty}
        </span>
      </div>
      <p className="text-sm text-text-secondary">{drill.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-text-tertiary">
          {formatDuration(drill.duration)} • {drill.steps?.length || 0} steps
        </span>
        <button
          onClick={() => onAddToWorkout(drill)}
          disabled={isInWorkout}
          className={`text-sm font-medium transition-colors ${
            isInWorkout
              ? 'text-text-tertiary cursor-not-allowed'
              : 'text-accent hover:text-accent-hover'
          }`}
        >
          {isInWorkout ? 'Added' : 'Add to Workout'}
        </button>
      </div>
    </article>
  );
}

export default function DrillLibrary() {
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [workout, setWorkout] = useState([]);
  const [isRunningWorkout, setIsRunningWorkout] = useState(false);

  const filteredDrills = useMemo(() => {
    return drills.filter((drill) => {
      const matchCategory = category === 'all' || drill.category === category;
      const matchDifficulty = difficulty === 'all' || drill.difficulty === difficulty;
      return matchCategory && matchDifficulty;
    });
  }, [category, difficulty]);

  const addToWorkout = (drill) => {
    setWorkout((previous) => {
      if (previous.some((d) => d.id === drill.id)) return previous;
      return [...previous, drill];
    });
  };

  const removeFromWorkout = (drillId) => {
    setWorkout((previous) => previous.filter((d) => d.id !== drillId));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Category
          </label>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                  category === cat
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary border border-border hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Difficulty
          </label>
          <div className="flex gap-2 flex-wrap">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                  difficulty === diff
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary border border-border hover:text-text-primary'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {workout.length > 0 && (
        <div className="card bg-surface-elevated">
          <h3 className="text-sm font-medium text-text-primary mb-3">
            Workout ({workout.length} drills)
          </h3>
          <div className="space-y-2">
            {workout.map((drill) => (
              <div key={drill.id} className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">{drill.name}</span>
                <button
                  onClick={() => removeFromWorkout(drill.id)}
                  className="text-error hover:text-error/80 transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => setIsRunningWorkout(true)}
            className="btn-primary w-full mt-3"
          >
            Start Workout ({workout.length} drills)
          </button>
        </div>
      )}

      <div className="space-y-4">
        {filteredDrills.map((drill) => (
          <DrillCard
            key={drill.id}
            drill={drill}
            onAddToWorkout={addToWorkout}
            isInWorkout={workout.some((d) => d.id === drill.id)}
          />
        ))}
        {filteredDrills.length === 0 && (
          <p className="text-center text-text-tertiary py-8">No drills match your filters</p>
        )}
      </div>

      <Modal
        isOpen={isRunningWorkout}
        onClose={() => setIsRunningWorkout(false)}
        size="lg"
        title="Workout"
        closeOnBackdrop={false}
      >
        <div className="max-h-[60vh] overflow-y-auto">
          <WorkoutRunner workout={workout} onExit={() => setIsRunningWorkout(false)} />
        </div>
      </Modal>
    </div>
  );
}

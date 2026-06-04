import { useState, useMemo } from 'react';
import drills from '../data/drills.json';
import WorkoutRunner from './workout-runner';
import { Button, FilterPills, Badge, Modal, EmptyState } from '@/components/ui';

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
        <Badge variant={difficultyColors[drill.difficulty]}>{drill.difficulty}</Badge>
      </div>
      <p className="text-sm text-text-secondary">{drill.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-text-tertiary">
          {formatDuration(drill.duration)} • {drill.steps?.length || 0} steps
        </span>
        <Button variant="ghost" size="sm" onClick={() => onAddToWorkout(drill)} disabled={isInWorkout}>
          {isInWorkout ? 'Added' : 'Add to Workout'}
        </Button>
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
        <FilterPills options={CATEGORIES} value={category} onChange={setCategory} capitalize />
        <FilterPills options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} capitalize />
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
                <Button variant="ghost" size="sm" onClick={() => removeFromWorkout(drill.id)}>
                  Remove
                </Button>
              </div>
            ))}
          </div>
          <Button variant="primary" fullWidth onClick={() => setIsRunningWorkout(true)}>
            Start Workout ({workout.length} drills)
          </Button>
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
          <EmptyState icon="search" title="No drills found" description="Try changing your filters" />
        )}
      </div>

      <Modal open={isRunningWorkout} onClose={() => setIsRunningWorkout(false)} title="Workout Runner">
        <WorkoutRunner workout={workout} onExit={() => setIsRunningWorkout(false)} />
      </Modal>
    </div>
  );
}

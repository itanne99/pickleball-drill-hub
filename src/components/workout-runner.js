import { useState, useEffect, useRef } from 'react';

function formatTime(seconds) {
  if (seconds === undefined) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function WorkoutRunner({ workout, onExit }) {
  const [currentDrillIndex, setCurrentDrillIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState();
  const [isRunning, setIsRunning] = useState(false);
  const timerReference = useRef(undefined);

  const currentDrill = workout[currentDrillIndex];
  const currentStep = currentDrill?.steps?.[currentStepIndex];

  useEffect(() => {
    if (!isRunning || !currentStep) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTimeLeft(currentStep.duration);

    timerReference.current = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          if (currentStepIndex < currentDrill.steps.length - 1) {
            setCurrentStepIndex((index) => index + 1);
            return currentDrill.steps[currentStepIndex + 1].duration;
          } else if (currentDrillIndex < workout.length - 1) {
            setCurrentDrillIndex((index) => index + 1);
            setCurrentStepIndex(0);
            return workout[currentDrillIndex + 1].steps[0].duration;
          } else {
            setIsRunning(false);
            return 0;
          }
        }
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timerReference.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, currentDrillIndex, currentStepIndex, currentDrill, workout]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const skip = () => {
    if (currentStepIndex < currentDrill.steps.length - 1) {
      setCurrentStepIndex((index) => index + 1);
    } else if (currentDrillIndex < workout.length - 1) {
      setCurrentDrillIndex((index) => index + 1);
      setCurrentStepIndex(0);
    } else {
      setIsRunning(false);
    }
  };

  const progress = currentStep
    ? ((currentStep.duration - timeLeft) / currentStep.duration) * 100
    : 0;

  if (!currentDrill) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary mb-4">No drills in workout</p>
        <button onClick={onExit} className="btn-primary">
          Back to Library
        </button>
      </div>
    );
  }

  if (!isRunning && timeLeft === undefined) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            Ready to Start?
          </h2>
          <p className="text-text-secondary">
            {workout.length} drills • {workout.reduce((sum, d) => sum + d.duration, 0) / 60} minutes
          </p>
        </div>
        <div className="space-y-3">
          {workout.map((drill, index) => (
            <div key={drill.id} className="card">
              <p className="font-medium text-text-primary">{drill.name}</p>
              <p className="text-sm text-text-secondary">{drill.description}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button onClick={onExit} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={start} className="btn-primary flex-1">
            Start Workout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-sm text-text-secondary mb-1">
          Drill {currentDrillIndex + 1} of {workout.length}
        </p>
        <h2 className="text-2xl font-bold text-text-primary mb-1">
          {currentDrill.name}
        </h2>
        {currentStep && (
          <p className="text-lg text-accent">{currentStep.name}</p>
        )}
      </div>

      {currentStep && (
        <div className="text-center">
          <p className="text-sm text-text-secondary mb-2">{currentStep.description}</p>
          <div className="text-6xl font-bold font-mono text-text-primary mb-4">
            {formatTime(timeLeft)}
          </div>
          <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
            <div
              className="bg-accent h-full transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onExit} className="btn-secondary flex-1">
          Exit
        </button>
        {isRunning ? (
          <button onClick={pause} className="btn-secondary flex-1">
            Pause
          </button>
        ) : (
          <button onClick={start} className="btn-primary flex-1">
            Resume
          </button>
        )}
        <button onClick={skip} className="btn-secondary flex-1">
          Skip
        </button>
      </div>
    </div>
  );
}

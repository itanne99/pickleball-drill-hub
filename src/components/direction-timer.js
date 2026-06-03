import { useState, useEffect, useCallback, useRef } from 'react';

const DURATIONS = [
  { label: '30s', value: 30 },
  { label: '1m', value: 60 },
  { label: '2m', value: 120 },
  { label: '5m', value: 300 },
];

const INTERVALS = [
  { label: '1s', value: 1000 },
  { label: '2s', value: 2000 },
  { label: '3s', value: 3000 },
  { label: '5s', value: 5000 },
];

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export default function DirectionTimer() {
  const [duration, setDuration] = useState(120);
  const [intervalMs, setIntervalMs] = useState(2000);
  const [timeLeft, setTimeLeft] = useState();
  const [direction, setDirection] = useState();
  const isRunningReference = useRef(false);
  const timerReference = useRef(null);
  const countdownReference = useRef(null);

  const start = useCallback(() => {
    setTimeLeft(duration);
    setDirection(Math.random() < 0.5 ? 'L' : 'R');
    isRunningReference.current = true;
  }, [duration]);

  const stop = useCallback(() => {
    isRunningReference.current = false;
    clearInterval(timerReference.current);
    clearInterval(countdownReference.current);
    setTimeLeft(undefined);
    setDirection(undefined);
  }, []);

  useEffect(() => {
    if (timeLeft === undefined) return;

    timerReference.current = setInterval(() => {
      setDirection(Math.random() < 0.5 ? 'L' : 'R');
    }, intervalMs);

    countdownReference.current = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous === undefined || previous <= 1) {
          isRunningReference.current = false;
          clearInterval(timerReference.current);
          clearInterval(countdownReference.current);
          return;
        }
        return previous - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerReference.current);
      clearInterval(countdownReference.current);
    };
  }, [timeLeft, intervalMs]);

  const isRunning = timeLeft !== undefined;

  if (isRunning) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="text-7xl sm:text-8xl font-bold text-accent mb-8 select-none">
          {direction}
        </div>
        <div className="text-3xl font-mono text-text-secondary mb-12">
          {formatTime(timeLeft)}
        </div>
        <button
          onClick={stop}
          className="btn-primary w-full max-w-xs"
        >
          Stop
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <label className="block text-sm font-medium text-text-secondary">
          Duration
        </label>
        <div className="flex gap-2 flex-wrap">
          {DURATIONS.map((d) => (
            <button
              key={d.value}
              onClick={() => setDuration(d.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                duration === d.value
                  ? 'bg-accent text-white'
                  : 'bg-surface text-text-secondary border border-border hover:text-text-primary'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-text-secondary">
          Switch Interval
        </label>
        <div className="flex gap-2 flex-wrap">
          {INTERVALS.map((item) => (
            <button
              key={item.value}
              onClick={() => setIntervalMs(item.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                intervalMs === item.value
                  ? 'bg-accent text-white'
                  : 'bg-surface text-text-secondary border border-border hover:text-text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={start}
        className="btn-primary w-full"
      >
        Start
      </button>
    </div>
  );
}

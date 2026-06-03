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
  const [timeLeft, setTimeLeft] = useState(null);
  const [direction, setDirection] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  const randomDirection = useCallback(() => {
    return Math.random() < 0.5 ? 'L' : 'R';
  }, []);

  const start = useCallback(() => {
    setTimeLeft(duration);
    setDirection(randomDirection());
    setIsRunning(true);
  }, [duration, randomDirection]);

  const stop = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(countdownRef.current);
    setIsRunning(false);
    setTimeLeft(null);
    setDirection(null);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setDirection(randomDirection());
    }, intervalMs);

    countdownRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stop();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(countdownRef.current);
    };
  }, [isRunning, intervalMs, randomDirection, stop]);

  if (isRunning) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh]">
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

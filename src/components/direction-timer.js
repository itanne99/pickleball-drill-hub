import { useState, useEffect, useCallback, useRef } from 'react';
import { Button, FilterPills } from '@/components/ui';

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
  const [isRunning, setIsRunning] = useState(false);
  const timerReference = useRef(null);
  const countdownReference = useRef(null);

  const randomDirection = useCallback(() => {
    return Math.random() < 0.5 ? 'L' : 'R';
  }, []);

  const start = useCallback(() => {
    setTimeLeft(duration);
    setDirection(randomDirection());
    setIsRunning(true);
  }, [duration, randomDirection]);

  const stop = useCallback(() => {
    clearInterval(timerReference.current);
    clearInterval(countdownReference.current);
    setIsRunning(false);
    setTimeLeft(undefined);
    setDirection(undefined);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    timerReference.current = setInterval(() => {
      setDirection(randomDirection());
    }, intervalMs);

    countdownReference.current = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          stop();
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerReference.current);
      clearInterval(countdownReference.current);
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
        <Button variant="primary" fullWidth onClick={stop}>Stop</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <label className="block text-sm font-medium text-text-secondary">
          Duration
        </label>
        <FilterPills options={DURATIONS.map(d => ({ label: d.label, value: d.value }))} value={duration} onChange={setDuration} />
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-text-secondary">
          Switch Interval
        </label>
        <FilterPills options={INTERVALS.map(item => ({ label: item.label, value: item.value }))} value={intervalMs} onChange={setIntervalMs} />
      </div>

      <Button variant="primary" fullWidth onClick={start}>Start</Button>
    </div>
  );
}

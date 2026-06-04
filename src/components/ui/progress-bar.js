export default function ProgressBar({ value = 0, className = '' }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full bg-surface rounded-full h-2 overflow-hidden ${className}`.trim()}>
      <div
        className="bg-accent h-full transition-all duration-150 ease-linear"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

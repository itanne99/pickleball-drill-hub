export default function FilterPills({ options = [], value, onChange, capitalize, className = '' }) {
  const normalized = options.map(opt => typeof opt === 'string' ? { label: opt, value: opt } : opt);
  
  return (
    <div className={`flex gap-2 flex-wrap ${className}`.trim()}>
      {normalized.map(({ label, value: optValue }) => (
        <button
          key={optValue}
          onClick={() => onChange(optValue)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${capitalize ? 'capitalize' : ''} ${value === optValue ? 'bg-accent text-white' : 'bg-surface text-text-secondary border border-border hover:text-text-primary'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

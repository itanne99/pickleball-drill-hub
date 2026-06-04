import { ChevronDown } from 'lucide-react';
import Icon from './icon';

export default function Select({ label, options = [], value, onChange, className = '', ...rest }) {
  const normalized = options.map(opt => typeof opt === 'string' ? { label: opt.charAt(0).toUpperCase() + opt.slice(1), value: opt } : opt);
  
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-text-secondary">{label}</label>}
      <div className="relative">
        <select
          value={value}
          onChange={(event_) => onChange?.(event_.target.value)}
          className={`h-11 w-full px-3.5 pr-10 rounded-lg bg-surface border border-border text-text-primary text-sm appearance-none focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors ${className}`.trim()}
          {...rest}
        >
          {normalized.map(({ label, value }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <Icon icon={ChevronDown} size="sm" color="tertiary" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
}

import Icon from './icon';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function Stat({ label, value, mono, trend, className = '' }) {
  return (
    <div className={`flex flex-col ${className}`.trim()}>
      {label && <span className="text-xs text-text-tertiary mb-1">{label}</span>}
      <div className="flex items-baseline gap-1.5">
        <span className={`text-3xl font-bold text-text-primary ${mono ? 'font-mono' : ''}`}>
          {value}
        </span>
        {trend === 'up' && <Icon icon={TrendingUp} size="sm" color="success" />}
        {trend === 'down' && <Icon icon={TrendingDown} size="sm" color="error" />}
      </div>
    </div>
  );
}

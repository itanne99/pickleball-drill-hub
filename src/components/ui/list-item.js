import { ChevronRight } from 'lucide-react';
import Icon from './icon';

export default function ListItem({ title, subtitle, onClick, trailing, className = '' }) {
  const content = (
    <div className={`flex items-center gap-4 py-3 ${onClick ? 'cursor-pointer hover:bg-surface-elevated' : ''} ${className}`.trim()}>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-primary">{title}</p>
        {subtitle && <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      {trailing === 'chevron' && <Icon icon={ChevronRight} size="sm" color="tertiary" />}
      {trailing !== 'chevron' && trailing}
    </div>
  );

  if (onClick) {
    return <button onClick={onClick} className="w-full text-left">{content}</button>;
  }
  return content;
}

import * as icons from 'lucide-react';
import Icon from './icon';

export default function EmptyState({ icon, title, description, action, className = '' }) {
  const IconComponent = icon && icons[icon.charAt(0).toUpperCase() + icon.slice(1)];
  
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-center ${className}`.trim()}>
      {IconComponent && <Icon icon={IconComponent} size="xl" color="tertiary" className="mb-4" />}
      {title && <h3 className="text-lg font-semibold text-text-primary mb-1">{title}</h3>}
      {description && <p className="text-sm text-text-secondary max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

import { createElement } from 'react';

const SIZES = { sm: 16, md: 20, lg: 24, xl: 32 };
const COLORS = {
  default: 'text-text-primary',
  accent: 'text-accent',
  secondary: 'text-text-secondary',
  tertiary: 'text-text-tertiary',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
};

export default function Icon({ icon: IconComponent, size = 'md', color = 'default', className = '' }) {
  const px = SIZES[size] || size;
  return createElement(IconComponent, {
    size: px,
    strokeWidth: 1.5,
    className: `${COLORS[color] || ''} ${className}`.trim(),
  });
}

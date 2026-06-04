const VARIANTS = {
  primary: 'bg-accent-subtle text-accent-text border-accent/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  error: 'bg-error/10 text-error border-error/20',
};

export default function Badge({ variant = 'primary', children, className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${VARIANTS[variant]} ${className}`.trim()}>
      {children}
    </span>
  );
}

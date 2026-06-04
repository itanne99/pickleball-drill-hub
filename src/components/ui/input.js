export default function Input({ label, error, helperText, className = '', ...rest }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-text-secondary">{label}</label>}
      <input
        className={`h-11 px-3.5 rounded-lg bg-surface border text-text-primary text-sm placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors ${error ? 'border-error focus:border-error focus:ring-error/25' : 'border-border'} ${className}`.trim()}
        {...rest}
      />
      {error && <span className="text-xs text-error">{error}</span>}
      {helperText && !error && <span className="text-xs text-text-tertiary">{helperText}</span>}
    </div>
  );
}

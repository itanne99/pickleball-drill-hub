import { useEffect } from 'react';
import { X } from 'lucide-react';
import Icon from './icon';

function Actions({ children }) {
  return <div className="flex gap-3 mt-6">{children}</div>;
}

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const handleEscape = (event_) => { if (event_.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl p-6 w-full max-w-md" onClick={(event_) => event_.stopPropagation()}>
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
            <button onClick={onClose} className="p-1 -mr-1 text-text-tertiary hover:text-text-primary transition-colors">
              <Icon icon={X} size="sm" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

Modal.Actions = Actions;

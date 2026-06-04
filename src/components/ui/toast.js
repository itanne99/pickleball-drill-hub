import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import Icon from './icon';

const ToastContext = createContext();

const ICONS = { success: CheckCircle, error: XCircle, info: Info };
const COLORS = { success: 'text-success', error: 'text-error', info: 'text-accent' };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(previous => [...previous, { id, message, type }]);
    setTimeout(() => setToasts(previous => previous.filter(t => t.id !== id)), 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(previous => previous.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map(({ id, message, type }) => (
          <div key={id} className="bg-surface-elevated border border-border rounded-lg px-4 py-3 shadow-lg flex items-center gap-3 pointer-events-auto min-w-[280px]">
            <Icon icon={ICONS[type]} size="sm" color={type} />
            <span className="text-sm text-text-primary flex-1">{message}</span>
            <button onClick={() => removeToast(id)} className="text-text-tertiary hover:text-text-primary">
              <Icon icon={X} size="sm" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  return {
    success: (message) => context.addToast(message, 'success'),
    error: (message) => context.addToast(message, 'error'),
    info: (message) => context.addToast(message, 'info'),
  };
}

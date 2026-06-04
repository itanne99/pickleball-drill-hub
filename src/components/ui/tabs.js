import { createContext, useContext } from 'react';

const TabsContext = createContext();

function Tab({ value, children }) {
  const { value: selected, onChange } = useContext(TabsContext);
  const isActive = selected === value;
  
  return (
    <button
      onClick={() => onChange(value)}
      className={`h-12 px-4 text-sm font-medium border-b-2 transition-colors ${isActive ? 'border-accent text-text-primary' : 'border-transparent text-text-tertiary hover:text-text-secondary'}`}
    >
      {children}
    </button>
  );
}

export default function Tabs({ value, onChange, children, className = '' }) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div className={`flex gap-1 border-b border-border ${className}`.trim()}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

Tabs.Tab = Tab;

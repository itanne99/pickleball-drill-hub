import Link from 'next/link';
import { useRouter } from 'next/router';
import * as icons from 'lucide-react';
import Icon from './icon';

export default function BottomNav({ items = [] }) {
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-40 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16">
        {items.map(({ icon, label, href }) => {
          const IconComponent = icons[icon.charAt(0).toUpperCase() + icon.slice(1)];
          const isActive = router.pathname === href;
          
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors ${isActive ? 'text-accent' : 'text-text-tertiary hover:text-text-secondary'}`}
            >
              {IconComponent && <Icon icon={IconComponent} size="sm" color={isActive ? 'accent' : 'tertiary'} />}
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

import Link from 'next/link';
import { useRouter } from 'next/router';
import { Icon } from '@/components/ui';
import { ArrowLeft } from 'lucide-react';

export default function Layout({ children, title, showBack = true }) {
  const router = useRouter();
  const isHome = router.pathname === '/';

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center gap-4 px-4 py-3">
          {!isHome && showBack && (
            <button
              onClick={() => router.push('/')}
              className="p-2 -ml-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Back to dashboard"
            >
              <Icon icon={ArrowLeft} size="lg" />
            </button>
          )}
          <h1 className="text-xl font-semibold tracking-tight">
            {isHome ? (
              <Link href="/" className="text-text-primary hover:text-accent transition-colors">
                DrillCourt
              </Link>
            ) : (
              title
            )}
          </h1>
        </div>
      </header>
      <main className="px-4 py-6 pb-24">
        {children}
      </main>
    </div>
  );
}

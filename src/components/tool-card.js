import Link from 'next/link';

export default function ToolCard({ title, description, icon, href }) {
  return (
    <Link href={href} className="block">
      <article className="card flex items-center gap-4 min-h-[120px] hover:bg-surface-elevated active:bg-surface-elevated transition-colors">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-accent-subtle text-accent">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold text-text-primary mb-1">{title}</h2>
          <p className="text-sm text-text-secondary line-clamp-2">{description}</p>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="flex-shrink-0 text-text-tertiary"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </article>
    </Link>
  );
}

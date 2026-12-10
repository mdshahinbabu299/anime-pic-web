import type { ReactNode } from 'react';
import { ImageOff, SearchX } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-card/50 p-12 text-center">
      <div className="rounded-full bg-surface p-4 text-muted">{icon ?? <ImageOff className="h-6 w-6" aria-hidden />}</div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {description && <p className="max-w-sm text-sm text-muted">{description}</p>}
      {action}
    </div>
  );
}

export function NoResults({ query }: { query: string }) {
  return (
    <EmptyState
      icon={<SearchX className="h-6 w-6" aria-hidden />}
      title={`No results for "${query}"`}
      description="Try a different character name or filter."
    />
  );
}

import { useEffect, useRef } from 'react';
import { RefreshCw, TriangleAlert } from 'lucide-react';
import type { ApiImage } from '../../types/api';
import { ImageCard } from './ImageCard';
import { SkeletonGrid } from './SkeletonGrid';
import { EmptyState } from '../common/EmptyState';

interface MasonryGalleryProps {
  images: ApiImage[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  relaxed: boolean;
  onOpen: (image: ApiImage) => void;
  onLoadMore: () => void;
}

export function MasonryGallery({
  images,
  loading,
  loadingMore,
  error,
  hasMore,
  relaxed,
  onOpen,
  onLoadMore,
}: MasonryGalleryProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore || loading || loadingMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore();
      },
      { rootMargin: '600px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, loadingMore, onLoadMore]);

  if (loading) return <SkeletonGrid count={16} />;

  if (error && images.length === 0) {
    return (
      <EmptyState
        icon={<TriangleAlert className="h-6 w-6" aria-hidden />}
        title="Couldn't load images"
        description={error}
        action={
          <button
            onClick={() => window.location.reload()}
            className="mt-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent/80"
          >
            Retry
          </button>
        }
      />
    );
  }

  if (images.length === 0) {
    return <EmptyState title="No images found" description="Try different filters — the pool may be limited for this combination." />;
  }

  return (
    <section aria-label="Image gallery">
      {relaxed && (
        <p className="mb-4 flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-2 text-xs text-accent">
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden />
          The requested quality tier couldn't be fully satisfied — some images below the selected tier are shown.
        </p>
      )}
      {error && (
        <p className="mb-4 rounded-xl bg-accent2/10 px-4 py-2 text-xs text-accent2">{error}</p>
      )}
      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 xl:columns-5">
        {images.map((img) => (
          <ImageCard key={img.id} image={img} onOpen={onOpen} />
        ))}
      </div>
      <div ref={sentinelRef} className="h-4" aria-hidden />
      {loadingMore && (
        <div className="mt-4 flex justify-center py-4">
          <RefreshCw className="h-6 w-6 animate-spin text-accent" aria-label="Loading more images" />
        </div>
      )}
      {hasMore && !loadingMore && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={onLoadMore}
            className="rounded-full bg-card px-6 py-2.5 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-accent hover:ring-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Load more
          </button>
        </div>
      )}
    </section>
  );
}

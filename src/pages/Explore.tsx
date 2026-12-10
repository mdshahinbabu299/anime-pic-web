import { useState } from 'react';
import type { ApiImage, Quality, Gender, SortMode } from '../types/api';
import { useImages } from '../hooks/useImages';
import { MasonryGallery } from '../components/gallery/MasonryGallery';
import { Lightbox } from '../components/preview/Lightbox';

const QUALITIES: { value: Quality; label: string }[] = [
  { value: '4k', label: '4K' },
  { value: '2k', label: '2K' },
  { value: 'fhd', label: 'FHD' },
  { value: 'any', label: 'Any' },
];

const GENDERS: { value: Gender; label: string }[] = [
  { value: 'any', label: 'All' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
];

const SORTS: { value: SortMode; label: string }[] = [
  { value: 'score', label: 'Score' },
  { value: 'recent', label: 'Recent' },
  { value: 'random', label: 'Random' },
];

export default function Explore() {
  const [quality, setQuality] = useState<Quality>('4k');
  const [gender, setGender] = useState<Gender>('any');
  const [sort, setSort] = useState<SortMode>('score');
  const [preview, setPreview] = useState<ApiImage | null>(null);

  const { images, meta, loading, loadingMore, error, hasMore, loadMore } = useImages({
    mode: sort === 'random' ? 'random' : 'gallery',
    quality,
    gender,
    sort,
    limit: sort === 'random' ? 24 : 30,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <header className="mt-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Explore</h1>
        <p className="mt-1 text-sm text-muted">Endless anime wallpapers — filter by quality, character, and more.</p>
      </header>

      <div className="sticky top-16 z-20 -mx-4 mt-6 bg-base/80 px-4 py-3 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Gallery filters">
          <FilterGroup label="Quality" options={QUALITIES} value={quality} onChange={setQuality} />
          <FilterGroup label="Gender" options={GENDERS} value={gender} onChange={setGender} />
          <FilterGroup label="Sort" options={SORTS} value={sort} onChange={setSort} />
          {meta && (
            <span className="ml-auto text-xs text-muted">
              {images.length} image{images.length === 1 ? '' : 's'}
              {meta.pool_used ? ' · from cache pool' : ''}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4">
        <MasonryGallery
          images={images}
          loading={loading}
          loadingMore={loadingMore}
          error={error}
          hasMore={hasMore}
          relaxed={meta?.relaxed ?? false}
          onOpen={setPreview}
          onLoadMore={loadMore}
        />
      </div>

      {preview && <Lightbox image={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

interface FilterOption<T> {
  value: T;
  label: string;
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: FilterOption<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-card p-1 ring-1 ring-white/10" role="radiogroup" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          role="radio"
          aria-checked={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            value === opt.value
              ? 'bg-gradient-to-r from-accent to-accent2 text-white'
              : 'text-muted hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

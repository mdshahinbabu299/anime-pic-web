import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Images, User } from 'lucide-react';
import type { ApiImage, Character, Quality } from '../types/api';
import { getCharacter } from '../api/characters';
import { useImages } from '../hooks/useImages';
import { MasonryGallery } from '../components/gallery/MasonryGallery';
import { Lightbox } from '../components/preview/Lightbox';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { characterName } from '../utils/imageUrl';

const QUALITIES: Quality[] = ['4k', '2k', 'fhd', 'any'];

export default function CharacterDetails() {
  const { slug = '' } = useParams();
  const [character, setCharacter] = useState<Character | null>(null);
  const [charError, setCharError] = useState<string | null>(null);
  const [quality, setQuality] = useState<Quality>('4k');
  const [preview, setPreview] = useState<ApiImage | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setCharacter(null);
    setCharError(null);
    getCharacter(slug, controller.signal)
      .then(setCharacter)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setCharError(err instanceof Error ? err.message : 'Failed to load character');
      });
    return () => controller.abort();
  }, [slug]);

  const { images, meta, loading, loadingMore, error, hasMore, loadMore } = useImages({
    mode: 'gallery',
    quality,
    gender: 'any',
    sort: 'score',
    character: slug,
    limit: 20,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <Link
        to="/characters"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to characters
      </Link>

      {charError && (
        <div className="mt-8 rounded-2xl bg-card/60 p-8 text-center">
          <h1 className="text-xl font-bold text-white">Character not found</h1>
          <p className="mt-1 text-sm text-muted">{charError}</p>
        </div>
      )}

      {character && (
        <header className="mt-6 overflow-hidden rounded-3xl bg-surface ring-1 ring-white/5">
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="h-40 w-32 shrink-0 overflow-hidden rounded-2xl bg-card ring-1 ring-white/10">
              {character.portrait ? (
                <ImageWithFallback src={character.portrait} alt={`Portrait of ${character.name}`} eager className="h-40 w-32" />
              ) : (
                <div className="flex h-40 w-32 items-center justify-center text-muted">
                  <User className="h-10 w-10" aria-hidden />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">{character.name}</h1>
              <p className="mt-1 text-sm text-muted">
                {character.series ?? 'Unknown series'} · <span className="capitalize">{character.gender}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Heart className="h-4 w-4 text-accent2" aria-hidden />
                  {character.favourites != null ? `${character.favourites.toLocaleString()} favourites` : 'No favourite data'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Images className="h-4 w-4 text-accent" aria-hidden />
                  {character.pool.total > 0
                    ? `${character.pool.total} images (${character.pool.q4k} in 4K)`
                    : 'Gallery coming soon'}
                </span>
              </div>
            </div>
          </div>
        </header>
      )}

      {character && character.pool.total > 0 && (
        <>
          <div className="mt-6 flex items-center gap-2" role="radiogroup" aria-label="Quality filter">
            {QUALITIES.map((q) => (
              <button
                key={q}
                role="radio"
                aria-checked={quality === q}
                onClick={() => setQuality(q)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  quality === q
                    ? 'bg-gradient-to-r from-accent to-accent2 text-white'
                    : 'bg-card text-muted ring-1 ring-white/10 hover:text-white'
                }`}
              >
                {q}
              </button>
            ))}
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
        </>
      )}

      {character && character.pool.total === 0 && !charError && (
        <div className="mt-8 rounded-2xl bg-card/60 p-10 text-center">
          <Images className="mx-auto h-8 w-8 text-muted" aria-hidden />
          <h2 className="mt-3 text-lg font-semibold text-white">No images yet for {character.name}</h2>
          <p className="mt-1 text-sm text-muted">
            The harvester hasn't collected wallpapers for {characterName(character.slug)} yet. Check back soon, or{' '}
            <Link to="/explore" className="text-accent hover:text-accent2">
              explore all wallpapers
            </Link>
            .
          </p>
        </div>
      )}

      {preview && <Lightbox image={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

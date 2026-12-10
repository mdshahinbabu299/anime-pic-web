import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Images, Shuffle, Sparkles, TrendingUp } from 'lucide-react';
import type { ApiImage } from '../types/api';
import { useImages } from '../hooks/useImages';
import { useCharacters } from '../hooks/useCharacters';
import { MasonryGallery } from '../components/gallery/MasonryGallery';
import { CharacterCard } from '../components/characters/CharacterCard';
import { Lightbox } from '../components/preview/Lightbox';
import { SkeletonGrid } from '../components/gallery/SkeletonGrid';
import { ImageCard } from '../components/gallery/ImageCard';

export default function Home() {
  const [preview, setPreview] = useState<ApiImage | null>(null);
  const trending = useImages({ mode: 'popular', quality: '4k', gender: 'any', sort: 'score', limit: 20 });
  const discover = useImages({ mode: 'random', quality: '4k', gender: 'any', sort: 'random', limit: 12 });
  const { characters, loading: charsLoading } = useCharacters('any', 'popularity');

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <section className="relative mt-6 overflow-hidden rounded-3xl bg-surface ring-1 ring-white/5" aria-label="Hero">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent2/20" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent2/20 blur-3xl" />
        <div className="relative z-10 flex flex-col items-center gap-5 px-6 py-16 text-center sm:py-24">
          <span className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-medium text-muted ring-1 ring-white/10">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden /> Premium 4K anime wallpapers
          </span>
          <h1 className="max-w-2xl bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            Discover Your Anime World.
          </h1>
          <p className="max-w-xl text-sm text-muted sm:text-base">
            Handpicked artwork from your favorite series and characters — in stunning 4K, ready for every screen.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/explore"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore wallpapers <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/characters"
              className="rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Browse characters
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="trending-chars">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="trending-chars" className="flex items-center gap-2 text-xl font-bold text-white">
            <TrendingUp className="h-5 w-5 text-accent" aria-hidden /> Trending Characters
          </h2>
          <Link to="/characters" className="flex items-center gap-1 text-sm font-medium text-accent hover:text-accent2">
            View all <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        {charsLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl bg-card aspect-[3/4]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {characters
              .filter((c) => c.portrait)
              .slice(0, 6)
              .map((c) => (
                <CharacterCard key={c.slug} character={c} />
              ))}
          </div>
        )}
      </section>

      <section className="mt-14" aria-labelledby="popular">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="popular" className="flex items-center gap-2 text-xl font-bold text-white">
            <Heart className="h-5 w-5 text-accent2" aria-hidden /> Popular Wallpapers
          </h2>
        </div>
        <MasonryGallery
          images={trending.images}
          loading={trending.loading}
          loadingMore={false}
          error={trending.error}
          hasMore={false}
          relaxed={trending.meta?.relaxed ?? false}
          onOpen={setPreview}
          onLoadMore={() => undefined}
        />
      </section>

      <section className="mt-14" aria-labelledby="discover">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="discover" className="flex items-center gap-2 text-xl font-bold text-white">
            <Shuffle className="h-5 w-5 text-accent" aria-hidden /> Random Discovery
          </h2>
          <button
            onClick={discover.loadMore}
            disabled={discover.loadingMore}
            className="flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-medium text-white ring-1 ring-white/10 transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
          >
            <Shuffle className="h-4 w-4" aria-hidden /> Discover more
          </button>
        </div>
        {discover.loading ? (
          <SkeletonGrid count={12} />
        ) : (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 xl:columns-5">
            {discover.images.map((img) => (
              <ImageCard key={img.id} image={img} onOpen={setPreview} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-14 rounded-3xl bg-surface p-8 text-center ring-1 ring-white/5 sm:p-12" aria-label="Stats callout">
        <Images className="mx-auto h-8 w-8 text-accent" aria-hidden />
        <p className="mt-3 text-lg font-semibold text-white">Curated from live anime image providers</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          Every wallpaper is fetched in real time from AnimePicAPI — fresh 4K artwork across beloved characters and series.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
        >
          Start exploring <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      {preview && <Lightbox image={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

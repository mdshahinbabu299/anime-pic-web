import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import type { ApiImage } from '../types';
import { useFavoritesContext } from '../hooks/useFavoritesContext';
import { Lightbox } from '../components/preview/Lightbox';
import { EmptyState } from '../components/common/EmptyState';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { QualityBadge } from '../components/common/QualityBadge';
import { characterName } from '../utils/imageUrl';

export default function Favorites() {
  const { favorites, removeFavorite } = useFavoritesContext();
  const [preview, setPreview] = useState<ApiImage | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <header className="mt-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Favorites</h1>
        <p className="mt-1 text-sm text-muted">
          {favorites.length > 0
            ? `${favorites.length} saved wallpaper${favorites.length === 1 ? '' : 's'} — stored locally on this device.`
            : 'Your saved wallpapers live here.'}
        </p>
      </header>

      {favorites.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={<Heart className="h-6 w-6" aria-hidden />}
            title="No favorites yet"
            description="Tap the heart on any wallpaper to save it here. Favorites persist on your device — no account needed."
            action={
              <Link
                to="/explore"
                className="mt-3 inline-block rounded-full bg-gradient-to-r from-accent to-accent2 px-5 py-2 text-sm font-bold text-white transition hover:opacity-90"
              >
                Explore wallpapers
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" role="list">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="group relative overflow-hidden rounded-2xl bg-card ring-1 ring-white/5 transition hover:ring-accent/40"
              role="listitem"
            >
              <button
                onClick={() =>
                  setPreview({
                    id: fav.id,
                    provider: fav.provider,
                    url: fav.url,
                    thumb: fav.thumb,
                    width: fav.width,
                    height: fav.height,
                    score: 0,
                    favorites: 0,
                    views: 0,
                    source: '',
                    pageUrl: '',
                    hash: null,
                    tags: [],
                    characters: fav.characters,
                    series: fav.series,
                    quality: fav.quality,
                  })
                }
                className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`Open ${fav.id}`}
              >
                <ImageWithFallback
                  src={fav.thumb}
                  alt={`Favorite wallpaper${fav.series ? ` from ${fav.series}` : ''}`}
                  className="aspect-[3/4]"
                />
              </button>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                <QualityBadge width={fav.width} height={fav.height} />
                <button
                  onClick={() => removeFavorite(fav.id)}
                  aria-label={`Remove ${fav.id} from favorites`}
                  className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-accent2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
              {fav.characters && fav.characters.length > 0 && (
                <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {characterName(fav.characters[0])}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {preview && <Lightbox image={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

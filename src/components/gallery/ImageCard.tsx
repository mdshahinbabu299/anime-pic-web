import { memo } from 'react';
import { Heart, Maximize2 } from 'lucide-react';
import type { ApiImage } from '../../types/api';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { QualityBadge } from '../common/QualityBadge';
import { characterName } from '../../utils/imageUrl';
import { useFavoritesContext } from '../../hooks/useFavoritesContext';
import { imageToFavorite } from '../../utils/storage';

interface ImageCardProps {
  image: ApiImage;
  onOpen: (image: ApiImage) => void;
}

export const ImageCard = memo(function ImageCard({ image, onOpen }: ImageCardProps) {
  const { isFavorite, toggleFavorite } = useFavoritesContext();
  const fav = isFavorite(image.id);
  const ratio = image.width && image.height ? image.width / image.height : 3 / 4;
  const isPortrait = ratio < 1;

  return (
    <div className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-card ring-1 ring-white/5 transition-transform duration-300 hover:ring-accent/40">
      <button
        onClick={() => onOpen(image)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`Open image ${image.id} by ${image.provider}`}
      >
        <ImageWithFallback
          src={image.thumb || image.url}
          alt={`Anime wallpaper${image.series ? ` from ${image.series}` : ''}${image.characters?.length ? ` featuring ${image.characters.map(characterName).join(', ')}` : ''}`}
          className={isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'}
        />
      </button>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <QualityBadge width={image.width} height={image.height} />
          {image.characters?.slice(0, 2).map((c) => (
            <span key={c} className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
              {characterName(c)}
            </span>
          ))}
        </div>
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(imageToFavorite(image));
            }}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={fav}
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Heart className={`h-4 w-4 ${fav ? 'fill-accent2 text-accent2' : ''}`} aria-hidden />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(image);
            }}
            aria-label="Open preview"
            className="rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Maximize2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      {fav && (
        <div className="absolute right-3 top-3 rounded-full bg-accent2/90 p-1.5 text-white shadow-lg sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
          <Heart className="h-3.5 w-3.5 fill-white" aria-hidden />
        </div>
      )}
    </div>
  );
});

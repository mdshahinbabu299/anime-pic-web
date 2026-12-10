import { useEffect } from 'react';
import { Copy, Download, ExternalLink, Heart, Share2, X } from 'lucide-react';
import type { ApiImage } from '../../types/api';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { QualityBadge } from '../common/QualityBadge';
import { characterName, safeValidUrl } from '../../utils/imageUrl';
import { useFavoritesContext } from '../../hooks/useFavoritesContext';
import { imageToFavorite, imageToRecent } from '../../utils/storage';

interface LightboxProps {
  image: ApiImage;
  onClose: () => void;
}

export function Lightbox({ image, onClose }: LightboxProps) {
  const { isFavorite, toggleFavorite } = useFavoritesContext();
  const fav = isFavorite(image.id);

  useEffect(() => {
    imageToRecent(image);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const source = safeValidUrl(image.source || image.pageUrl);

  const download = async () => {
    try {
      const res = await fetch(image.url, { mode: 'cors' });
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${image.id}.${image.url.split('.').pop()?.split('?')[0] || 'jpg'}`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      window.open(image.url, '_blank', 'noopener');
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'AnimePic image', text: image.series ?? 'Anime wallpaper', url });
      } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(url).catch(() => undefined);
    }
  };

  const copyUrl = async () => {
    await navigator.clipboard.writeText(image.url).catch(() => undefined);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <QualityBadge width={image.width} height={image.height} />
          <span className="text-xs text-muted">
            {image.width}×{image.height}
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-4" onClick={(e) => e.stopPropagation()}>
        <ImageWithFallback
          src={image.url}
          alt={`Full preview of anime image ${image.id}`}
          eager
          className="max-h-full max-w-full rounded-xl object-contain"
        />
      </div>
      <div
        className="mx-auto w-full max-w-3xl space-y-3 p-4 pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {image.characters?.map((c) => (
            <span key={c} className="rounded-full bg-white/10 px-2.5 py-1 font-medium text-white">
              {characterName(c)}
            </span>
          ))}
          {image.series && <span className="rounded-full bg-accent/20 px-2.5 py-1 text-accent">{image.series}</span>}
          <span className="rounded-full bg-white/5 px-2.5 py-1 capitalize">{image.provider}</span>
          {image.score > 0 && <span className="rounded-full bg-white/5 px-2.5 py-1">★ {image.score.toLocaleString()}</span>}
        </div>
        {image.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {image.tags.slice(0, 12).map((t) => (
              <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-muted">
                #{t}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={download}
            className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-4 w-4" aria-hidden /> Download
          </button>
          <button
            onClick={() => toggleFavorite(imageToFavorite(image))}
            aria-pressed={fav}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              fav ? 'bg-accent2/20 text-accent2 ring-accent2/40' : 'bg-white/5 text-white ring-white/10 hover:bg-white/10'
            }`}
          >
            <Heart className={`h-4 w-4 ${fav ? 'fill-accent2' : ''}`} aria-hidden />
            {fav ? 'Favorited' : 'Favorite'}
          </button>
          <button
            onClick={share}
            className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Share2 className="h-4 w-4" aria-hidden /> Share
          </button>
          <button
            onClick={copyUrl}
            className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Copy className="h-4 w-4" aria-hidden /> Copy URL
          </button>
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ExternalLink className="h-4 w-4" aria-hidden /> Source
            </a>
          )}
        </div>
        {source && (
          <p className="text-[10px] text-muted">
            Image provided by {image.provider}. AnimePic does not own this artwork — visit the source for attribution.
          </p>
        )}
      </div>
    </div>
  );
}

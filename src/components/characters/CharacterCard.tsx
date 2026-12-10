import { Heart, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Character } from '../../types/api';
import { ImageWithFallback } from '../common/ImageWithFallback';

export function CharacterCard({ character }: { character: Character }) {
  const hasPool = character.pool.total > 0;
  return (
    <Link
      to={`/character/${character.slug}`}
      className="group block overflow-hidden rounded-2xl bg-card ring-1 ring-white/5 transition duration-300 hover:ring-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={`View ${character.name}`}
    >
      <div className="aspect-[3/4] overflow-hidden">
        <ImageWithFallback
          src={character.portrait ?? ''}
          alt={`Portrait of ${character.name}${character.series ? ` from ${character.series}` : ''}`}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-1.5 p-3">
        <h3 className="truncate text-sm font-semibold text-white">{character.name}</h3>
        {character.series && <p className="truncate text-xs text-muted">{character.series}</p>}
        <div className="flex items-center gap-3 text-[11px] text-muted">
          <span className="flex items-center gap-1">
            <Heart className="h-3 w-3 text-accent2" aria-hidden />
            {character.favourites !== null && character.favourites !== undefined ? character.favourites.toLocaleString() : '—'}
          </span>
          <span className="flex items-center gap-1">
            <Images className="h-3 w-3 text-accent" aria-hidden />
            {hasPool ? character.pool.total : 0}
          </span>
          <span className="capitalize">{character.gender}</span>
        </div>
      </div>
    </Link>
  );
}

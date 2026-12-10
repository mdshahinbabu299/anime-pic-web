import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Gender } from '../types/api';
import { useCharacters } from '../hooks/useCharacters';
import { useDebounce } from '../hooks/useDebounce';
import { CharacterCard } from '../components/characters/CharacterCard';
import { EmptyState, NoResults } from '../components/common/EmptyState';

export default function Characters() {
  const [query, setQuery] = useState('');
  const [gender, setGender] = useState<Gender>('any');
  const debounced = useDebounce(query, 250);
  const { characters, loading, error } = useCharacters(gender, 'popularity');

  const filtered = debounced.trim()
    ? characters.filter(
        (c) =>
          c.name.toLowerCase().includes(debounced.toLowerCase()) ||
          c.slug.includes(debounced.toLowerCase()) ||
          (c.series ?? '').toLowerCase().includes(debounced.toLowerCase()),
      )
    : characters;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <header className="mt-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Characters</h1>
        <p className="mt-1 text-sm text-muted">Browse the character catalog — ranked by AniList favourites.</p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-card px-4 py-2.5 ring-1 ring-white/10 focus-within:ring-accent sm:max-w-sm">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter characters…"
            aria-label="Filter characters by name"
            className="w-full bg-transparent text-sm text-white placeholder:text-muted focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-card p-1 ring-1 ring-white/10" role="radiogroup" aria-label="Gender filter">
          {(['any', 'female', 'male'] as Gender[]).map((g) => (
            <button
              key={g}
              role="radio"
              aria-checked={gender === g}
              onClick={() => setGender(g)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                gender === g ? 'bg-gradient-to-r from-accent to-accent2 text-white' : 'text-muted hover:text-white'
              }`}
            >
              {g === 'any' ? 'All' : g}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-card" />
            ))}
          </div>
        ) : error ? (
          <EmptyState title="Couldn't load characters" description={error} />
        ) : filtered.length === 0 ? (
          debounced ? (
            <NoResults query={debounced} />
          ) : (
            <EmptyState title="No characters found" />
          )
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {filtered.map((c) => (
              <CharacterCard key={c.slug} character={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

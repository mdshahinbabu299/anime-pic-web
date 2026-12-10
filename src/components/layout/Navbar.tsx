import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Home, Images, Search, Sparkles, Users, X, Menu } from 'lucide-react';
import type { Character } from '../../types/api';
import { useCharacters } from '../../hooks/useCharacters';
import { useDebounce } from '../../hooks/useDebounce';
import { useFavoritesContext } from '../../hooks/useFavoritesContext';
import { ImageWithFallback } from '../common/ImageWithFallback';

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 250);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { characters } = useCharacters('any', 'popularity');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = debounced.trim()
    ? characters
        .filter(
          (c: Character) =>
            c.name.toLowerCase().includes(debounced.toLowerCase()) ||
            c.slug.includes(debounced.toLowerCase()) ||
            (c.series ?? '').toLowerCase().includes(debounced.toLowerCase()),
        )
        .slice(0, 8)
    : characters.slice(0, 6);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
        navigate(`/character/${results[activeIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, results, activeIndex, navigate]);

  return (
    <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} role="dialog" aria-label="Search characters">
      <div className="mx-auto mt-20 w-[calc(100%-2rem)] max-w-xl rounded-2xl bg-surface p-4 shadow-2xl ring-1 ring-white/10" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 ring-1 ring-white/10 focus-within:ring-accent">
          <Search className="h-5 w-5 text-muted" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(-1);
            }}
            placeholder="Search characters or series…"
            aria-label="Search characters"
            className="w-full bg-transparent text-sm text-white placeholder:text-muted focus:outline-none"
          />
          <button onClick={onClose} aria-label="Close search" className="rounded-full p-1 text-muted hover:text-white">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <ul className="mt-3 max-h-80 space-y-1 overflow-y-auto" role="listbox">
          {results.map((c, i) => (
            <li key={c.slug}>
              <button
                role="option"
                aria-selected={i === activeIndex}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => {
                  navigate(`/character/${c.slug}`);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition ${
                  i === activeIndex ? 'bg-accent/20' : 'hover:bg-white/5'
                }`}
              >
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-card">
                  <ImageWithFallback src={c.portrait ?? ''} alt="" className="h-10 w-10" eager />
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-white">{c.name}</span>
                  <span className="block truncate text-xs text-muted">{c.series ?? '—'}</span>
                </span>
                {c.pool.total > 0 && (
                  <span className="shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] text-accent">{c.pool.total}</span>
                )}
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="p-4 text-center text-sm text-muted">No characters match "{debounced}".</li>
          )}
        </ul>
        <p className="px-2 pb-1 pt-3 text-[10px] text-muted">
          Search covers the character catalog. Free-text image search is not supported by the API.
        </p>
      </div>
    </div>
  );
}

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { favorites } = useFavoritesContext();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const links = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/explore', label: 'Explore', icon: Images },
    { to: '/characters', label: 'Characters', icon: Users },
    { to: '/favorites', label: 'Favorites', icon: Heart },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/5 bg-base/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-sm font-black text-white">
              A
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Anime<span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">Pic</span>
            </span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {label}
                {to === '/favorites' && favorites.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-accent2 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="flex items-center gap-2 rounded-full bg-card px-3 py-2 text-sm text-muted ring-1 ring-white/10 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Search className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] lg:inline">Ctrl K</kbd>
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="rounded-full bg-card p-2 text-white ring-1 ring-white/10 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/5 px-4 py-3 md:hidden">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
                {to === '/favorites' && favorites.length > 0 && (
                  <span className="ml-auto rounded-full bg-accent2 px-2 py-0.5 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </header>
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 text-center">
        <p className="flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles className="h-4 w-4 text-accent" aria-hidden /> AnimePic
        </p>
        <p className="max-w-lg text-xs text-muted">
          Discover Your Anime World. Images belong to their respective creators and providers — AnimePic
          does not claim ownership. Wallpapers are served by the AnimePicAPI.
        </p>
      </div>
    </footer>
  );
}

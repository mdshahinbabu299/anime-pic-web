import type { ApiImage, FavoriteEntry } from '../types';

const FAVORITES_KEY = 'animepic:favorites';
const RECENT_KEY = 'animepic:recent';
const MAX_RECENT = 60;

function read<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, value: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export function loadFavorites(): FavoriteEntry[] {
  return read<FavoriteEntry>(FAVORITES_KEY);
}

export function saveFavorites(entries: FavoriteEntry[]): void {
  write(FAVORITES_KEY, entries);
}

export function imageToFavorite(img: ApiImage): FavoriteEntry {
  return {
    id: img.id,
    url: img.url,
    thumb: img.thumb || img.url,
    width: img.width,
    height: img.height,
    provider: img.provider,
    characters: img.characters,
    series: img.series,
    quality: img.quality,
    savedAt: Date.now(),
  };
}

export function imageToRecent(img: ApiImage): void {
  const entries = read<ApiImage>(RECENT_KEY).filter((e) => e.id !== img.id);
  entries.unshift(img);
  write(RECENT_KEY, entries.slice(0, MAX_RECENT));
}

export function findRecentImage(id: string): ApiImage | null {
  const found = read<ApiImage>(RECENT_KEY).find((e) => e.id === id);
  return found ?? null;
}

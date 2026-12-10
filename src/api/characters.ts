import type { Character, CharactersResponse } from '../types/api';
import { ApiError } from './client';

const CATALOG_TTL_MS = 5 * 60_000;
let catalogCache: { at: number; data: CharactersResponse } | null = null;
const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  'https://anime-pic-api-production.up.railway.app';

export async function getCharacters(
  opts: { gender: string; sort: string },
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  if (catalogCache && Date.now() - catalogCache.at < CATALOG_TTL_MS) return catalogCache.data;
  const url = new URL('/api/v1/characters', API_BASE_URL);
  url.searchParams.set('gender', opts.gender);
  url.searchParams.set('sort', opts.sort);
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new ApiError(`API error ${res.status} for characters`, res.status);
  const data = (await res.json()) as CharactersResponse;
  catalogCache = { at: Date.now(), data };
  return data;
}

export async function getCharacter(
  slug: string,
  signal?: AbortSignal,
): Promise<Character> {
  const res = await fetch(`${API_BASE_URL}/api/v1/characters/${encodeURIComponent(slug)}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new ApiError(`API error ${res.status} for character`, res.status);
  return (await res.json()) as Character;
}

export function imageUrl(proxyUrl: string): string {
  return `${API_BASE_URL}/api/v1/img?u=${encodeURIComponent(proxyUrl)}`;
}

import type { ImagesResponse, ImagesMeta } from '../types/api';

export const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  'https://anime-pic-api-production.up.railway.app';

const CACHE_TTL_MS = 60_000;
const cache = new Map<string, { at: number; data: unknown }>();
const inflight = new Map<string, Promise<unknown>>();

function buildUrl(path: string, params: Record<string, string | number | undefined>): string {
  const url = new URL(path, API_BASE_URL);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '') url.searchParams.set(k, String(v));
  }
  return url.toString();
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const REQUEST_TIMEOUT_MS = 20_000;

async function fetchWithTimeout(url: string, signal?: AbortSignal): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, { once: true });
  try {
    return await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

async function request<T>(
  path: string,
  params: Record<string, string | number | undefined>,
  signal?: AbortSignal,
): Promise<T> {
  const url = buildUrl(path, params);
  const cached = cache.get(url);
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.data as T;

  const existing = inflight.get(url);
  if (existing) return existing as Promise<T>;

  const doFetch = async (): Promise<T> => {
    let lastErr: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetchWithTimeout(url, signal);
        if (!res.ok) throw new ApiError(`API error ${res.status} for ${path}`, res.status);
        const data = (await res.json()) as T;
        cache.set(url, { at: Date.now(), data });
        return data;
      } catch (err) {
        if (signal?.aborted) throw err;
        lastErr = err;
        if (err instanceof ApiError && err.status < 500 && err.status !== 429) throw err;
        await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
      }
    }
    throw lastErr instanceof Error ? lastErr : new ApiError('Network request failed', 0);
  };

  const p = doFetch().finally(() => inflight.delete(url));
  inflight.set(url, p);
  return p;
}

export function getRandomImages(
  opts: { count: number; quality: string; gender: string },
  signal?: AbortSignal,
): Promise<ImagesResponse> {
  return request<ImagesResponse>(
    '/api/v1/images/random',
    { count: Math.min(opts.count, 60), quality: opts.quality, gender: opts.gender },
    signal,
  );
}

export function getGalleryImages(
  opts: {
    character?: string;
    quality: string;
    sort: string;
    gender?: string;
    limit: number;
    offset: number;
  },
  signal?: AbortSignal,
): Promise<ImagesResponse> {
  return request<ImagesResponse>(
    '/api/v1/images',
    {
      character: opts.character,
      quality: opts.quality,
      sort: opts.sort,
      gender: opts.gender,
      limit: Math.min(opts.limit, 100),
      offset: opts.offset,
    },
    signal,
  );
}

export function getPopularImages(
  opts: { limit: number; gender: string; quality: string },
  signal?: AbortSignal,
): Promise<ImagesResponse> {
  return request<ImagesResponse>(
    '/api/v1/popular',
    { limit: Math.min(opts.limit, 100), gender: opts.gender, quality: opts.quality },
    signal,
  );
}

export { buildUrl };
export type { ImagesMeta };

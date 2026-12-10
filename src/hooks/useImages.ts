import { useCallback, useEffect, useRef, useState } from 'react';
import type { ApiImage, ImagesMeta, Quality, Gender, SortMode } from '../types/api';
import { getGalleryImages, getRandomImages, getPopularImages } from '../api/client';

interface UseImagesOptions {
  mode: 'random' | 'gallery' | 'popular';
  quality: Quality;
  gender: Gender;
  sort: SortMode;
  character?: string;
  limit: number;
  enabled?: boolean;
}

export function useImages(opts: UseImagesOptions) {
  const [images, setImages] = useState<ApiImage[]>([]);
  const [meta, setMeta] = useState<ImagesMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const offsetRef = useRef(0);
  const seenRef = useRef<Set<string>>(new Set());
  const controllerRef = useRef<AbortController | null>(null);
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const key = `${opts.mode}|${opts.quality}|${opts.gender}|${opts.sort}|${opts.character ?? ''}|${opts.limit}`;

  useEffect(() => {
    if (opts.enabled === false) return;
    const controller = new AbortController();
    controllerRef.current = controller;
    offsetRef.current = 0;
    seenRef.current = new Set();
    setImages([]);
    setHasMore(true);
    setLoading(true);
    setError(null);
    const o = optsRef.current;

    (async () => {
      try {
        let res;
        if (o.mode === 'random') {
          res = await getRandomImages(
            { count: o.limit, quality: o.quality, gender: o.gender },
            controller.signal,
          );
          setHasMore(true);
        } else if (o.mode === 'popular') {
          res = await getPopularImages(
            { limit: o.limit, gender: o.gender, quality: o.quality },
            controller.signal,
          );
          setHasMore(false);
        } else {
          res = await getGalleryImages(
            {
              character: o.character,
              quality: o.quality,
              sort: o.sort,
              gender: o.gender,
              limit: o.limit,
              offset: 0,
            },
            controller.signal,
          );
          const next = res.meta.next_offset;
          setHasMore(next !== null && next !== undefined ? next > 0 : res.images.length >= o.limit);
        }
        if (controller.signal.aborted) return;
        res.images.forEach((i) => seenRef.current.add(i.id));
        setImages(res.images);
        setMeta(res.meta);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to load images');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, opts.enabled]);

  const loadMore = useCallback(async () => {
    const o = optsRef.current;
    if (loadingMore || !hasMore || loading) return;
    setLoadingMore(true);
    try {
      if (o.mode === 'random') {
        const res = await getRandomImages({
          count: o.limit,
          quality: o.quality,
          gender: o.gender,
        });
        const fresh = res.images.filter((i) => !seenRef.current.has(i.id));
        fresh.forEach((i) => seenRef.current.add(i.id));
        setImages((prev) => [...prev, ...fresh]);
      } else {
        const nextOffset = offsetRef.current + o.limit;
        const res = await getGalleryImages({
          character: o.character,
          quality: o.quality,
          sort: o.sort,
          gender: o.gender,
          limit: o.limit,
          offset: nextOffset,
        });
        offsetRef.current = nextOffset;
        const fresh = res.images.filter((i) => !seenRef.current.has(i.id));
        fresh.forEach((i) => seenRef.current.add(i.id));
        setImages((prev) => [...prev, ...fresh]);
        const next = res.meta.next_offset;
        setHasMore(next !== null && next !== undefined ? next > 0 : fresh.length >= o.limit);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more images');
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, loading]);

  return { images, meta, loading, loadingMore, error, hasMore, loadMore };
}

import { useCallback, useEffect, useState } from 'react';
import type { FavoriteEntry } from '../types';
import { loadFavorites, saveFavorites } from '../utils/storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteEntry[]>(() => loadFavorites());

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((entry: FavoriteEntry) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === entry.id)
        ? prev.filter((f) => f.id !== entry.id)
        : [entry, ...prev],
    );
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}

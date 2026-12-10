import { useEffect, useState } from 'react';
import type { Character, CharactersResponse } from '../types/api';
import { getCharacters } from '../api/characters';

export function useCharacters(gender: string, sort: string) {
  const [data, setData] = useState<CharactersResponse | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    getCharacters({ gender, sort }, controller.signal)
      .then((res) => {
        setData(res);
        setCharacters(res.characters);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Failed to load characters');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [gender, sort]);

  return { data, characters, loading, error };
}

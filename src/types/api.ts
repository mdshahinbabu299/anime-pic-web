export type Quality = '4k' | '2k' | 'fhd' | 'any';
export type Gender = 'any' | 'male' | 'female';
export type SortMode = 'score' | 'random' | 'recent';

export interface ApiImage {
  id: string;
  provider: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  score: number;
  favorites: number;
  views: number;
  source: string;
  pageUrl: string;
  hash: string | null;
  tags: string[];
  characters?: string[];
  series?: string;
  gender?: string;
  quality: string;
}

export interface ImagesMeta {
  count: number;
  tier_requested: string;
  tier_floor: string;
  relaxed: boolean;
  providers_used: string[];
  providers_failed: string[];
  pool_used: boolean;
  took_ms: number;
  next_offset?: number | null;
}

export interface ImagesResponse {
  images: ApiImage[];
  meta: ImagesMeta;
}

export interface CharacterPool {
  total: number;
  q4k: number;
  q2k: number;
  fhd: number;
}

export interface Character {
  slug: string;
  name: string;
  name_bn: string | null;
  gender: string;
  series: string;
  favourites: number | null;
  portrait: string | null;
  pool: CharacterPool;
}

export interface CharactersResponse {
  count: number;
  characters: Character[];
}

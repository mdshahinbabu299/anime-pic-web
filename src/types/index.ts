export type { ApiImage, ImagesResponse, ImagesMeta, Character, CharactersResponse, Quality, Gender, SortMode } from './api';

export interface FavoriteEntry {
  id: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  provider: string;
  characters?: string[];
  series?: string;
  quality: string;
  savedAt: number;
}

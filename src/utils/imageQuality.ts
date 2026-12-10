import type { ApiImage } from '../types/api';

export interface QualityBadge {
  label: string;
  className: string;
}

export function computeQuality(width: number, height: number): QualityBadge {
  const m = Math.max(width, height);
  if (m >= 3840) return { label: '4K', className: 'bg-accent/90 text-white' };
  if (m >= 2560) return { label: '2K', className: 'bg-accent2/90 text-white' };
  if (m >= 1920) return { label: 'FHD', className: 'bg-sky-500/90 text-white' };
  return { label: `${width}×${height}`, className: 'bg-white/15 text-white' };
}

export function resolution(img: ApiImage): string {
  return `${img.width}×${img.height}`;
}

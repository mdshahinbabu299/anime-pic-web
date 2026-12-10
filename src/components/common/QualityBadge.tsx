import { computeQuality } from '../../utils/imageQuality';

export function QualityBadge({ width, height }: { width: number; height: number }) {
  const q = computeQuality(width, height);
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide backdrop-blur-sm ${q.className}`}
    >
      {q.label}
    </span>
  );
}

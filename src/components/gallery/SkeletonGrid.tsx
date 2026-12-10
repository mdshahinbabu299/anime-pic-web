export function SkeletonGrid({ count = 12 }: { count?: number }) {
  const aspects = ['aspect-[3/4]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]'];
  return (
    <div
      className="columns-2 gap-4 sm:columns-3 lg:columns-4 xl:columns-5"
      aria-busy="true"
      aria-label="Loading images"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`mb-4 break-inside-avoid animate-pulse rounded-2xl bg-card ${aspects[i % aspects.length]}`}
        />
      ))}
    </div>
  );
}

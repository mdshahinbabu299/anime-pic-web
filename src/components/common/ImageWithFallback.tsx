import { useEffect, useRef, useState } from 'react';
import { proxyUrl, safeValidUrl } from '../../utils/imageUrl';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  onLoaded?: () => void;
}

export function ImageWithFallback({ src, alt, className, eager, onLoaded }: ImageWithFallbackProps) {
  const valid = safeValidUrl(src);
  const proxy = valid ? proxyUrl(valid) : null;
  const [current, setCurrent] = useState<string | null>(valid);
  const [failed, setFailed] = useState(!valid);
  const [loaded, setLoaded] = useState(false);
  const triedProxy = useRef(false);

  useEffect(() => {
    setCurrent(safeValidUrl(src));
    setFailed(!safeValidUrl(src));
    setLoaded(false);
    triedProxy.current = false;
  }, [src]);

  if (failed || !current) {
    return (
      <div
        className={`flex items-center justify-center bg-surface text-muted text-xs ${className ?? ''}`}
        role="img"
        aria-label={alt}
      >
        <span className="px-2 py-4 text-center">Image unavailable</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className ?? ''}`}
    >
      <img
        src={current}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover"
        onLoad={() => {
          setLoaded(true);
          onLoaded?.();
        }}
        onError={() => {
          if (!triedProxy.current && proxy) {
            triedProxy.current = true;
            setCurrent(proxy);
          } else {
            setFailed(true);
          }
        }}
      />
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-card via-surface to-card" />
      )}
    </div>
  );
}

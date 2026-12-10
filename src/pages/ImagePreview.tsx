import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ImageOff } from 'lucide-react';
import type { ApiImage } from '../types';
import { findRecentImage } from '../utils/storage';
import { Lightbox } from '../components/preview/Lightbox';

export default function ImagePreview() {
  const { id = '' } = useParams();
  const [image, setImage] = useState<ApiImage | null>(null);

  useEffect(() => {
    setImage(findRecentImage(id));
  }, [id]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <Link
        to="/explore"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to explore
      </Link>
      {image ? (
        <div className="mt-4">
          <Lightbox image={image} onClose={() => window.history.back()} />
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-2xl bg-card/50 p-12 text-center">
          <ImageOff className="h-10 w-10 text-muted" aria-hidden />
          <h1 className="text-xl font-bold text-white">Image not available</h1>
          <p className="max-w-md text-sm text-muted">
            This preview link references a session image that's no longer cached. Head back to the gallery to
            find it again.
          </p>
          <Link
            to="/explore"
            className="mt-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-5 py-2 text-sm font-bold text-white transition hover:opacity-90"
          >
            Explore wallpapers
          </Link>
        </div>
      )}
    </div>
  );
}

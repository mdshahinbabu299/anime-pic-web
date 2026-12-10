import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-8xl font-black text-transparent">404</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Page not found</h1>
      <p className="mt-2 text-sm text-muted">
        The page you're looking for doesn't exist. Maybe it wandered into another anime world.
      </p>
      <Link
        to="/"
        className="mt-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Compass className="h-4 w-4" aria-hidden /> Back to home
      </Link>
    </div>
  );
}

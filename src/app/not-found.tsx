import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center" id="not-found-page">
      <div className="text-7xl mb-4">🎬</div>
      <h2 className="text-xl font-bold mb-2">Page Not Found</h2>
      <p className="text-sm text-muted-foreground mb-8 max-w-[260px]">
        The movie you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/"
        className="tap-effect flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
        id="go-home"
      >
        <Home className="w-4 h-4" />
        Go Home
      </Link>
    </div>
  );
}

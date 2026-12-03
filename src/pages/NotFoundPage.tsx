import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="py-24">
      <div className="editorial-container max-w-xl">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">404</p>
        <h1 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-3 text-base text-ink-secondary">
          The page you requested doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}

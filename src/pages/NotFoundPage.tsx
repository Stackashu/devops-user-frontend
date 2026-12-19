import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <Compass className="h-12 w-12 text-indigo-500" />
      <h1 className="mt-4 text-4xl font-bold text-slate-900">404</h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

import Link from 'next/link';
import { Wind, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-slate-900">
      <div className="max-w-md w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 mb-4">
          <Wind className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mb-6">
          The requested urban air dashboard route could not be found.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
        >
          <Home className="h-4 w-4" />
          <span>Return to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}

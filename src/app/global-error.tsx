'use client';

import React from 'react';

/**
 * Root-level global error boundary.
 * Renders fallback UI when an uncaught error occurs in the root layout.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased min-h-screen flex items-center justify-center p-4">
        <main className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center" role="alert">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
            !
          </div>
          <h1 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h1>
          <p className="text-sm text-slate-600 mb-6">
            A critical application error occurred. You can attempt to recover by refreshing the application state.
          </p>
          <button
            onClick={() => reset()}
            className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-xs transition"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}

import React from 'react';

/**
 * Global App Router loading state.
 * Displays an accessible loading indicator while data or chunks are streaming.
 */
export default function Loading() {
  return (
    <div
      className="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-24 px-4 text-center"
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      <div className="w-14 h-14 border-4 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin mb-4" />
      <h2 className="text-xl font-bold text-slate-800 tracking-tight">Loading AirAware AI...</h2>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">
        Preparing live air telemetry and personalized protective guidance.
      </p>
    </div>
  );
}

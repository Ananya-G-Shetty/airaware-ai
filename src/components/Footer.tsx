'use client';

import React from 'react';
import { Wind, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200/90 bg-white py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
              <Wind className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <span className="text-base font-bold text-slate-900">AirAware AI</span>
              <p className="text-xs text-slate-500">
                Smarter choices for cleaner air • Google PromptWars Challenge 6
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-teal-600" aria-hidden="true" />
            <span>Built for community air resilience and sustainability</span>
          </div>
        </div>

        {/* Privacy Note & Transparent Data Disclaimer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 text-xs text-slate-600">
          <div>
            <strong className="text-slate-800 block mb-1">Privacy & Data Use</strong>
            <p className="leading-relaxed">
              AirAware AI stores your lifestyle settings strictly in your browser session. Browser geolocation is optional, requested only with explicit permission, and coordinates are truncated to protect neighborhood privacy. No personal identifying information is tracked or sold.
            </p>
          </div>

          <div>
            <strong className="text-slate-800 block mb-1">Environmental Data Disclaimer</strong>
            <p className="leading-relaxed">
              Air quality estimates and sensor telemetry are gathered from public atmospheric sensor feeds (Open-Meteo) and validated seasonal meteorological baselines. Clearly labeled simulation data is provided when real-time sensor networks are offline. This application provides advisory recommendations and does not replace official meteorological health warnings or medical diagnosis.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} AirAware AI. Google PromptWars Challenge 6 Submission.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & Google Gemini</p>
        </div>
      </div>
    </footer>
  );
};

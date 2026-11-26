'use client';

import React from 'react';
import { AirQualityData, AQICategory } from '@/types';
import { getAQIColorClasses } from '@/lib/air-quality';
import { AlertTriangle, Clock, ShieldCheck, Sun, Info } from 'lucide-react';

interface AirQualityCardProps {
  data: AirQualityData | null;
  isLoading: boolean;
  onRetry: () => void;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ data, isLoading, onRetry }) => {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm animate-pulse">
        <div className="h-6 w-48 rounded bg-slate-200 mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-28 rounded-xl bg-slate-100" />
          <div className="h-28 rounded-xl bg-slate-100" />
          <div className="h-28 rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-rose-500 mb-2" />
        <h3 className="font-semibold text-rose-900">Air quality data temporarily unavailable</h3>
        <p className="text-sm text-rose-700 mt-1 mb-4">
          Unable to connect to air monitoring telemetry.
        </p>
        <button
          onClick={onRetry}
          className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  const colorClasses = getAQIColorClasses(data.category);

  return (
    <section 
      aria-label="Current Air Quality Status"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm transition hover:shadow-md"
    >
      <div className="flex flex-col gap-5">
        {/* Top Header: Title + Severity badge */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Current Air Quality Status
            </h2>
            <p className="text-xs text-slate-500">
              Clear, non-technical guidance for your day
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${colorClasses.badge}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${colorClasses.dot}`} aria-hidden="true" />
              <span>{data.category}</span>
              <span className="font-semibold opacity-75">| AQI {data.aqi}</span>
            </span>
          </div>
        </div>

        {/* Human Understandable Headline */}
        <div className={`rounded-2xl border p-4 sm:p-5 ${colorClasses.bg} ${colorClasses.border}`}>
          <div className="flex items-start gap-3">
            <ShieldCheck className={`h-6 w-6 shrink-0 mt-0.5 ${colorClasses.text}`} aria-hidden="true" />
            <div className="space-y-1">
              <p className={`text-base sm:text-lg font-bold ${colorClasses.text}`}>
                {data.headlineSummary}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {data.outdoorRecommendation}
              </p>
            </div>
          </div>
        </div>

        {/* Key Operational Windows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Best Window */}
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4">
            <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-1">
              <Sun className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Best Outdoor Window</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {data.bestOutdoorWindow}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Solar thermal lift disperses ground-level smog during this interval.
            </p>
          </div>

          {/* Worst Window */}
          <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
            <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-wider mb-1">
              <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>Highest Pollution Hazard</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {data.worstOutdoorWindow}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Cold boundary layer and commuter emissions concentrate particulates.
            </p>
          </div>
        </div>

        {/* Key Precautions */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            <Info className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span>Essential Protective Measures</span>
          </div>
          <ul className="space-y-1.5">
            {data.mainPrecautions.map((precaution, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <span className="font-bold text-teal-600 mt-0.5">•</span>
                <span>{precaution}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

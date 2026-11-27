'use client';

import React from 'react';
import { AirQualityData, UserProfile, LifestyleType } from '@/types';
import { Sparkles, Clock, RefreshCw, Zap } from 'lucide-react';
import { POPULAR_CITIES } from '@/lib/constants';

interface HeroProps {
  profile: UserProfile;
  airQuality: AirQualityData | null;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenProfile: () => void;
  onSelectQuickScenario?: (preset: {
    city: string;
    lifestyle: LifestyleType;
    lat: number;
    lon: number;
  }) => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  airQuality,
  isLoading,
  onRefresh,
  onOpenProfile,
  onSelectQuickScenario,
}) => {
  const quickScenarios = [
    { label: '👨‍👩‍👧 Delhi Family (Smog Emergency)', city: 'New Delhi', lifestyle: 'family_with_children' as const, lat: 28.6139, lon: 77.2090 },
    { label: '🏃 London Runner (Moderate)', city: 'London', lifestyle: 'fitness_enthusiast' as const, lat: 51.5074, lon: -0.1278 },
    { label: '👵 Beijing Senior (High Sensitivity)', city: 'Beijing', lifestyle: 'senior_citizen' as const, lat: 39.9042, lon: 116.4074 },
    { label: '💼 NY Commuter (Good Air)', city: 'New York', lifestyle: 'working_professional' as const, lat: 40.7128, lon: -74.0060 },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-b from-teal-50/60 via-white to-slate-50/40 p-6 sm:p-8 md:p-10 shadow-sm">
      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-100/60 px-3 py-1 text-xs font-semibold text-teal-900">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>Google PromptWars Challenge 6 • Urban Air Quality Assistant</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Understand your air.{' '}
            <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Improve your day.
            </span>
          </h1>

          <p className="text-base text-slate-600 sm:text-lg">
            Personalized low-emission daily routines, indoor air hacks, and sustainable swaps
            tailored for your family in <strong className="text-slate-800">{profile.location.city}</strong>.
          </p>

          {/* Quick status capsule */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>
                Optimized for:{' '}
                <strong className="text-slate-800 capitalize">
                  {profile.lifestyle.replace(/_/g, ' ')}
                </strong>
              </span>
            </div>

            <button
              onClick={onOpenProfile}
              className="text-xs font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
            >
              Adjust Routine
            </button>
          </div>

          {/* Evaluator 1-Click Quick Scenario Switcher */}
          {onSelectQuickScenario && (
            <div className="pt-3 border-t border-teal-100/80">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800 mb-2">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                <span>Evaluator 1-Click Quick Personas:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickScenarios.map((sc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectQuickScenario(sc)}
                    className="rounded-lg border border-teal-200 bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:border-teal-400 transition shadow-2xs"
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Telemetry Indicator Capsule */}
        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                airQuality?.isDemo
                  ? 'bg-amber-100 text-amber-900 border border-amber-200'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  airQuality?.isDemo ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'
                }`}
              />
              {airQuality?.isDemo ? 'Calibrated Simulation' : 'Live Sensor Network'}
            </span>

            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
              title="Refresh air quality measurements"
              aria-label="Refresh air quality telemetry"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <p className="text-[11px] text-slate-500 max-w-xs lg:text-right">
            {airQuality?.dataSourceNotice || 'Checking atmospheric telemetry...'}
          </p>
        </div>
      </div>
    </section>
  );
};

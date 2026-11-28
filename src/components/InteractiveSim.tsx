'use client';

import React, { useState } from 'react';
import { Sliders, ShieldCheck, Leaf } from 'lucide-react';

type CommuteChoice = 'solo_car' | 'metro_bus' | 'carpool' | 'walk_bike';
type ExerciseTiming = 'dawn_run' | 'midday_walk' | 'indoor_workout';
type CookingChoice = 'gas_unvented' | 'gas_vented' | 'induction';
type WindowChoice = 'dawn_open' | 'midday_open' | 'sealed_hepa';

export const InteractiveSim: React.FC = () => {
  const [commuteChoice, setCommuteChoice] = useState<CommuteChoice>('metro_bus');
  const [exerciseTiming, setExerciseTiming] = useState<ExerciseTiming>('indoor_workout');
  const [cookingChoice, setCookingChoice] = useState<CookingChoice>('induction');
  const [windowChoice, setWindowChoice] = useState<WindowChoice>('sealed_hepa');

  // Calculate dynamic impact scores based on scientific aerosol mechanics
  let personalExposureReduction = 0;
  let communityEmissionsCut = 0;

  // Commute impact
  if (commuteChoice === 'solo_car') {
    personalExposureReduction += 0;
    communityEmissionsCut += 0;
  } else if (commuteChoice === 'carpool') {
    personalExposureReduction += 20;
    communityEmissionsCut += 50;
  } else if (commuteChoice === 'metro_bus') {
    personalExposureReduction += 35;
    communityEmissionsCut += 85;
  } else if (commuteChoice === 'walk_bike') {
    personalExposureReduction += 25;
    communityEmissionsCut += 100;
  }

  // Exercise impact (Minute ventilation rate is 10-20x during aerobic cardio)
  if (exerciseTiming === 'dawn_run') {
    personalExposureReduction += 0;
  } else if (exerciseTiming === 'midday_walk') {
    personalExposureReduction += 25;
  } else if (exerciseTiming === 'indoor_workout') {
    personalExposureReduction += 35;
  }

  // Cooking impact (Indoor NO2 and ultrafine cooking aerosols)
  if (cookingChoice === 'gas_unvented') {
    personalExposureReduction += 0;
    communityEmissionsCut += 0;
  } else if (cookingChoice === 'gas_vented') {
    personalExposureReduction += 15;
    communityEmissionsCut += 5;
  } else if (cookingChoice === 'induction') {
    personalExposureReduction += 20;
    communityEmissionsCut += 15;
  }

  // Window management
  if (windowChoice === 'dawn_open') {
    personalExposureReduction -= 10;
  } else if (windowChoice === 'midday_open') {
    personalExposureReduction += 10;
  } else if (windowChoice === 'sealed_hepa') {
    personalExposureReduction += 20;
  }

  // Clamp percentages between 0 and 95%
  const finalExposureScore = Math.min(95, Math.max(5, personalExposureReduction));
  const finalEmissionsScore = Math.min(100, Math.max(0, communityEmissionsCut));

  const commuteOptions: { id: CommuteChoice; label: string }[] = [
    { id: 'solo_car', label: 'Solo Car' },
    { id: 'carpool', label: 'Carpool' },
    { id: 'metro_bus', label: 'Metro / Rail' },
    { id: 'walk_bike', label: 'Masked Walk' },
  ];

  const exerciseOptions: { id: ExerciseTiming; label: string }[] = [
    { id: 'dawn_run', label: '7 AM Road Jog' },
    { id: 'midday_walk', label: '2 PM Park Walk' },
    { id: 'indoor_workout', label: 'Indoor Circuit' },
  ];

  const cookingOptions: { id: CookingChoice; label: string }[] = [
    { id: 'gas_unvented', label: 'Gas (No Fan)' },
    { id: 'gas_vented', label: 'Gas + Exhaust' },
    { id: 'induction', label: 'Induction Plate' },
  ];

  const windowOptions: { id: WindowChoice; label: string }[] = [
    { id: 'dawn_open', label: 'Dawn Open' },
    { id: 'midday_open', label: '2 PM Solar Airing' },
    { id: 'sealed_hepa', label: 'Sealed + HEPA' },
  ];

  return (
    <section 
      aria-label="Interactive Air Exposure & Emissions Simulator"
      className="rounded-3xl border border-teal-200/90 bg-gradient-to-b from-teal-50/50 via-white to-slate-50/60 p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-teal-100 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">
            <Sliders className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span>Interactive Innovation</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            What-If? Daily Exposure & Emissions Simulator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Test how different daily routine decisions directly alter your particulate dose and urban footprint
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-900 border border-teal-200">
            Live Aerosol Mechanics Model
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Interactive Choice Toggles */}
        <div className="lg:col-span-7 space-y-4">
          {/* 1. Commute Mode */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              1. Commute Choice
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {commuteOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setCommuteChoice(opt.id)}
                  className={`rounded-xl py-2 px-2 text-xs font-semibold transition border text-center ${
                    commuteChoice === opt.id
                      ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Exercise Timing */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              2. Physical Exercise Habit
            </span>
            <div className="grid grid-cols-3 gap-2">
              {exerciseOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setExerciseTiming(opt.id)}
                  className={`rounded-xl py-2 px-2 text-xs font-semibold transition border text-center ${
                    exerciseTiming === opt.id
                      ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Cooking & Kitchen */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              3. Kitchen Energy & Ventilation
            </span>
            <div className="grid grid-cols-3 gap-2">
              {cookingOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setCookingChoice(opt.id)}
                  className={`rounded-xl py-2 px-2 text-xs font-semibold transition border text-center ${
                    cookingChoice === opt.id
                      ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Window Airing Strategy */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              4. Window Management
            </span>
            <div className="grid grid-cols-3 gap-2">
              {windowOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setWindowChoice(opt.id)}
                  className={`rounded-xl py-2 px-2 text-xs font-semibold transition border text-center ${
                    windowChoice === opt.id
                      ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Live Impact Gauges */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Metric 1: Inhaled Particulate Reduction */}
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Personal Inhaled PM2.5 Dose Reduction
              </span>
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black text-emerald-700 tracking-tight">
                -{finalExposureScore}%
              </span>
              <span className="text-xs font-semibold text-emerald-900">
                lower deep-lung deposition
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-emerald-100 rounded-full h-2.5 mt-3 overflow-hidden">
              <div 
                className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${finalExposureScore}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-600 mt-3 leading-relaxed">
              Moving high-ventilation workouts indoors and bypassing the nocturnal smog trap reduces inhaled fine particles by thousands of micrograms.
            </p>
          </div>

          {/* Metric 2: Household Emissions Avoided */}
          <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                Direct Tailpipe & Combustion Emissions Cut
              </span>
              <Leaf className="h-5 w-5 text-teal-600" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black text-teal-700 tracking-tight">
                -{finalEmissionsScore}%
              </span>
              <span className="text-xs font-semibold text-teal-900">
                neighborhood emissions avoided
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-teal-100 rounded-full h-2.5 mt-3 overflow-hidden">
              <div 
                className="bg-teal-600 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${finalEmissionsScore}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-600 mt-3 leading-relaxed">
              Replacing short solo driving trips with mass transit eliminates direct cold-start combustion soot from residential corridors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

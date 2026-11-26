'use client';

import React, { useState } from 'react';
import { SUSTAINABLE_SWAPS } from '@/lib/sustainable-swaps';
import { SustainableSwap, LifestyleType } from '@/types';
import { RefreshCw, ArrowRight, ShieldCheck, Leaf, Sparkles } from 'lucide-react';

interface SustainableSwapsProps {
  currentLifestyle?: LifestyleType;
}

export const SustainableSwaps: React.FC<SustainableSwapsProps> = ({ currentLifestyle }) => {
  const [activeSwapId, setActiveSwapId] = useState<string>(SUSTAINABLE_SWAPS[0].id);

  const activeSwap = SUSTAINABLE_SWAPS.find(s => s.id === activeSwapId) || SUSTAINABLE_SWAPS[0];

  return (
    <section 
      aria-label="Sustainable Alternatives"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
            <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Low-Emission Swaps</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Swap This → Try This
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real alternatives that lower both personal exposure and collective urban emissions
          </p>
        </div>
      </div>

      {/* Tabs / Selector */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {SUSTAINABLE_SWAPS.map((swap) => {
          const isSelected = swap.id === activeSwapId;
          return (
            <button
              key={swap.id}
              onClick={() => setActiveSwapId(swap.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition border ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {swap.title}
            </button>
          );
        })}
      </div>

      {/* Active Swap Showcase */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-5 sm:p-7 space-y-6">
        {/* Interactive Swap Visualizer: Current -> Alternative */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {/* Current Choice */}
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 block mb-1">
                Typical High-Emission Choice
              </span>
              <p className="text-base font-bold text-slate-900">
                {activeSwap.currentChoice}
              </p>
            </div>
            <p className="text-xs text-rose-800/80 mt-3 pt-2 border-t border-rose-200/60 font-medium">
              Adds to ambient particulate concentration and vehicle congestion.
            </p>
          </div>

          {/* Better Alternative */}
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Cleaner Sustainable Alternative
                </span>
                <span className="rounded-md bg-emerald-200/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                  Recommended
                </span>
              </div>
              <p className="text-base font-bold text-emerald-950">
                {activeSwap.betterAlternative}
              </p>
            </div>
            <p className="text-xs text-emerald-800 mt-3 pt-2 border-t border-emerald-200/80 font-medium">
              Protects immediate airways and lowers community footprint.
            </p>
          </div>
        </div>

        {/* Breakdown: Reason -> Environmental Benefit -> Exposure Reduction */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-white p-4 border border-slate-200/80 shadow-xs">
            <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-1">
              Scientific Reason
            </span>
            <p className="text-slate-700 leading-relaxed font-medium">
              {activeSwap.reason}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 border border-slate-200/80 shadow-xs">
            <span className="font-bold text-emerald-700 uppercase tracking-wider text-[10px] block mb-1">
              Environmental Impact
            </span>
            <p className="text-slate-700 leading-relaxed font-medium">
              {activeSwap.environmentalBenefit}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 border border-slate-200/80 shadow-xs">
            <span className="font-bold text-teal-700 uppercase tracking-wider text-[10px] block mb-1">
              Personal Exposure Reduction
            </span>
            <p className="text-slate-700 leading-relaxed font-medium">
              {activeSwap.exposureReduction}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

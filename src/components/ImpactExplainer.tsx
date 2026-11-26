'use client';

import React from 'react';
import { ArrowDown, Shield, Sparkles } from 'lucide-react';

export const ImpactExplainer: React.FC = () => {
  const steps = [
    {
      title: 'Your Choice',
      badge: 'Actionable Input',
      color: 'border-slate-300 bg-white text-slate-900',
      description: 'Taking public metro transit instead of driving a solo personal vehicle for daily commuting.',
    },
    {
      title: 'Immediate Effect',
      badge: 'Direct Mechanism',
      color: 'border-teal-300 bg-teal-50/70 text-teal-950',
      description: 'Eliminates 1 individual combustion vehicle trip from bumper-to-bumper ground traffic corridors.',
    },
    {
      title: 'Why It Helps',
      badge: 'Environmental & Health Result',
      color: 'border-emerald-300 bg-emerald-50/80 text-emerald-950',
      description: 'Prevents direct ground-level NO2 & particulate emissions while reducing passenger commute exposure by up to 60%.',
    },
  ];

  return (
    <section 
      aria-label="Impact Explanation"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="border-b border-slate-100 pb-4 mb-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Transparent Causality</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          How Every Choice Creates Direct Impact
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          AirAware AI explains the direct causal link between daily routines, exposure reduction, and community emissions without fabricated numbers.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className={`w-full flex-1 rounded-2xl border p-5 shadow-xs ${step.color}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-75 block mb-1">
                {step.badge}
              </span>
              <h3 className="text-base font-bold mb-2">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed font-medium">
                {step.description}
              </p>
            </div>

            {idx < steps.length - 1 && (
              <div className="shrink-0 flex items-center justify-center p-1 text-teal-600">
                <ArrowDown className="h-5 w-5 md:-rotate-90" aria-hidden="true" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

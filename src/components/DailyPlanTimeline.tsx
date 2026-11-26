'use client';

import React from 'react';
import { DailyAirActionPlan, TimelineActionItem } from '@/types';
import { Sun, Sunset, Moon, ArrowRight, ShieldCheck, Leaf, Sparkles, CheckCircle2 } from 'lucide-react';

interface DailyPlanTimelineProps {
  plan: DailyAirActionPlan | null;
  isLoading: boolean;
}

export const DailyPlanTimeline: React.FC<DailyPlanTimelineProps> = ({ plan, isLoading }) => {
  if (isLoading) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="h-7 w-64 rounded bg-slate-200 animate-pulse mb-3" />
        <div className="h-4 w-96 rounded bg-slate-100 animate-pulse mb-8" />
        <div className="space-y-6">
          <div className="h-36 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-36 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-36 rounded-2xl bg-slate-100 animate-pulse" />
        </div>
      </section>
    );
  }

  if (!plan) return null;

  const getPeriodIcon = (period: 'Morning' | 'Afternoon' | 'Evening') => {
    switch (period) {
      case 'Morning':
        return <Sun className="h-5 w-5 text-amber-500" aria-hidden="true" />;
      case 'Afternoon':
        return <Sunset className="h-5 w-5 text-orange-500" aria-hidden="true" />;
      case 'Evening':
        return <Moon className="h-5 w-5 text-indigo-500" aria-hidden="true" />;
    }
  };

  const getUrgencyBadge = (urgency: 'high' | 'medium' | 'low') => {
    switch (urgency) {
      case 'high':
        return (
          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 border border-rose-200">
            Critical Action
          </span>
        );
      case 'medium':
        return (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 border border-amber-200">
            Recommended
          </span>
        );
      case 'low':
        return (
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 border border-teal-200">
            Optional / Low Risk
          </span>
        );
    }
  };

  return (
    <section 
      aria-label="Today's Air Action Plan"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Primary Experience</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Today’s Personalized Air Action Plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {plan.summary}
          </p>
        </div>

        <div className="shrink-0 self-start sm:self-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-semibold text-teal-900">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
            Actionable & Grounded
          </span>
        </div>
      </div>

      {/* Timeline items */}
      <div className="relative space-y-6 before:absolute before:inset-0 before:left-5 before:h-full before:w-0.5 before:bg-slate-200 before:hidden md:before:block">
        {plan.items.map((item, index) => (
          <article
            key={item.period}
            className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-5 sm:p-6 transition hover:bg-white hover:shadow-md hover:border-teal-200"
          >
            {/* Header: Period, Timing, Urgency */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs border border-slate-200">
                  {getPeriodIcon(item.period)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.period} Routine
                  </h3>
                  <span className="text-xs font-medium text-slate-500">
                    {item.timeRange}
                  </span>
                </div>
              </div>

              <div>{getUrgencyBadge(item.urgency)}</div>
            </div>

            {/* Action Card */}
            <div className="space-y-3.5">
              {/* ACTION */}
              <div className="rounded-xl border border-teal-100 bg-white p-3.5">
                <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700 block mb-1">
                  Recommended Action
                </span>
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  {item.action}
                </p>
              </div>

              {/* WHY IT MATTERS */}
              <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 block mb-1">
                  Why It Matters
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {item.whyItMatters}
                </p>
              </div>

              {/* SUSTAINABLE ALTERNATIVE */}
              <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-emerald-800 mb-1">
                  <Leaf className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Sustainable Alternative</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-emerald-950">
                  {item.sustainableAlternative}
                </p>
              </div>

              {/* CAUSAL IMPACT EXPLANATION (Choice -> Immediate effect -> Why it helps) */}
              <div className="rounded-xl border border-slate-200/70 bg-slate-100/70 p-3.5">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-600 block mb-2">
                  Direct Impact Breakdown
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center text-xs">
                  <div className="rounded-lg bg-white p-2.5 border border-slate-200">
                    <span className="font-semibold text-slate-500 block text-[10px] uppercase">
                      Your Choice
                    </span>
                    <span className="font-medium text-slate-800">
                      {item.impactExplanation.choice}
                    </span>
                  </div>

                  <div className="rounded-lg bg-white p-2.5 border border-slate-200">
                    <span className="font-semibold text-teal-600 block text-[10px] uppercase">
                      Immediate Effect
                    </span>
                    <span className="font-medium text-slate-800">
                      {item.impactExplanation.immediateEffect}
                    </span>
                  </div>

                  <div className="rounded-lg bg-white p-2.5 border border-slate-200">
                    <span className="font-semibold text-emerald-700 block text-[10px] uppercase">
                      Environmental & Health Benefit
                    </span>
                    <span className="font-medium text-slate-800">
                      {item.impactExplanation.environmentalOrHealthBenefit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

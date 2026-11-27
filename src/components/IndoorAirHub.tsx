'use client';

import React, { useState } from 'react';
import { INDOOR_AIR_HACKS } from '@/lib/indoor-hacks';
import { IndoorHack } from '@/types';
import { Home, CheckCircle, XCircle, HelpCircle, Shield, Wind } from 'lucide-react';
import { RoomInspector } from './RoomInspector';

export const IndoorAirHub: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Hacks' },
    { id: 'ventilation', label: 'Ventilation' },
    { id: 'cooking', label: 'Kitchen & Cooking' },
    { id: 'dust_control', label: 'Dust & Cleaning' },
    { id: 'air_purification', label: 'Air Purifiers' },
    { id: 'lifestyle', label: 'Combustion Habits' },
  ];

  const filteredHacks = selectedCategory === 'all'
    ? INDOOR_AIR_HACKS
    : INDOOR_AIR_HACKS.filter(h => h.category === selectedCategory);

  return (
    <section 
      aria-label="Cleaner Air Indoors Hub"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Indoor Air Quality Hub</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Cleaner Air Indoors
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Practical, scientifically validated strategies to keep indoor air clean during severe winter smog
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Room-by-Room Navigator */}
      <RoomInspector />

      {/* Grid of Hacks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredHacks.map((hack: IndoorHack) => (
          <div
            key={hack.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition hover:bg-white hover:border-teal-200 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {hack.title}
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    hack.priority === 'critical'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  {hack.priority}
                </span>
              </div>

              {/* Three explicit columns: Do this, Avoid this, Why it matters */}
              <div className="space-y-2.5 text-xs">
                {/* DO THIS */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 uppercase tracking-wider text-[11px] mb-1">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Do This</span>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    {hack.doThis}
                  </p>
                </div>

                {/* AVOID THIS */}
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                  <div className="flex items-center gap-1.5 font-bold text-rose-800 uppercase tracking-wider text-[11px] mb-1">
                    <XCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                    <span>Avoid This</span>
                  </div>
                  <p className="text-slate-800 leading-relaxed font-medium">
                    {hack.avoidThis}
                  </p>
                </div>

                {/* WHY IT MATTERS */}
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-1.5 font-bold text-slate-600 uppercase tracking-wider text-[11px] mb-1">
                    <HelpCircle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Why It Matters</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {hack.whyItMatters}
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific Grounding Note */}
            <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex items-start gap-1.5 text-[11px] text-slate-500">
              <Shield className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Scientific context:</strong> {hack.scientificGrounding}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

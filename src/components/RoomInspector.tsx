'use client';

import React, { useState } from 'react';
import { Home, CookingPot, Bed, DoorOpen, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';

interface RoomZone {
  id: string;
  name: string;
  icon: string;
  highlight: string;
  doThis: string;
  avoidThis: string;
  scienceTip: string;
}

export const RoomInspector: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState<string>('kitchen');

  const rooms: RoomZone[] = [
    {
      id: 'kitchen',
      name: 'Kitchen & Cooking',
      icon: 'CookingPot',
      highlight: 'Primary indoor source of toxic nitrogen dioxide (NO2) and cooking aerosol particulates.',
      doThis: 'Turn range hood on 1 minute before firing stove; close bedroom doors; consider electric induction plates for simmer meals.',
      avoidThis: 'Avoid frying, deep roasting, or wok-searing with windows closed and without active extractor fan.',
      scienceTip: 'Unvented gas flame combustion rapidly pushes indoor NO2 concentrations past WHO 1-hour safe limits.',
    },
    {
      id: 'bedroom',
      name: 'Bedroom Sanctuary',
      icon: 'Bed',
      highlight: 'Critical zone for 7-8 hours of uninterrupted respiratory recovery and lung cilia clearance.',
      doThis: 'Position true HEPA purifier 2 feet away from walls; run continuously on auto/medium during sleep; seal door thresholds.',
      avoidThis: 'Never burn mosquito coils, agarbatti/incense, or paraffin candles in closed sleeping quarters.',
      scienceTip: 'A single burning incense stick releases particulate soot equivalent to smoking multiple cigarettes.',
    },
    {
      id: 'living',
      name: 'Living Room & Windows',
      icon: 'Home',
      highlight: 'Main interface between ambient urban outdoor smog and indoor family living zones.',
      doThis: 'Ventilate only during mid-afternoon solar convection (1:00 PM – 3:30 PM); use damp microfiber cloths for surface dusting.',
      avoidThis: 'Avoid opening windows during early dawn (6:00 AM – 9:30 AM) and avoid dry broom sweeping that resuspends settled dust.',
      scienceTip: 'Dry sweeping keeps settled toxic road dust and heavy metals suspended in breathing zones for 4 to 8 hours.',
    },
    {
      id: 'entryway',
      name: 'Entryway & Door Thresholds',
      icon: 'DoorOpen',
      highlight: 'High-traffic infiltration barrier against street soot, shoes, and pressure stack leakage.',
      doThis: 'Roll a damp towel or install inexpensive rubber weather-strips at door bases; institute a strict shoe-drop zone at entrance.',
      avoidThis: 'Avoid leaving doors ajar during corridor drafts or letting dirty street footwear enter interior rugs.',
      scienceTip: 'Weather-stripping entrance doors cuts passive ambient smog infiltration rate by 35% to 50%.',
    },
  ];

  const current = rooms.find(r => r.id === activeRoom) || rooms[0];

  return (
    <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50/40 via-white to-slate-50 p-5 sm:p-6 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Home className="h-4 w-4 text-teal-700" />
        <h3 className="text-sm sm:text-base font-bold text-slate-900">
          Room-by-Room Clean Air Inspector
        </h3>
        <span className="rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold px-2 py-0.5 ml-auto">
          Interactive Zone Map
        </span>
      </div>

      {/* Room Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {rooms.map(room => (
          <button
            key={room.id}
            type="button"
            onClick={() => setActiveRoom(room.id)}
            className={`rounded-xl p-2.5 text-xs font-bold transition border flex items-center justify-center gap-1.5 ${
              activeRoom === room.id
                ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{room.name}</span>
          </button>
        ))}
      </div>

      {/* Active Room Inspection Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <p className="text-xs font-semibold text-slate-600 italic">
          {current.highlight}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
            <div className="flex items-center gap-1.5 font-bold text-emerald-800 uppercase tracking-wider text-[10px] mb-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Zone Protocol (Do This)</span>
            </div>
            <p className="text-slate-800 font-medium leading-relaxed">
              {current.doThis}
            </p>
          </div>

          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3">
            <div className="flex items-center gap-1.5 font-bold text-rose-800 uppercase tracking-wider text-[10px] mb-1">
              <XCircle className="h-3.5 w-3.5 text-rose-600" />
              <span>Hazard To Avoid</span>
            </div>
            <p className="text-slate-800 font-medium leading-relaxed">
              {current.avoidThis}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-teal-800 pt-1">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-600 shrink-0" />
          <span><strong>Scientific takeaway:</strong> {current.scienceTip}</span>
        </div>
      </div>
    </div>
  );
};

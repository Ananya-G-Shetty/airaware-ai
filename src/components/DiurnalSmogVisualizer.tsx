'use client';

import React, { useState } from 'react';
import { Sun, Moon, Wind, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import { AQICategory } from '@/types';

interface DiurnalSmogVisualizerProps {
  aqiCategory: AQICategory;
  city: string;
}

interface HourData {
  hour: number;
  label: string;
  inversionLevel: 'high' | 'moderate' | 'low';
  relativeRisk: number; // 0 to 100
  note: string;
  recommendedAction: string;
}

export const DiurnalSmogVisualizer: React.FC<DiurnalSmogVisualizerProps> = ({
  aqiCategory,
  city,
}) => {
  const [selectedHour, setSelectedHour] = useState<number>(14); // Default to 2 PM (Best window)

  // 24-hour meteorological diurnal profile based on winter temperature inversion models
  const hoursData: HourData[] = [
    { hour: 0, label: '12 AM', inversionLevel: 'high', relativeRisk: 80, note: 'Cold air trapped near ground; stagnant nocturnal boundary layer.', recommendedAction: 'Keep windows sealed; run bedroom air purifier.' },
    { hour: 2, label: '2 AM', inversionLevel: 'high', relativeRisk: 85, note: 'Nocturnal inversion layer at lowest height.', recommendedAction: 'Keep home sealed.' },
    { hour: 4, label: '4 AM', inversionLevel: 'high', relativeRisk: 90, note: 'Coldest ground temperatures; maximum particulate concentration.', recommendedAction: 'Do not ventilate.' },
    { hour: 6, label: '6 AM', inversionLevel: 'high', relativeRisk: 95, note: 'Dawn traffic rush starts while cold air lid remains trapped.', recommendedAction: 'Avoid outdoor exercise; keep windows shut.' },
    { hour: 8, label: '8 AM', inversionLevel: 'high', relativeRisk: 98, note: 'Peak morning commuter exhaust mixed into cold inversion fog.', recommendedAction: 'Mandatory N95 mask for transit departures.' },
    { hour: 10, label: '10 AM', inversionLevel: 'moderate', relativeRisk: 75, note: 'Early sunlight begins warming the surface; inversion weak.', recommendedAction: 'Moderate transit; keep windows closed.' },
    { hour: 12, label: '12 PM', inversionLevel: 'low', relativeRisk: 45, note: 'Solar convection initiates vertical atmospheric mixing.', recommendedAction: 'Air conditions improving significantly.' },
    { hour: 14, label: '2 PM', inversionLevel: 'low', relativeRisk: 30, note: 'Peak solar buoyancy lifting and diluting ground smog.', recommendedAction: 'OPTIMAL WINDOW: Safe for brief ventilation and errands.' },
    { hour: 16, label: '4 PM', inversionLevel: 'low', relativeRisk: 40, note: 'Atmospheric mixing remains active before sunset.', recommendedAction: 'Wrap up outdoor tasks before temperatures drop.' },
    { hour: 18, label: '6 PM', inversionLevel: 'moderate', relativeRisk: 80, note: 'Ground cools rapidly; nocturnal inversion re-establishes; evening rush.', recommendedAction: 'Close all exterior doors and windows.' },
    { hour: 20, label: '8 PM', inversionLevel: 'high', relativeRisk: 90, note: 'Heavy evening commuter emissions trapped below inversion ceiling.', recommendedAction: 'Stay indoors; avoid outdoor corridors.' },
    { hour: 22, label: '10 PM', inversionLevel: 'high', relativeRisk: 85, note: 'Settled nocturnal smog layer across residential zones.', recommendedAction: 'Continuous HEPA filtration in bedrooms.' },
  ];

  const currentHourData = hoursData.find(h => h.hour === selectedHour) || hoursData[7];

  return (
    <section 
      aria-label="24-Hour Atmospheric Inversion Visualizer"
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm transition hover:shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">
            <Sun className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            <span>Atmospheric Science Visualizer</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            24-Hour Diurnal Smog & Solar Lift Curve
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Interactive breakdown of winter temperature inversion traps in <strong>{city}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Best Window: 1:00 PM – 3:30 PM
          </span>
        </div>
      </div>

      {/* Interactive Bar Chart / Timeline */}
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-1 sm:gap-2 h-40 pt-4 px-2 bg-slate-50/80 rounded-2xl border border-slate-200/70">
          {hoursData.map((d) => {
            const isSelected = d.hour === selectedHour;
            const isSafeWindow = d.inversionLevel === 'low';
            
            // Bar color logic
            let barBg = 'bg-rose-400 hover:bg-rose-500';
            if (d.inversionLevel === 'moderate') barBg = 'bg-amber-400 hover:bg-amber-500';
            if (d.inversionLevel === 'low') barBg = 'bg-emerald-500 hover:bg-emerald-600';

            return (
              <button
                key={d.hour}
                type="button"
                onClick={() => setSelectedHour(d.hour)}
                className="flex-1 flex flex-col items-center justify-end h-full group focus:outline-none"
                title={`${d.label}: Risk Level ${d.relativeRisk}% (${d.inversionLevel})`}
              >
                <div 
                  className={`w-full max-w-[28px] rounded-t-md transition-all duration-300 ${barBg} ${
                    isSelected ? 'ring-2 ring-slate-900 ring-offset-2 scale-105' : 'opacity-85'
                  }`}
                  style={{ height: `${d.relativeRisk}%` }}
                />
                <span className={`text-[10px] mt-2 font-medium ${isSelected ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                  {d.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span>Cleanest Solar Lift Window (Low Smog Trap)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span>Moderate Boundary Layer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span>Severe Inversion Trap (Dawn & Night Fog)</span>
          </div>
        </div>

        {/* Selected Hour Detail Card */}
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-slate-50 p-5 mt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-slate-900 text-white px-3 py-1 text-xs font-bold">
                {currentHourData.label}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Atmospheric State at {currentHourData.label}
              </h3>
            </div>

            <span
              className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider self-start sm:self-auto ${
                currentHourData.inversionLevel === 'low'
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : currentHourData.inversionLevel === 'moderate'
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-rose-100 text-rose-800 border border-rose-300'
              }`}
            >
              {currentHourData.inversionLevel} Inversion Risk ({currentHourData.relativeRisk}%)
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
            {currentHourData.note}
          </p>

          <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3 flex items-start gap-2 text-xs">
            <CheckCircle className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
            <span className="text-teal-950 font-medium">
              <strong>Action for this time:</strong> {currentHourData.recommendedAction}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

'use client';

import React from 'react';
import { Wind, MapPin, User } from 'lucide-react';
import { UserProfile, AirQualityData } from '@/types';
import { cn } from '@/lib/utils';

interface HeaderProps {
  profile: UserProfile;
  airQuality: AirQualityData | null;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({ profile, airQuality, onOpenProfile }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-700 to-teal-500 text-white shadow-sm shadow-teal-500/20">
            <Wind className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900">AirAware</span>
              <span className="rounded-md bg-teal-100 px-1.5 py-0.5 text-xs font-semibold text-teal-800">
                AI
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
              Smarter choices for cleaner air
            </p>
          </div>
        </div>

        {/* Location & Profile Action */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Location Badge */}
          <button
            onClick={onOpenProfile}
            className={cn(
              "flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition",
              "hover:bg-slate-100 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
            )}
            title="Change Location & Routine"
            aria-label={`Location: ${profile.location.city}. Click to change.`}
          >
            <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span className="max-w-[120px] truncate sm:max-w-none">{profile.location.city}</span>
          </button>

          {/* Profile Trigger */}
          <button
            onClick={onOpenProfile}
            className={cn(
              "flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-semibold text-teal-900 transition",
              "hover:bg-teal-100 hover:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
            )}
            aria-label="Edit personal profile and lifestyle settings"
          >
            <User className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span className="hidden sm:inline capitalize">
              {profile.lifestyle.replace(/_/g, ' ')}
            </span>
            <span className="sm:hidden">Profile</span>
          </button>
        </div>
      </div>
    </header>
  );
};

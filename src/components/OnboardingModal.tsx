'use client';

import React, { useState } from 'react';
import { UserProfile, UserLocation, DailyRoutine } from '@/types';
import { POPULAR_CITIES, LIFESTYLE_OPTIONS } from '@/lib/constants';
import { X, MapPin, Navigation, Shield, Check, AlertCircle } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<UserProfile>(currentProfile);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'success' | 'error'>('idle');
  const [geoNotice, setGeoNotice] = useState<string>('');

  if (!isOpen) return null;

  const handleCitySelect = (cityObj: UserLocation) => {
    setFormData(prev => ({
      ...prev,
      location: { ...cityObj, source: 'preset' },
    }));
  };

  const handleBrowserGeolocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('error');
      setGeoNotice('Geolocation is not supported by your browser.');
      return;
    }

    setGeoStatus('locating');
    setGeoNotice('Requesting browser permission to detect approximate latitude and longitude...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = parseFloat(pos.coords.latitude.toFixed(4));
        const lon = parseFloat(pos.coords.longitude.toFixed(4));
        setFormData(prev => ({
          ...prev,
          location: {
            city: 'Detected Local Area',
            country: 'Local',
            latitude: lat,
            longitude: lon,
            source: 'browser',
            isApproximate: true,
          },
        }));
        setGeoStatus('success');
        setGeoNotice(`Coordinates captured (${lat}, ${lon}). No exact address is stored.`);
      },
      (err) => {
        setGeoStatus('error');
        setGeoNotice(
          err.code === 1
            ? 'Location permission was denied. You can select a city manually below.'
            : 'Unable to detect position. Please pick a city manually.'
        );
      },
      { timeout: 8000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div>
            <h2 id="modal-title" className="text-xl font-extrabold text-slate-900">
              Personalize Your Air Action Plan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize recommendations for your exact location, lifestyle, and household routine
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. LOCATION */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              1. Location Selection
            </label>

            {/* Quick Geo trigger */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button
                type="button"
                onClick={handleBrowserGeolocation}
                disabled={geoStatus === 'locating'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50/70 px-3.5 py-2 text-xs font-semibold text-teal-900 transition hover:bg-teal-100 disabled:opacity-50"
              >
                <Navigation className="h-3.5 w-3.5 text-teal-700" />
                <span>{geoStatus === 'locating' ? 'Detecting...' : 'Use My Browser Location'}</span>
              </button>

              <span className="text-xs text-slate-500">
                Current: <strong className="text-slate-800">{formData.location.city}</strong> ({formData.location.latitude.toFixed(2)}°, {formData.location.longitude.toFixed(2)}°)
              </span>
            </div>

            {geoNotice && (
              <p className={`text-xs ${geoStatus === 'error' ? 'text-rose-600' : 'text-teal-700 font-medium'}`}>
                {geoNotice}
              </p>
            )}

            {/* Popular Cities Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
              {POPULAR_CITIES.map((c) => {
                const isSelected = formData.location.city === c.city;
                return (
                  <button
                    key={c.city}
                    type="button"
                    onClick={() => handleCitySelect(c)}
                    className={`rounded-xl border p-2 text-center text-xs font-medium transition ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold'
                        : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {c.city}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. LIFESTYLE */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              2. Household / Lifestyle Persona
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LIFESTYLE_OPTIONS.map((opt) => {
                const isSelected = formData.lifestyle === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setFormData(prev => ({ ...prev, lifestyle: opt.id }))}
                    className={`cursor-pointer rounded-2xl border p-3 transition ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/60 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{opt.label}</span>
                      {isSelected && <Check className="h-4 w-4 text-teal-600" />}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{opt.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. DAILY ROUTINE INPUTS */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              3. Daily Habits & Routine
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Primary Commute Mode
                </label>
                <select
                  value={formData.routine.transportMode}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    routine: { ...prev.routine, transportMode: e.target.value as DailyRoutine['transportMode'] }
                  }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="car_solo">Solo Car / Cab</option>
                  <option value="carpool">Shared Carpool</option>
                  <option value="metro_bus">Metro / Public Bus</option>
                  <option value="two_wheeler">Motorcycle / Scooter</option>
                  <option value="bicycle">Bicycle</option>
                  <option value="walking">Walking</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Outdoor Physical Activity
                </label>
                <select
                  value={formData.routine.outdoorActivity}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    routine: { ...prev.routine, outdoorActivity: e.target.value as DailyRoutine['outdoorActivity'] }
                  }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="running_cycling">Running / Cycling</option>
                  <option value="walking">Morning / Evening Walk</option>
                  <option value="sports">Outdoor Team Sports</option>
                  <option value="commute_only">Commute Transit Only</option>
                  <option value="none">Mostly Indoors</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Cooking Habits
                </label>
                <select
                  value={formData.routine.cookingHabit}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    routine: { ...prev.routine, cookingHabit: e.target.value as DailyRoutine['cookingHabit'] }
                  }))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="gas_stove">LPG / Gas Burner</option>
                  <option value="induction">Electric Induction</option>
                  <option value="traditional_fuel">Wood / Biomass</option>
                  <option value="minimal">Minimal Cooking / Takeout</option>
                </select>
              </div>
            </div>
          </div>

          {/* 4. HEALTH SENSITIVITY */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              4. Household Health Considerations
            </span>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.vulnerabilities.hasAsthmaOrRespiratory}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    vulnerabilities: {
                      ...prev.vulnerabilities,
                      hasAsthmaOrRespiratory: e.target.checked,
                    }
                  }))}
                  className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4"
                />
                <span>Member with Asthma, Allergies or Respiratory condition</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.vulnerabilities.hasElderlyOrInfants}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    vulnerabilities: {
                      ...prev.vulnerabilities,
                      hasElderlyOrInfants: e.target.checked,
                    }
                  }))}
                  className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4"
                />
                <span>Elderly family member (65+) or young children/infants</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-700 px-6 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-800"
            >
              Generate Updated Action Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

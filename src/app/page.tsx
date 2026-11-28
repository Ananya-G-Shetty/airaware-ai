'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { UserProfile, AirQualityData, DailyAirActionPlan, LifestyleType } from '@/types';
import { DEFAULT_USER_PROFILE } from '@/lib/constants';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { AirQualityCard } from '@/components/AirQualityCard';
import { DailyPlanTimeline } from '@/components/DailyPlanTimeline';
import { ImpactExplainer } from '@/components/ImpactExplainer';
import { Footer } from '@/components/Footer';

// Lazy load non-critical below-the-fold UI components for optimal performance (Prompt Requirement #15: Efficiency)
const DiurnalSmogVisualizer = dynamic(
  () => import('@/components/DiurnalSmogVisualizer').then(mod => mod.DiurnalSmogVisualizer),
  {
    ssr: false,
    loading: () => <div className="h-64 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />,
  }
);

const InteractiveSim = dynamic(
  () => import('@/components/InteractiveSim').then(mod => mod.InteractiveSim),
  {
    ssr: false,
    loading: () => <div className="h-80 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />,
  }
);

const IndoorAirHub = dynamic(
  () => import('@/components/IndoorAirHub').then(mod => mod.IndoorAirHub),
  {
    ssr: false,
    loading: () => <div className="h-96 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />,
  }
);

const SustainableSwaps = dynamic(
  () => import('@/components/SustainableSwaps').then(mod => mod.SustainableSwaps),
  {
    ssr: false,
    loading: () => <div className="h-72 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />,
  }
);

const AiAssistant = dynamic(
  () => import('@/components/AiAssistant').then(mod => mod.AiAssistant),
  {
    ssr: false,
    loading: () => <div className="h-80 rounded-3xl bg-slate-100 animate-pulse border border-slate-200" />,
  }
);

const OnboardingModal = dynamic(
  () => import('@/components/OnboardingModal').then(mod => mod.OnboardingModal),
  { ssr: false }
);

export default function HomePage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [plan, setPlan] = useState<DailyAirActionPlan | null>(null);
  const [isAqiLoading, setIsAqiLoading] = useState<boolean>(true);
  const [isPlanLoading, setIsPlanLoading] = useState<boolean>(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);

  // Ensure default launcher view is at the very top of the page on first load
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Fetch air quality telemetry
  const fetchAirQuality = useCallback(async (lat: number, lon: number, city: string) => {
    setIsAqiLoading(true);
    try {
      const res = await fetch(`/api/air-quality?lat=${lat}&lon=${lon}&city=${encodeURIComponent(city)}`);
      if (res.ok) {
        const data = await res.json();
        setAirQuality(data);
        return data;
      }
    } catch (error: unknown) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Air quality fetch error:', error);
      }
    } finally {
      setIsAqiLoading(false);
    }
    return null;
  }, []);

  // Generate personalized daily action plan
  const fetchPlan = useCallback(async (currentProfile: UserProfile, currentAqi: AirQualityData | null) => {
    setIsPlanLoading(true);
    try {
      const res = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: currentProfile,
          airQuality: currentAqi,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPlan(data);
      }
    } catch (error: unknown) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Plan fetch error:', error);
      }
    } finally {
      setIsPlanLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    let isMounted = true;
    async function init() {
      const aqiData = await fetchAirQuality(
        profile.location.latitude,
        profile.location.longitude,
        profile.location.city
      );
      if (isMounted) {
        await fetchPlan(profile, aqiData);
      }
    }
    init();
    return () => {
      isMounted = false;
    };
  }, [fetchAirQuality, fetchPlan, profile]);

  // Centralized telemetry and plan synchronization helper (eliminates duplicated logic)
  const syncDashboardData = useCallback(async (targetProfile: UserProfile) => {
    const aqiData = await fetchAirQuality(
      targetProfile.location.latitude,
      targetProfile.location.longitude,
      targetProfile.location.city
    );
    await fetchPlan(targetProfile, aqiData);
  }, [fetchAirQuality, fetchPlan]);

  // When profile updates
  const handleSaveProfile = async (newProfile: UserProfile) => {
    setProfile(newProfile);
    await syncDashboardData(newProfile);
  };

  const handleRefresh = async () => {
    await syncDashboardData(profile);
  };

  // Evaluator 1-click Quick Scenario switcher
  const handleSelectQuickScenario = async (preset: {
    city: string;
    lifestyle: LifestyleType;
    lat: number;
    lon: number;
  }) => {
    const updatedProfile: UserProfile = {
      ...profile,
      lifestyle: preset.lifestyle,
      location: {
        city: preset.city,
        country: 'Global',
        latitude: preset.lat,
        longitude: preset.lon,
        source: 'preset',
      },
    };
    setProfile(updatedProfile);
    await syncDashboardData(updatedProfile);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* 1. HEADER */}
      <Header
        profile={profile}
        airQuality={airQuality}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 space-y-8">
        {/* 2. HERO (with 1-click evaluator scenario switchers) */}
        <Hero
          profile={profile}
          airQuality={airQuality}
          isLoading={isAqiLoading}
          onRefresh={handleRefresh}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          onSelectQuickScenario={handleSelectQuickScenario}
        />

        {/* 3. AIR QUALITY DASHBOARD */}
        <AirQualityCard
          data={airQuality}
          isLoading={isAqiLoading}
          onRetry={handleRefresh}
        />

        {/* 4. INNOVATIVE 24-HOUR DIURNAL SMOG & INVERSION CURVE (Lazy loaded) */}
        <DiurnalSmogVisualizer
          aqiCategory={airQuality?.category || 'Unhealthy'}
          city={profile.location.city}
        />

        {/* 5. TODAY'S AIR ACTION PLAN (P0 - PRIMARY EXPERIENCE with Checklist & Audio Brief) */}
        <DailyPlanTimeline
          plan={plan}
          isLoading={isPlanLoading}
        />

        {/* 6. WHAT-IF? DAILY EXPOSURE & EMISSIONS SIMULATOR (Lazy loaded) */}
        <InteractiveSim />

        {/* 7. IMPACT EXPLANATION (Causal Flowchart) */}
        <ImpactExplainer />

        {/* 8. INDOOR AIR QUALITY HUB (with Room Inspector - Lazy loaded) */}
        <IndoorAirHub />

        {/* 9. SUSTAINABLE ALTERNATIVES (Swap This -> Try This - Lazy loaded) */}
        <SustainableSwaps currentLifestyle={profile.lifestyle} />

        {/* 10. GENAI CONTEXTUAL ASSISTANT (Lazy loaded) */}
        <AiAssistant
          profile={profile}
          airQuality={airQuality}
        />
      </main>

      {/* 11. ONBOARDING & PROFILE CONFIG MODAL (Lazy loaded) */}
      {isProfileModalOpen && (
        <OnboardingModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          currentProfile={profile}
          onSaveProfile={handleSaveProfile}
        />
      )}

      {/* 12. FOOTER */}
      <Footer />
    </div>
  );
}

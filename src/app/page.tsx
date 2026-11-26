'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, AirQualityData, DailyAirActionPlan } from '@/types';
import { DEFAULT_USER_PROFILE } from '@/lib/constants';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { AirQualityCard } from '@/components/AirQualityCard';
import { DailyPlanTimeline } from '@/components/DailyPlanTimeline';
import { IndoorAirHub } from '@/components/IndoorAirHub';
import { SustainableSwaps } from '@/components/SustainableSwaps';
import { AiAssistant } from '@/components/AiAssistant';
import { OnboardingModal } from '@/components/OnboardingModal';
import { ImpactExplainer } from '@/components/ImpactExplainer';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [plan, setPlan] = useState<DailyAirActionPlan | null>(null);
  const [isAqiLoading, setIsAqiLoading] = useState<boolean>(true);
  const [isPlanLoading, setIsPlanLoading] = useState<boolean>(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);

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
    } catch {
      // Fallback handled in API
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
    } catch {
      // Fallback
    } finally {
      setIsPlanLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    async function init() {
      const aqiData = await fetchAirQuality(
        profile.location.latitude,
        profile.location.longitude,
        profile.location.city
      );
      await fetchPlan(profile, aqiData);
    }
    init();
  }, [fetchAirQuality, fetchPlan, profile.location.latitude, profile.location.longitude, profile.location.city]);

  // When profile updates
  const handleSaveProfile = async (newProfile: UserProfile) => {
    setProfile(newProfile);
    const aqiData = await fetchAirQuality(
      newProfile.location.latitude,
      newProfile.location.longitude,
      newProfile.location.city
    );
    await fetchPlan(newProfile, aqiData);
  };

  const handleRefresh = async () => {
    const aqiData = await fetchAirQuality(
      profile.location.latitude,
      profile.location.longitude,
      profile.location.city
    );
    await fetchPlan(profile, aqiData);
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
        {/* 2. HERO */}
        <Hero
          profile={profile}
          airQuality={airQuality}
          isLoading={isAqiLoading}
          onRefresh={handleRefresh}
          onOpenProfile={() => setIsProfileModalOpen(true)}
        />

        {/* 3. AIR QUALITY DASHBOARD */}
        <AirQualityCard
          data={airQuality}
          isLoading={isAqiLoading}
          onRetry={handleRefresh}
        />

        {/* 4. TODAY'S AIR ACTION PLAN (P0 - PRIMARY EXPERIENCE) */}
        <DailyPlanTimeline
          plan={plan}
          isLoading={isPlanLoading}
        />

        {/* 5. IMPACT EXPLANATION */}
        <ImpactExplainer />

        {/* 6. INDOOR AIR QUALITY HUB */}
        <IndoorAirHub />

        {/* 7. SUSTAINABLE ALTERNATIVES */}
        <SustainableSwaps currentLifestyle={profile.lifestyle} />

        {/* 8. AI ASSISTANT */}
        <AiAssistant
          profile={profile}
          airQuality={airQuality}
        />
      </main>

      {/* 9. ONBOARDING & PROFILE CONFIG MODAL */}
      <OnboardingModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentProfile={profile}
        onSaveProfile={handleSaveProfile}
      />

      {/* 10. FOOTER */}
      <Footer />
    </div>
  );
}

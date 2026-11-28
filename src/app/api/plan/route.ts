import { NextRequest, NextResponse } from 'next/server';
import { userProfileSchema } from '@/lib/validation';
import { generateDailyActionPlan } from '@/lib/recommendation-engine';
import { getAirQualityData } from '@/lib/air-quality';
import { AirQualityData, DailyAirActionPlan, UserProfile } from '@/types';

// In-memory cache for generated plans to avoid recalculating identical plans
const planCache = new Map<string, { plan: DailyAirActionPlan; expiresAt: number }>();
const PLAN_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parseResult = userProfileSchema.safeParse(body.profile);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid profile data', details: parseResult.error.flatten() },
        { status: 400 }
      );
    }

    const profile: UserProfile = parseResult.data as UserProfile;
    const airQuality: AirQualityData = body.airQuality || 
      await getAirQualityData(profile.location.latitude, profile.location.longitude, profile.location.city);

    const cacheKey = `${profile.lifestyle}_${profile.location.city}_${airQuality.category}_${profile.routine.outdoorActivity}_${profile.routine.cookingHabit}`;
    const now = Date.now();
    const cached = planCache.get(cacheKey);

    if (cached && cached.expiresAt > now) {
      return NextResponse.json(cached.plan, {
        headers: { 'X-Cache-Status': 'HIT' }
      });
    }

    const plan = generateDailyActionPlan(profile, airQuality);
    planCache.set(cacheKey, { plan, expiresAt: now + PLAN_CACHE_TTL_MS });

    return NextResponse.json(plan, {
      headers: { 'X-Cache-Status': 'MISS' }
    });
  } catch (error: unknown) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Plan route error:', error);
    }
    return NextResponse.json(
      { error: 'Failed to generate personalized daily action plan' },
      { status: 500 }
    );
  }
}

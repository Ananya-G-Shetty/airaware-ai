import { NextRequest, NextResponse } from 'next/server';
import { userProfileSchema } from '@/lib/validation';
import { generateDailyActionPlan } from '@/lib/recommendation-engine';
import { getAirQualityData } from '@/lib/air-quality';
import { AirQualityData } from '@/types';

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

    const profile = parseResult.data;
    const airQuality: AirQualityData = body.airQuality || 
      await getAirQualityData(profile.location.latitude, profile.location.longitude, profile.location.city);

    const plan = generateDailyActionPlan(profile as any, airQuality);
    return NextResponse.json(plan);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate personalized daily action plan' },
      { status: 500 }
    );
  }
}

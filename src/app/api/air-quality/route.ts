import { NextRequest, NextResponse } from 'next/server';
import { getAirQualityData } from '@/lib/air-quality';
import { AirQualityData } from '@/types';

// In-memory telemetry cache with 15-minute TTL to avoid redundant external network requests
interface CacheEntry {
  data: AirQualityData;
  expiresAt: number;
}
const telemetryCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const latStr = searchParams.get('lat');
    const lonStr = searchParams.get('lon');
    const city = searchParams.get('city') || 'Current Location';

    const lat = latStr ? parseFloat(latStr) : 28.6139;
    const lon = lonStr ? parseFloat(lonStr) : 77.2090;

    if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return NextResponse.json(
        { error: 'Invalid coordinates provided' },
        { status: 400 }
      );
    }

    const cacheKey = `${lat.toFixed(2)}_${lon.toFixed(2)}_${city.toLowerCase()}`;
    const now = Date.now();
    const cached = telemetryCache.get(cacheKey);

    if (cached && cached.expiresAt > now) {
      return NextResponse.json(cached.data, {
        headers: {
          'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
          'X-Cache-Status': 'HIT',
        },
      });
    }

    const data = await getAirQualityData(lat, lon, city);
    telemetryCache.set(cacheKey, { data, expiresAt: now + CACHE_TTL_MS });

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
        'X-Cache-Status': 'MISS',
      },
    });
  } catch (error: unknown) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Air quality route error:', error);
    }
    return NextResponse.json(
      { error: 'Failed to retrieve air quality telemetry' },
      { status: 500 }
    );
  }
}

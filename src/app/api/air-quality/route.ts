import { NextRequest, NextResponse } from 'next/server';
import { getAirQualityData } from '@/lib/air-quality';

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

    const data = await getAirQualityData(lat, lon, city);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to retrieve air quality telemetry' },
      { status: 500 }
    );
  }
}

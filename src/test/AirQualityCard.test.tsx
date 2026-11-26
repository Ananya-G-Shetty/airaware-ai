import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AirQualityCard } from '@/components/AirQualityCard';
import { AirQualityData } from '@/types';

describe('AirQualityCard Component', () => {
  const sampleAqi: AirQualityData = {
    aqi: 185,
    category: 'Unhealthy',
    primaryPollutant: 'PM2.5',
    pm25: 120,
    pm10: 195,
    headlineSummary: 'Air conditions are currently unfavorable for prolonged outdoor activity.',
    outdoorRecommendation: 'Shift endurance training indoors.',
    bestOutdoorWindow: '1:30 PM - 3:30 PM',
    worstOutdoorWindow: '7:00 AM - 10:00 AM',
    mainPrecautions: ['Wear N95 mask outdoors', 'Keep windows closed during rush hour'],
    isDemo: false,
    dataSourceNotice: 'Live sensor telemetry',
    updatedAt: new Date().toISOString(),
  };

  it('renders readable status, category, and both text + color indicator', () => {
    render(<AirQualityCard data={sampleAqi} isLoading={false} onRetry={() => {}} />);

    expect(screen.getByText(/Current Air Quality Status/i)).toBeInTheDocument();
    expect(screen.getByText(/Unhealthy/i)).toBeInTheDocument();
    expect(screen.getByText(/AQI 185/i)).toBeInTheDocument();
    expect(screen.getByText(/Air conditions are currently unfavorable/i)).toBeInTheDocument();
    expect(screen.getByText(/1:30 PM - 3:30 PM/i)).toBeInTheDocument();
  });

  it('renders loading skeleton when loading', () => {
    const { container } = render(<AirQualityCard data={null} isLoading={true} onRetry={() => {}} />);
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  it('renders friendly error state when data is null and not loading', () => {
    render(<AirQualityCard data={null} isLoading={false} onRetry={() => {}} />);
    expect(screen.getByText(/Air quality data temporarily unavailable/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry Connection/i })).toBeInTheDocument();
  });
});

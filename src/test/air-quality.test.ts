import { describe, it, expect } from 'vitest';
import { categorizeAQI, generateUnderstandableSummary } from '@/lib/air-quality';

describe('Air Quality Classification and Summary Engine', () => {
  it('correctly categorizes AQI levels according to EPA / Global standards', () => {
    expect(categorizeAQI(25)).toBe('Good');
    expect(categorizeAQI(50)).toBe('Good');
    expect(categorizeAQI(75)).toBe('Moderate');
    expect(categorizeAQI(100)).toBe('Moderate');
    expect(categorizeAQI(130)).toBe('Unhealthy for Sensitive Groups');
    expect(categorizeAQI(150)).toBe('Unhealthy for Sensitive Groups');
    expect(categorizeAQI(180)).toBe('Unhealthy');
    expect(categorizeAQI(200)).toBe('Unhealthy');
    expect(categorizeAQI(250)).toBe('Very Unhealthy');
    expect(categorizeAQI(350)).toBe('Hazardous');
  });

  it('generates non-technical, human-understandable summaries rather than raw jargon', () => {
    const summary = generateUnderstandableSummary('Unhealthy', 120);
    expect(summary.headlineSummary).toContain('currently unfavorable');
    expect(summary.outdoorRecommendation).toContain('indoor');
    expect(summary.bestOutdoorWindow).toBeDefined();
    expect(summary.worstOutdoorWindow).toBeDefined();
    expect(summary.mainPrecautions.length).toBeGreaterThan(0);
  });

  it('generates clear protective advice for Hazardous conditions', () => {
    const hazardous = generateUnderstandableSummary('Hazardous', 350);
    expect(hazardous.headlineSummary).toContain('Emergency');
    expect(hazardous.outdoorRecommendation).toContain('avoid');
  });
});

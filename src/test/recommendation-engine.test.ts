import { describe, it, expect } from 'vitest';
import { generateDailyActionPlan } from '@/lib/recommendation-engine';
import { DEFAULT_USER_PROFILE } from '@/lib/constants';
import { AirQualityData } from '@/types';

describe('Personalized Daily Action Plan Engine', () => {
  const severeAirQuality: AirQualityData = {
    aqi: 280,
    category: 'Very Unhealthy',
    primaryPollutant: 'PM2.5',
    pm25: 220,
    pm10: 340,
    headlineSummary: 'Severe winter smog trap',
    outdoorRecommendation: 'Curtail outdoor exertion',
    bestOutdoorWindow: 'Avoid non-essential outdoor exposure',
    worstOutdoorWindow: 'All day',
    mainPrecautions: ['Run HEPA filter', 'Wear N95 mask'],
    isDemo: true,
    dataSourceNotice: 'Demo mode',
    updatedAt: new Date().toISOString(),
  };

  it('generates a 3-part timeline (Morning, Afternoon, Evening) for family profile', () => {
    const plan = generateDailyActionPlan(DEFAULT_USER_PROFILE, severeAirQuality);

    expect(plan.items).toHaveLength(3);
    const periods = plan.items.map(i => i.period);
    expect(periods).toEqual(['Morning', 'Afternoon', 'Evening']);
  });

  it('provides actionable steps and explains impact causality without vague filler', () => {
    const plan = generateDailyActionPlan(DEFAULT_USER_PROFILE, severeAirQuality);

    plan.items.forEach(item => {
      expect(item.action).toBeTruthy();
      expect(item.whyItMatters).toBeTruthy();
      expect(item.sustainableAlternative).toBeTruthy();
      expect(item.impactExplanation.choice).toBeTruthy();
      expect(item.impactExplanation.immediateEffect).toBeTruthy();
      expect(item.impactExplanation.environmentalOrHealthBenefit).toBeTruthy();
      // Verify no vague placeholder strings
      expect(item.action).not.toBe('Stay healthy.');
      expect(item.action).not.toBe('Protect the environment.');
    });
  });

  it('tailors recommendations for fitness enthusiasts during severe air', () => {
    const fitnessProfile = {
      ...DEFAULT_USER_PROFILE,
      lifestyle: 'fitness_enthusiast' as const,
      routine: {
        ...DEFAULT_USER_PROFILE.routine,
        outdoorActivity: 'running_cycling' as const,
      },
    };

    const plan = generateDailyActionPlan(fitnessProfile, severeAirQuality);
    const morning = plan.items.find(i => i.period === 'Morning');
    expect(morning?.action).toContain('indoor space');
    expect(morning?.whyItMatters).toContain('thermal inversion');
  });
});

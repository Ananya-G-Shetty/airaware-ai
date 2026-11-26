import { describe, it, expect } from 'vitest';
import { userProfileSchema, chatMessageSchema } from '@/lib/validation';

describe('Security & Input Validation with Zod', () => {
  it('validates a correct user profile schema', () => {
    const validProfile = {
      name: 'Ananya',
      location: {
        city: 'New Delhi',
        country: 'India',
        latitude: 28.6139,
        longitude: 77.2090,
        source: 'preset',
      },
      lifestyle: 'family_with_children',
      routine: {
        wakeUpTime: '06:30',
        workSchoolStart: '08:30',
        workSchoolEnd: '17:00',
        outdoorActivity: 'walking',
        transportMode: 'metro_bus',
        commuteDurationMinutes: 40,
        hoursOutdoors: 2,
        cookingHabit: 'induction',
        indoorEnvironment: 'purifier_present',
      },
      vulnerabilities: {
        hasAsthmaOrRespiratory: true,
        hasElderlyOrInfants: false,
      },
    };

    const result = userProfileSchema.safeParse(validProfile);
    expect(result.success).toBe(true);
  });

  it('rejects invalid coordinates and malicious input boundaries', () => {
    const invalidProfile = {
      location: {
        city: 'Invalid City',
        country: 'Nowhere',
        latitude: 150, // Invalid: exceeds 90
        longitude: 300, // Invalid: exceeds 180
        source: 'manual',
      },
      lifestyle: 'unknown_lifestyle',
    };

    const result = userProfileSchema.safeParse(invalidProfile);
    expect(result.success).toBe(false);
  });

  it('validates chat input and rejects empty or oversized message payloads', () => {
    expect(chatMessageSchema.safeParse({ message: '   ' }).success).toBe(false);
    expect(chatMessageSchema.safeParse({ message: 'When should I open windows?' }).success).toBe(true);
    expect(chatMessageSchema.safeParse({ message: 'a'.repeat(1500) }).success).toBe(false);
  });
});

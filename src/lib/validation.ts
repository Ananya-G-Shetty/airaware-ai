import { z } from 'zod';

export const userProfileSchema = z.object({
  name: z.string().trim().max(50).optional(),
  location: z.object({
    city: z.string().min(1, 'City name is required').max(100),
    country: z.string().min(1).max(100),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    source: z.enum(['browser', 'preset', 'manual']),
  }),
  lifestyle: z.enum([
    'student',
    'working_professional',
    'family_with_children',
    'senior_citizen',
    'outdoor_worker',
    'fitness_enthusiast',
  ]),
  routine: z.object({
    wakeUpTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:MM)'),
    workSchoolStart: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:MM)'),
    workSchoolEnd: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:MM)'),
    outdoorActivity: z.enum(['running_cycling', 'walking', 'sports', 'commute_only', 'none']),
    transportMode: z.enum(['car_solo', 'carpool', 'metro_bus', 'two_wheeler', 'bicycle', 'walking']),
    commuteDurationMinutes: z.number().min(0).max(360),
    hoursOutdoors: z.number().min(0).max(24),
    cookingHabit: z.enum(['gas_stove', 'induction', 'traditional_fuel', 'minimal']),
    indoorEnvironment: z.enum(['purifier_present', 'natural_ventilation', 'closed_ac', 'no_purifier']),
  }),
  vulnerabilities: z.object({
    hasAsthmaOrRespiratory: z.boolean(),
    hasElderlyOrInfants: z.boolean(),
  }),
});

export const chatMessageSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(1000, 'Message too long'),
  context: z.object({
    city: z.string().max(100),
    lifestyle: z.string().max(50),
    aqi: z.number().optional(),
    aqiCategory: z.string().optional(),
  }).optional(),
});

export type ValidatedUserProfile = z.infer<typeof userProfileSchema>;
export type ValidatedChatMessage = z.infer<typeof chatMessageSchema>;

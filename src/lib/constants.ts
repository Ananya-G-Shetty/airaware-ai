import { UserLocation, LifestyleType } from '@/types';

export const POPULAR_CITIES: UserLocation[] = [
  { city: 'New Delhi', country: 'India', latitude: 28.6139, longitude: 77.2090, source: 'preset' },
  { city: 'Lahore', country: 'Pakistan', latitude: 31.5204, longitude: 74.3587, source: 'preset' },
  { city: 'Beijing', country: 'China', latitude: 39.9042, longitude: 116.4074, source: 'preset' },
  { city: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278, source: 'preset' },
  { city: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060, source: 'preset' },
  { city: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522, source: 'preset' },
  { city: 'Bangkok', country: 'Thailand', latitude: 13.7563, longitude: 100.5018, source: 'preset' },
  { city: 'Mumbai', country: 'India', latitude: 19.0760, longitude: 72.8777, source: 'preset' },
  { city: 'Seoul', country: 'South Korea', latitude: 37.5665, longitude: 126.9780, source: 'preset' },
  { city: 'Los Angeles', country: 'United States', latitude: 34.0522, longitude: -118.2437, source: 'preset' },
];

export const LIFESTYLE_OPTIONS: { id: LifestyleType; label: string; icon: string; description: string }[] = [
  {
    id: 'working_professional',
    label: 'Working Professional',
    icon: 'Briefcase',
    description: 'Daily peak-hour commute, mixed indoor office and transit exposure.'
  },
  {
    id: 'family_with_children',
    label: 'Family with Children',
    icon: 'Users',
    description: 'School runs, playground activities, high sensitivity for developing lungs.'
  },
  {
    id: 'senior_citizen',
    label: 'Senior Citizen',
    icon: 'HeartPulse',
    description: 'Higher respiratory and cardiovascular sensitivity; prioritize indoor air safety.'
  },
  {
    id: 'student',
    label: 'Student',
    icon: 'GraduationCap',
    description: 'Campus commute, outdoor sports, shared housing or hostel environments.'
  },
  {
    id: 'fitness_enthusiast',
    label: 'Fitness Enthusiast',
    icon: 'Activity',
    description: 'High respiratory minute volume during outdoor runs, cycling or workouts.'
  },
  {
    id: 'outdoor_worker',
    label: 'Outdoor Worker',
    icon: 'HardHat',
    description: 'Prolonged 6-10 hour ambient exposure along road corridors or construction sites.'
  }
];

export const DEFAULT_USER_PROFILE = {
  id: 'demo-user-1',
  name: 'Community Member',
  location: POPULAR_CITIES[0], // New Delhi as standard winter smog hotspot
  lifestyle: 'family_with_children' as LifestyleType,
  routine: {
    wakeUpTime: '06:30',
    workSchoolStart: '08:30',
    workSchoolEnd: '17:00',
    outdoorActivity: 'walking' as const,
    transportMode: 'car_solo' as const,
    commuteDurationMinutes: 45,
    hoursOutdoors: 2.5,
    cookingHabit: 'gas_stove' as const,
    indoorEnvironment: 'natural_ventilation' as const,
  },
  vulnerabilities: {
    hasAsthmaOrRespiratory: false,
    hasElderlyOrInfants: true,
  },
  createdAt: new Date().toISOString(),
};

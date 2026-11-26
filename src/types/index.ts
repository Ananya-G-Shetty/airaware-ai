export type LifestyleType = 
  | 'student'
  | 'working_professional'
  | 'family_with_children'
  | 'senior_citizen'
  | 'outdoor_worker'
  | 'fitness_enthusiast';

export type AQICategory = 
  | 'Good'
  | 'Moderate'
  | 'Unhealthy for Sensitive Groups'
  | 'Unhealthy'
  | 'Very Unhealthy'
  | 'Hazardous';

export interface UserLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  isApproximate?: boolean;
  source: 'browser' | 'preset' | 'manual';
}

export interface DailyRoutine {
  wakeUpTime: string; // e.g. "07:00"
  workSchoolStart: string; // e.g. "09:00"
  workSchoolEnd: string; // e.g. "17:00"
  outdoorActivity: 'running_cycling' | 'walking' | 'sports' | 'commute_only' | 'none';
  transportMode: 'car_solo' | 'carpool' | 'metro_bus' | 'two_wheeler' | 'bicycle' | 'walking';
  commuteDurationMinutes: number;
  hoursOutdoors: number;
  cookingHabit: 'gas_stove' | 'induction' | 'traditional_fuel' | 'minimal';
  indoorEnvironment: 'purifier_present' | 'natural_ventilation' | 'closed_ac' | 'no_purifier';
}

export interface UserProfile {
  id: string;
  name?: string;
  location: UserLocation;
  lifestyle: LifestyleType;
  routine: DailyRoutine;
  vulnerabilities: {
    hasAsthmaOrRespiratory: boolean;
    hasElderlyOrInfants: boolean;
  };
  createdAt: string;
}

export interface PollutantDetail {
  code: 'pm25' | 'pm10' | 'no2' | 'o3' | 'so2' | 'co';
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'moderate' | 'unhealthy' | 'hazardous';
}

export interface AirQualityData {
  aqi: number;
  category: AQICategory;
  primaryPollutant: string;
  pm25: number;
  pm10: number;
  no2?: number;
  headlineSummary: string;
  outdoorRecommendation: string;
  bestOutdoorWindow: string;
  worstOutdoorWindow: string;
  mainPrecautions: string[];
  isDemo: boolean;
  dataSourceNotice: string;
  updatedAt: string;
}

export interface TimelineActionItem {
  period: 'Morning' | 'Afternoon' | 'Evening';
  timeRange: string;
  action: string;
  whyItMatters: string;
  sustainableAlternative: string;
  impactExplanation: {
    choice: string;
    immediateEffect: string;
    environmentalOrHealthBenefit: string;
  };
  urgency: 'high' | 'medium' | 'low';
}

export interface DailyAirActionPlan {
  headline: string;
  summary: string;
  items: TimelineActionItem[];
  generatedAt: string;
  tailoredFor: {
    lifestyle: LifestyleType;
    city: string;
    aqiCategory: AQICategory;
  };
}

export interface IndoorHack {
  id: string;
  category: 'ventilation' | 'cooking' | 'dust_control' | 'air_purification' | 'lifestyle';
  title: string;
  doThis: string;
  avoidThis: string;
  whyItMatters: string;
  scientificGrounding: string;
  priority: 'critical' | 'recommended' | 'optional';
}

export interface SustainableSwap {
  id: string;
  title: string;
  currentChoice: string;
  betterAlternative: string;
  reason: string;
  environmentalBenefit: string;
  exposureReduction: string;
  applicableLifestyles?: LifestyleType[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedFollowUps?: string[];
  isGrounded?: boolean;
}

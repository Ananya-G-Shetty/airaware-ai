import { UserProfile, AirQualityData, DailyAirActionPlan, TimelineActionItem } from '@/types';

export function generateDailyActionPlan(
  profile: UserProfile,
  airQuality: AirQualityData
): DailyAirActionPlan {
  const { lifestyle, routine, vulnerabilities } = profile;
  const isSevere = airQuality.aqi > 150;
  const isModerate = airQuality.aqi > 50 && airQuality.aqi <= 150;

  const items: TimelineActionItem[] = [];

  // 1. MORNING ACTION
  let morningAction = '';
  let morningWhy = '';
  let morningAlternative = '';
  let morningChoice = '';
  let morningEffect = '';
  let morningBenefit = '';

  if (routine.outdoorActivity === 'running_cycling' || routine.outdoorActivity === 'sports') {
    if (isSevere) {
      morningAction = 'Shift cardiovascular exercise to an indoor space or delay until midday sunlight.';
      morningWhy = 'Early morning cold traps fine particulates (PM2.5) near ground level under thermal inversion, dramatically increasing inhaled pollutant doses during heavy breathing.';
      morningAlternative = 'Indoor bodyweight circuit, yoga, or treadmill with indoor HEPA air filtration.';
      morningChoice = 'Moving vigorous morning outdoor training inside';
      morningEffect = 'Bypasses the day’s peak ambient particulate concentration curve';
      morningBenefit = 'Cuts deep-lung alveolar particulate deposition by up to 75% during high-ventilation workouts.';
    } else if (isModerate) {
      morningAction = 'Take your workout along tree-lined neighborhood paths away from congested arterials.';
      morningWhy = 'Vehicle exhausts release fresh nitrogen dioxide and ultrafine carbon right at street level during the 7:30–9:00 AM rush.';
      morningAlternative = 'Select low-traffic green belts or residential perimeter roads.';
      morningChoice = 'Re-routing morning exercise 100 meters away from major roadways';
      morningEffect = 'Lowers direct proximity to fresh tailpipe exhaust plumes';
      morningBenefit = 'Reduces black carbon and ultrafine particle exposure by 30-50% compared to road shoulders.';
    } else {
      morningAction = 'Enjoy your morning outdoor routine and ventilate your residence with fresh air.';
      morningWhy = 'Current atmospheric dispersion is strong, keeping ambient particulate levels low.';
      morningAlternative = 'Walk or cycle for short neighborhood errands instead of motor transit.';
      morningChoice = 'Outdoor commute and morning window cross-ventilation';
      morningEffect = 'Flushes indoor volatile organic compounds naturally without pollutant ingress';
      morningBenefit = 'Improves indoor oxygen saturation while sustaining zero tailpipe emissions.';
    }
  } else {
    // Non-sports morning routine (commute / family prep)
    if (isSevere) {
      morningAction = 'Keep household windows sealed shut during the morning inversion; wear a sealed N95/FFP2 mask for commute departures.';
      morningWhy = 'Heavy morning rush-hour traffic coincides with low ambient mixing height, creating highest daily concentration of toxic soot.';
      morningAlternative = 'Opt for shared bus/metro transit with closed air filtration or carpooling over open two-wheelers.';
      morningChoice = 'Sealing early morning windows and choosing enclosed transit';
      morningEffect = 'Prevents ambient toxic smog from migrating into living areas and respiratory tract';
      morningBenefit = 'Prevents acute airway inflammation and cuts commute-induced PM2.5 inhalation by over 80%.';
    } else {
      morningAction = 'Ventilate rooms briefly between 10:00 AM and 11:30 AM rather than at dawn.';
      morningWhy = 'Solar heating warms the ground by mid-morning, lifting the nocturnal boundary layer and improving dispersion.';
      morningAlternative = 'Walk or take public transport for morning commutes.';
      morningChoice = 'Timed mid-morning window airing';
      morningEffect = 'Replaces stale indoor CO₂ when outdoor air quality reaches its cleanest daylight interval';
      morningBenefit = 'Balances indoor carbon dioxide control with minimal outdoor particulate infiltration.';
    }
  }

  items.push({
    period: 'Morning',
    timeRange: `${routine.wakeUpTime || '07:00'} - 11:30 AM`,
    action: morningAction,
    whyItMatters: morningWhy,
    sustainableAlternative: morningAlternative,
    impactExplanation: {
      choice: morningChoice,
      immediateEffect: morningEffect,
      environmentalOrHealthBenefit: morningBenefit,
    },
    urgency: isSevere ? 'high' : 'medium',
  });

  // 2. AFTERNOON ACTION
  let afternoonAction = '';
  let afternoonWhy = '';
  let afternoonAlternative = '';
  let afternoonChoice = '';
  let afternoonEffect = '';
  let afternoonBenefit = '';

  if (isSevere) {
    if (lifestyle === 'family_with_children') {
      afternoonAction = 'Coordinate with school/caregiver to keep children in indoor recreation rooms during lunch breaks.';
      afternoonWhy = 'Developing lungs breath 50% more air per pound of body weight than adults; particulate exposure during playtime damages pulmonary alveoli.';
      afternoonAlternative = 'Indoor interactive board games, reading, or library group sessions.';
      afternoonChoice = 'Keeping children’s midday recess indoors in filtered rooms';
      afternoonEffect = 'Shields hyper-ventilating young airways from midday particulate exposure';
      afternoonBenefit = 'Significantly lowers incidences of pediatric wheezing, asthma flare-ups, and missed school days.';
    } else if (lifestyle === 'outdoor_worker') {
      afternoonAction = 'Take mandatory hydration and rest intervals in shaded, enclosed indoor spaces; inspect and replace mask seal.';
      afternoonWhy = 'Prolonged physical shifts compound occupational particulate inhalation and oxidative cardiovascular stress.';
      afternoonAlternative = 'Rotate heavy outdoor physical tasks to low-exposure zones where possible.';
      afternoonChoice = 'Taking indoor filtered rest intervals and wearing sealed particulate protection';
      afternoonEffect = 'Interrupts continuous 8-hour toxic particulate exposure cycle';
      afternoonBenefit = 'Mitigates cumulative cardiovascular strain and chronic bronchitis risks.';
    } else {
      afternoonAction = 'Consolidate necessary outdoor errands into a single mid-afternoon trip (1:00 PM – 3:30 PM).';
      afternoonWhy = 'Solar radiation reaches peak thermal buoyancy in the early afternoon, dispersing heavy smog better than morning or evening.';
      afternoonAlternative = 'Combine multiple single errands into one transit run or utilize local neighborhood delivery.';
      afternoonChoice = 'Consolidating trips into the afternoon atmospheric clearance window';
      afternoonEffect = 'Minimizes total exposure duration and eliminates unnecessary engine cold-starts';
      afternoonBenefit = 'Avoids peak nocturnal smog while cutting individual automotive trip emissions.';
    }
  } else {
    afternoonAction = 'Open windows for 20-30 minutes for natural cross-ventilation during peak daylight warmth.';
    afternoonWhy = 'Mid-afternoon ambient air typically contains lowest daily PM concentrations as solar convection mixes the boundary layer.';
    afternoonAlternative = 'Take a brisk lunchtime walk through urban parks or tree-shaded pedestrian streets.';
    afternoonChoice = 'Midday cross-ventilation and pedestrian errand run';
    afternoonEffect = 'Clears stale indoor air and avoids vehicle use for short mid-day trips';
    afternoonBenefit = 'Reduces indoor VOCs and moisture build-up while supporting active carbon-free mobility.';
  }

  items.push({
    period: 'Afternoon',
    timeRange: '12:00 PM - 04:30 PM',
    action: afternoonAction,
    whyItMatters: afternoonWhy,
    sustainableAlternative: afternoonAlternative,
    impactExplanation: {
      choice: afternoonChoice,
      immediateEffect: afternoonEffect,
      environmentalOrHealthBenefit: afternoonBenefit,
    },
    urgency: isSevere ? 'high' : 'low',
  });

  // 3. EVENING ACTION
  let eveningAction = '';
  let eveningWhy = '';
  let eveningAlternative = '';
  let eveningChoice = '';
  let eveningEffect = '';
  let eveningBenefit = '';

  if (routine.cookingHabit === 'gas_stove' || routine.cookingHabit === 'traditional_fuel') {
    eveningAction = 'Run kitchen range-hood exhaust or crack a kitchen window while keeping living/sleeping quarters closed during cooking.';
    eveningWhy = 'Unvented gas combustion and high-heat frying emit nitrogen dioxide (NO2), carbon monoxide, and ultrafine cooking aerosols that exceed safe limits inside closed winter rooms.';
    eveningAlternative = 'Use an electric induction plate, microwave, or electric pressure cooker for simmer meals.';
    eveningChoice = 'Switching to electric induction or exhausting gas cooking fumes';
    eveningEffect = 'Stops indoor accumulation of combustion gases in family living spaces';
    eveningBenefit = 'Prevents indoor NO2 peaks from exceeding WHO safe 1-hour guidelines by up to 80%.';
  } else if (isSevere) {
    eveningAction = 'Close all exterior doors and windows before sunset (around 5:30 PM) and activate indoor air purifiers in sleeping areas.';
    eveningWhy = 'As evening temperatures drop rapidly, a winter thermal inversion lid descends, trapping evening traffic soot and biomass smoke near house level.';
    eveningAlternative = 'Avoid lighting incense, aromatic candles, or mosquito coils; use electric alternatives.';
    eveningChoice = 'Evening window lockdown and zero indoor combustion practices';
    eveningEffect = 'Blocks nocturnal smog infiltration while preventing internal particulate generation';
    eveningBenefit = 'Ensures clean baseline air during 7-8 hours of sleep when respiratory recovery occurs.';
  } else {
    eveningAction = 'Keep home sealed during peak evening commuter rush (6:00 PM – 8:30 PM), then enjoy relaxed indoor air.';
    eveningWhy = 'Evening traffic congestion creates sharp secondary spikes in nitrogen oxides and diesel exhaust particulate.';
    eveningAlternative = 'Carpool or take public transit for evening social or commute trips.';
    eveningChoice = 'Timing home seal with evening traffic and carpooling';
    eveningEffect = 'Isolates residential spaces from peak commuter emissions spikes';
    eveningBenefit = 'Lowers collective neighborhood trip volume and shields night-time indoor air.';
  }

  items.push({
    period: 'Evening',
    timeRange: '05:30 PM - 10:30 PM',
    action: eveningAction,
    whyItMatters: eveningWhy,
    sustainableAlternative: eveningAlternative,
    impactExplanation: {
      choice: eveningChoice,
      immediateEffect: eveningEffect,
      environmentalOrHealthBenefit: eveningBenefit,
    },
    urgency: isSevere ? 'high' : 'medium',
  });

  let headline = `Personalized Plan for ${profile.location.city}`;
  if (isSevere) {
    headline += ' • High-Pollution Defense & Low-Emission Routine';
  } else if (isModerate) {
    headline += ' • Moderate Air Advisory & Smart Exposure Scheduling';
  } else {
    headline += ' • Clean Air Day & Sustainable Community Routine';
  }

  const summary = `Tailored for a ${profile.lifestyle.replace(/_/g, ' ')} with daily commute and outdoor activities. This action plan balances essential daily commitments with scientifically validated exposure mitigation and low-emission choices.`;

  return {
    headline,
    summary,
    items,
    generatedAt: new Date().toISOString(),
    tailoredFor: {
      lifestyle,
      city: profile.location.city,
      aqiCategory: airQuality.category,
    },
  };
}

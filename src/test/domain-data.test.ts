import { describe, it, expect } from 'vitest';
import { INDOOR_AIR_HACKS } from '@/lib/indoor-hacks';
import { SUSTAINABLE_SWAPS } from '@/lib/sustainable-swaps';

describe('Domain Data Integrity: Indoor Hacks & Sustainable Swaps', () => {
  it('ensures all indoor hacks separate Do This, Avoid This, and Why It Matters', () => {
    expect(INDOOR_AIR_HACKS.length).toBeGreaterThanOrEqual(5);

    INDOOR_AIR_HACKS.forEach(hack => {
      expect(hack.title).toBeTruthy();
      expect(hack.doThis).toBeTruthy();
      expect(hack.avoidThis).toBeTruthy();
      expect(hack.whyItMatters).toBeTruthy();
      expect(hack.scientificGrounding).toBeTruthy();
      expect(['critical', 'recommended', 'optional']).toContain(hack.priority);
      // Ensure no unsupported claims
      expect(hack.doThis.toLowerCase()).not.toContain('cure asthma');
    });
  });

  it('ensures all sustainable swaps have Choice, Alternative, Reason, and Impact', () => {
    expect(SUSTAINABLE_SWAPS.length).toBeGreaterThanOrEqual(4);

    SUSTAINABLE_SWAPS.forEach(swap => {
      expect(swap.currentChoice).toBeTruthy();
      expect(swap.betterAlternative).toBeTruthy();
      expect(swap.reason).toBeTruthy();
      expect(swap.environmentalBenefit).toBeTruthy();
      expect(swap.exposureReduction).toBeTruthy();
    });
  });
});

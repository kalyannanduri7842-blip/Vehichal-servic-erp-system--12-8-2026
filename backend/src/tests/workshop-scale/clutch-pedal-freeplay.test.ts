import { evaluateClutchPedalFreeplay } from '../../modules/workshop-scale/clutch-pedal-freeplay';

describe('evaluateClutchPedalFreeplay', () => {
  it('classifies NORMAL, WARNING (>= 28), and CRITICAL (>= 40) mm', () => {
    expect(evaluateClutchPedalFreeplay(16.8).severity).toBe('NORMAL');
    expect(evaluateClutchPedalFreeplay(34.0).severity).toBe('WARNING');
    const crit = evaluateClutchPedalFreeplay(48.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateClutchPedalFreeplay(-1)).toThrow('pedalPlayMm');
  });
});

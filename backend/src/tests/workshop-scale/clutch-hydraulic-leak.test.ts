import { evaluateClutchHydraulicLeak } from '../../modules/workshop-scale/clutch-hydraulic-leak';

describe('evaluateClutchHydraulicLeak', () => {
  it('classifies NORMAL, WARNING (>= 8), and CRITICAL (>= 18) %', () => {
    expect(evaluateClutchHydraulicLeak(4.8).severity).toBe('NORMAL');
    expect(evaluateClutchHydraulicLeak(13.0).severity).toBe('WARNING');
    const crit = evaluateClutchHydraulicLeak(21.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateClutchHydraulicLeak(-1)).toThrow('pressureDropPct');
  });
});

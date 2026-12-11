import { computeFirstTimeFixRate } from '../../modules/workshop-scale/first-time-fix-rate';

describe('computeFirstTimeFixRate', () => {
  it('computes ratio KPI against 94% SLA benchmark', () => {
    expect(computeFirstTimeFixRate(98, 100).meetsTarget).toBe(true);
    expect(computeFirstTimeFixRate(86, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeFirstTimeFixRate(10, 0)).toThrow('closedJobCards');
  });
});

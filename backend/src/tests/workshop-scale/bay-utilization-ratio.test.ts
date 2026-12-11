import { computeBayUtilizationRatio } from '../../modules/workshop-scale/bay-utilization-ratio';

describe('computeBayUtilizationRatio', () => {
  it('computes ratio KPI against 82% SLA benchmark', () => {
    expect(computeBayUtilizationRatio(86, 100).meetsTarget).toBe(true);
    expect(computeBayUtilizationRatio(74, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeBayUtilizationRatio(10, 0)).toThrow('availableBayHours');
  });
});

import { computeComebackReworkRate } from '../../modules/workshop-scale/comeback-rework-rate';

describe('computeComebackReworkRate', () => {
  it('computes ratio KPI against 2.5% SLA benchmark', () => {
    expect(computeComebackReworkRate(1.25, 100).meetsTarget).toBe(true);
    expect(computeComebackReworkRate(8.5, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeComebackReworkRate(10, 0)).toThrow('totalDelivered');
  });
});

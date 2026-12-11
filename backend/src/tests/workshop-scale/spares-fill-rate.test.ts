import { computeSparesFillRate } from '../../modules/workshop-scale/spares-fill-rate';

describe('computeSparesFillRate', () => {
  it('computes ratio KPI against 91% SLA benchmark', () => {
    expect(computeSparesFillRate(95, 100).meetsTarget).toBe(true);
    expect(computeSparesFillRate(83, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeSparesFillRate(10, 0)).toThrow('totalRequisitions');
  });
});

import { computeValetSlaPunctuality } from '../../modules/workshop-scale/valet-sla-punctuality';

describe('computeValetSlaPunctuality', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeValetSlaPunctuality(94, 100).meetsTarget).toBe(true);
    expect(computeValetSlaPunctuality(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeValetSlaPunctuality(10, 0)).toThrow('totalValetTrips');
  });
});

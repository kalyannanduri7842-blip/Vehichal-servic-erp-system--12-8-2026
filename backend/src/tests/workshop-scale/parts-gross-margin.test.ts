import { computePartsGrossMargin } from '../../modules/workshop-scale/parts-gross-margin';

describe('computePartsGrossMargin', () => {
  it('computes ratio KPI against 26% SLA benchmark', () => {
    expect(computePartsGrossMargin(30, 100).meetsTarget).toBe(true);
    expect(computePartsGrossMargin(18, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computePartsGrossMargin(10, 0)).toThrow('partsRevenue');
  });
});

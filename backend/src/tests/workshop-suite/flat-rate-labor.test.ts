import { computeFlatRateEfficiency } from '../../modules/workshop-suite/flat-rate-labor';

describe('computeFlatRateEfficiency', () => {
  it('computes FRM shop billing and >100% technician efficiency', () => {
    expect(computeFlatRateEfficiency(3, 2.5, 900)).toEqual({ billedLaborInr: 2700, efficiencyPct: 120 });
  });
});

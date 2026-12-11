import { computeCashlessClaimTat } from '../../modules/workshop-scale/cashless-claim-tat';

describe('computeCashlessClaimTat', () => {
  it('computes ratio KPI against 80% SLA benchmark', () => {
    expect(computeCashlessClaimTat(84, 100).meetsTarget).toBe(true);
    expect(computeCashlessClaimTat(72, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeCashlessClaimTat(10, 0)).toThrow('totalClaims');
  });
});

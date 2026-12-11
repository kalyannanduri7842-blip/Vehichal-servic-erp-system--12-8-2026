import { computeAmcRenewalCapture } from '../../modules/workshop-scale/amc-renewal-capture';

describe('computeAmcRenewalCapture', () => {
  it('computes ratio KPI against 65% SLA benchmark', () => {
    expect(computeAmcRenewalCapture(69, 100).meetsTarget).toBe(true);
    expect(computeAmcRenewalCapture(57, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeAmcRenewalCapture(10, 0)).toThrow('expiringAmcs');
  });
});

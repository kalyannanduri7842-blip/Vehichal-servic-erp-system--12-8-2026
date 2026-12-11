import { computeOemWarrantyRecovery } from '../../modules/workshop-scale/oem-warranty-recovery';

describe('computeOemWarrantyRecovery', () => {
  it('computes ratio KPI against 95% SLA benchmark', () => {
    expect(computeOemWarrantyRecovery(99, 100).meetsTarget).toBe(true);
    expect(computeOemWarrantyRecovery(87, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeOemWarrantyRecovery(10, 0)).toThrow('submittedClaims');
  });
});

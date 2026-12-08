import { auditWasteOilManifest } from '../../modules/workshop-ops/hazmat-disposal-check';

describe('auditWasteOilManifest', () => {
  it('passes manifest compliance at >= 75% waste recovery', () => {
    expect(auditWasteOilManifest(100, 82)).toEqual({ compliant: true, recoveryRatioPct: 82 });
    expect(auditWasteOilManifest(100, 60).compliant).toBe(false);
  });
});

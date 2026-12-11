import { verifyHydraulicLiftLocks } from '../../modules/workshop-scale/hydraulic-lift-locks';

describe('verifyHydraulicLiftLocks', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyHydraulicLiftLocks({ safetyPawlsEngaged: false, liftArmsPinned: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['PAWLS_NOT_ENGAGED']);

    expect(verifyHydraulicLiftLocks({ safetyPawlsEngaged: true, liftArmsPinned: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyHydraulicLiftLocks({ safetyPawlsEngaged: false, liftArmsPinned: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

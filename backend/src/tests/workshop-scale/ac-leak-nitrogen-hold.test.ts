import { verifyAcLeakNitrogenHold } from '../../modules/workshop-scale/ac-leak-nitrogen-hold';

describe('verifyAcLeakNitrogenHold', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyAcLeakNitrogenHold({ vacuumHoldPassed: false, uvDyeInspected: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['VACUUM_DECAY_FAIL']);

    expect(verifyAcLeakNitrogenHold({ vacuumHoldPassed: true, uvDyeInspected: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyAcLeakNitrogenHold({ vacuumHoldPassed: false, uvDyeInspected: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

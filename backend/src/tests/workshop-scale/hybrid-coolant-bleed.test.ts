import { verifyHybridCoolantBleed } from '../../modules/workshop-scale/hybrid-coolant-bleed';

describe('verifyHybridCoolantBleed', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyHybridCoolantBleed({ inverterLoopBled: false, pumpFlowVerified: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['AIR_LOCK_IN_LOOP']);

    expect(verifyHybridCoolantBleed({ inverterLoopBled: true, pumpFlowVerified: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyHybridCoolantBleed({ inverterLoopBled: false, pumpFlowVerified: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

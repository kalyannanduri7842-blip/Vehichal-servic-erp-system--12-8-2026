import { verifyDrainPlugDoublecheck } from '../../modules/workshop-scale/drain-plug-doublecheck';

describe('verifyDrainPlugDoublecheck', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyDrainPlugDoublecheck({ drainPlugTorqued: false, oilDipstickVerified: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['DRAIN_PLUG_UNMARKED']);

    expect(verifyDrainPlugDoublecheck({ drainPlugTorqued: true, oilDipstickVerified: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyDrainPlugDoublecheck({ drainPlugTorqued: false, oilDipstickVerified: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

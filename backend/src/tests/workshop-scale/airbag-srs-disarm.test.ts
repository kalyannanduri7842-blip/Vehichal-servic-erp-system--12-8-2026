import { verifyAirbagSrsDisarm } from '../../modules/workshop-scale/airbag-srs-disarm';

describe('verifyAirbagSrsDisarm', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyAirbagSrsDisarm({ batteryNegDisconnected: false, srsDisarmWaitDone: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['BATTERY_CONNECTED']);

    expect(verifyAirbagSrsDisarm({ batteryNegDisconnected: true, srsDisarmWaitDone: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyAirbagSrsDisarm({ batteryNegDisconnected: false, srsDisarmWaitDone: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

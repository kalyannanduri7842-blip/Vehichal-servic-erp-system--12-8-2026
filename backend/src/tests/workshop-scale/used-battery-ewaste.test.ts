import { verifyUsedBatteryEwaste } from '../../modules/workshop-scale/used-battery-ewaste';

describe('verifyUsedBatteryEwaste', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyUsedBatteryEwaste({ oldBatteryLogged: false, exchangeFormSigned: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['OLD_CORE_MISSING']);

    expect(verifyUsedBatteryEwaste({ oldBatteryLogged: true, exchangeFormSigned: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyUsedBatteryEwaste({ oldBatteryLogged: false, exchangeFormSigned: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

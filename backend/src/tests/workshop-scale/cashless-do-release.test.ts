import { verifyCashlessDoRelease } from '../../modules/workshop-scale/cashless-do-release';

describe('verifyCashlessDoRelease', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyCashlessDoRelease({ insurerDoReceived: false, copaySettled: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['INSURER_DO_PENDING']);

    expect(verifyCashlessDoRelease({ insurerDoReceived: true, copaySettled: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyCashlessDoRelease({ insurerDoReceived: false, copaySettled: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

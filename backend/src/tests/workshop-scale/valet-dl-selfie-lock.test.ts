import { verifyValetDlSelfieLock } from '../../modules/workshop-scale/valet-dl-selfie-lock';

describe('verifyValetDlSelfieLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyValetDlSelfieLock({ valetDlActive: false, customerHandoverOtp: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['VALET_DL_INVALID']);

    expect(verifyValetDlSelfieLock({ valetDlActive: true, customerHandoverOtp: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyValetDlSelfieLock({ valetDlActive: false, customerHandoverOtp: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

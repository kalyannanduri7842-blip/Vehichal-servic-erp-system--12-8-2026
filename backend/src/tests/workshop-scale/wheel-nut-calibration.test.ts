import { verifyWheelNutCalibration } from '../../modules/workshop-scale/wheel-nut-calibration';

describe('verifyWheelNutCalibration', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyWheelNutCalibration({ torqueWrenchSigned: false, hubCapsSecured: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['LUG_TORQUE_PENDING']);

    expect(verifyWheelNutCalibration({ torqueWrenchSigned: true, hubCapsSecured: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyWheelNutCalibration({ torqueWrenchSigned: false, hubCapsSecured: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

import { verifyAdasRadarRecal } from '../../modules/workshop-scale/adas-radar-recal';

describe('verifyAdasRadarRecal', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyAdasRadarRecal({ cameraAligned: false, radarAngleZeroed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['ADAS_CAMERA_UNCALIBRATED']);

    expect(verifyAdasRadarRecal({ cameraAligned: true, radarAngleZeroed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyAdasRadarRecal({ cameraAligned: false, radarAngleZeroed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

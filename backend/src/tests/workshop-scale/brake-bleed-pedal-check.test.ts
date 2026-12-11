import { verifyBrakeBleedPedalCheck } from '../../modules/workshop-scale/brake-bleed-pedal-check';

describe('verifyBrakeBleedPedalCheck', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyBrakeBleedPedalCheck({ pedalFirmnessChecked: false, absLampCleared: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SOFT_BRAKE_PEDAL']);

    expect(verifyBrakeBleedPedalCheck({ pedalFirmnessChecked: true, absLampCleared: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyBrakeBleedPedalCheck({ pedalFirmnessChecked: false, absLampCleared: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

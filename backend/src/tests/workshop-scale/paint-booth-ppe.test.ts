import { verifyPaintBoothPpe } from '../../modules/workshop-scale/paint-booth-ppe';

describe('verifyPaintBoothPpe', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyPaintBoothPpe({ groundStrapAttached: false, respiratorChecked: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['STATIC_GROUND_MISSING']);

    expect(verifyPaintBoothPpe({ groundStrapAttached: true, respiratorChecked: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyPaintBoothPpe({ groundStrapAttached: false, respiratorChecked: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

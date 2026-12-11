import { verifyFuelRailDepressurize } from '../../modules/workshop-scale/fuel-rail-depressurize';

describe('verifyFuelRailDepressurize', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyFuelRailDepressurize({ railPressureZero: false, extinguisherStaged: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['HIGH_FUEL_PRESSURE']);

    expect(verifyFuelRailDepressurize({ railPressureZero: true, extinguisherStaged: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyFuelRailDepressurize({ railPressureZero: false, extinguisherStaged: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

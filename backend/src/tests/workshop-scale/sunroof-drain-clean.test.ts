import { calculateSunroofDrainClean } from '../../modules/workshop-scale/sunroof-drain-clean';

describe('calculateSunroofDrainClean', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateSunroofDrainClean(0).netPayable).toBe(0);
    const billed = calculateSunroofDrainClean(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1200);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateSunroofDrainClean(-5)).toThrow('tracks');
  });
});

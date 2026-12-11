import { calculateWindshieldCrackResin } from '../../modules/workshop-scale/windshield-crack-resin';

describe('calculateWindshieldCrackResin', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateWindshieldCrackResin(0).netPayable).toBe(0);
    const billed = calculateWindshieldCrackResin(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(3500);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateWindshieldCrackResin(-5)).toThrow('chips');
  });
});

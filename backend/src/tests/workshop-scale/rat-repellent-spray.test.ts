import { calculateRatRepellentSpray } from '../../modules/workshop-scale/rat-repellent-spray';

describe('calculateRatRepellentSpray', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateRatRepellentSpray(0).netPayable).toBe(0);
    const billed = calculateRatRepellentSpray(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(10030.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateRatRepellentSpray(-5)).toThrow('applications');
  });
});

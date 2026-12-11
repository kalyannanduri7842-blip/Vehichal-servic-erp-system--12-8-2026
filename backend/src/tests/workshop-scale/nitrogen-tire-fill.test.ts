import { calculateNitrogenTireFill } from '../../modules/workshop-scale/nitrogen-tire-fill';

describe('calculateNitrogenTireFill', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateNitrogenTireFill(0).netPayable).toBe(0);
    const billed = calculateNitrogenTireFill(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(500);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateNitrogenTireFill(-5)).toThrow('tyres');
  });
});

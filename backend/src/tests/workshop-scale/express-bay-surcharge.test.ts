import { calculateExpressBaySurcharge } from '../../modules/workshop-scale/express-bay-surcharge';

describe('calculateExpressBaySurcharge', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateExpressBaySurcharge(0).netPayable).toBe(0);
    const billed = calculateExpressBaySurcharge(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(4130.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateExpressBaySurcharge(-5)).toThrow('bookings');
  });
});

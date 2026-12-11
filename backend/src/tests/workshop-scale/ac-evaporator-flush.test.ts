import { calculateAcEvaporatorFlush } from '../../modules/workshop-scale/ac-evaporator-flush';

describe('calculateAcEvaporatorFlush', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateAcEvaporatorFlush(0).netPayable).toBe(0);
    const billed = calculateAcEvaporatorFlush(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(12980.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateAcEvaporatorFlush(-5)).toThrow('services');
  });
});

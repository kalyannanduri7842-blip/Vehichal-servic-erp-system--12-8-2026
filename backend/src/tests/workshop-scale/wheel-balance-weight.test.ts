import { calculateWheelBalanceWeight } from '../../modules/workshop-scale/wheel-balance-weight';

describe('calculateWheelBalanceWeight', () => {
  it('waives allowance up to 20 and calculates billable overage', () => {
    expect(calculateWheelBalanceWeight(20).netPayable).toBe(0);
    const billed = calculateWheelBalanceWeight(30);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(141.6);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateWheelBalanceWeight(-5)).toThrow('gramsUsed');
  });
});

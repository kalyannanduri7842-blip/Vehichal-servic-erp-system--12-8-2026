import { calculateUnderbodyAntiRust } from '../../modules/workshop-scale/underbody-anti-rust';

describe('calculateUnderbodyAntiRust', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateUnderbodyAntiRust(1).netPayable).toBe(0);
    const billed = calculateUnderbodyAntiRust(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(6500);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateUnderbodyAntiRust(-5)).toThrow('litersApplied');
  });
});

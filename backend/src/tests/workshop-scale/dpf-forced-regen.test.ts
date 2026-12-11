import { calculateDpfForcedRegen } from '../../modules/workshop-scale/dpf-forced-regen';

describe('calculateDpfForcedRegen', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateDpfForcedRegen(0).netPayable).toBe(0);
    const billed = calculateDpfForcedRegen(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(18880.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateDpfForcedRegen(-5)).toThrow('cycles');
  });
});

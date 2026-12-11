import { calculateCeramicPaintSeal } from '../../modules/workshop-scale/ceramic-paint-seal';

describe('calculateCeramicPaintSeal', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateCeramicPaintSeal(0).netPayable).toBe(0);
    const billed = calculateCeramicPaintSeal(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(9440.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateCeramicPaintSeal(-5)).toThrow('panels');
  });
});

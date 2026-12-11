import { calculateHeadlightRestoration } from '../../modules/workshop-scale/headlight-restoration';

describe('calculateHeadlightRestoration', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateHeadlightRestoration(0).netPayable).toBe(0);
    const billed = calculateHeadlightRestoration(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1600);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateHeadlightRestoration(-5)).toThrow('lamps');
  });
});

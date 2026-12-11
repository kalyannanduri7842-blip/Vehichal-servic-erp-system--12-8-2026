import { calculateHazmatCoolantDisposal } from '../../modules/workshop-scale/hazmat-coolant-disposal';

describe('calculateHazmatCoolantDisposal', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateHazmatCoolantDisposal(2).netPayable).toBe(0);
    const billed = calculateHazmatCoolantDisposal(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(531.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateHazmatCoolantDisposal(-5)).toThrow('litersDisposed');
  });
});

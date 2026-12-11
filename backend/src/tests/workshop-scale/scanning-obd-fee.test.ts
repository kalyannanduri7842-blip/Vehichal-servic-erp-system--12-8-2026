import { calculateScanningObdFee } from '../../modules/workshop-scale/scanning-obd-fee';

describe('calculateScanningObdFee', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateScanningObdFee(0).netPayable).toBe(0);
    const billed = calculateScanningObdFee(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(8850.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateScanningObdFee(-5)).toThrow('sessions');
  });
});

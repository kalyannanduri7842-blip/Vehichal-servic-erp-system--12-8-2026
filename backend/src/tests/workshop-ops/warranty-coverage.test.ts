import { checkWarrantyEligibility } from '../../modules/workshop-ops/warranty-coverage';

describe('checkWarrantyEligibility', () => {
  it('honors warranty within both bounds and flags whichever limit trips first', () => {
    expect(checkWarrantyEligibility({ daysSinceRepair: 90, kmSinceRepair: 4500, maxWarrantyDays: 180, maxWarrantyKm: 10000 }).coveredUnderWarranty).toBe(true);
    expect(checkWarrantyEligibility({ daysSinceRepair: 60, kmSinceRepair: 11200, maxWarrantyDays: 180, maxWarrantyKm: 10000 }).expiryTrigger).toBe('MILEAGE_EXCEEDED');
  });
});

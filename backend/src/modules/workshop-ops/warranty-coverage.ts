export interface WarrantyCheckInput {
  daysSinceRepair: number;
  kmSinceRepair: number;
  maxWarrantyDays: number;
  maxWarrantyKm: number;
}

export interface WarrantyEligibility {
  coveredUnderWarranty: boolean;
  expiryTrigger?: 'DAYS_EXCEEDED' | 'MILEAGE_EXCEEDED';
}

/**
 * Evaluates whichever-occurs-first workshop warranty validity (days vs kilometers).
 */
export function checkWarrantyEligibility(input: WarrantyCheckInput): WarrantyEligibility {
  if (input.daysSinceRepair < 0 || input.kmSinceRepair < 0) {
    throw new Error('Elapsed days and km cannot be negative');
  }
  if (input.daysSinceRepair > input.maxWarrantyDays) {
    return { coveredUnderWarranty: false, expiryTrigger: 'DAYS_EXCEEDED' };
  }
  if (input.kmSinceRepair > input.maxWarrantyKm) {
    return { coveredUnderWarranty: false, expiryTrigger: 'MILEAGE_EXCEEDED' };
  }
  return { coveredUnderWarranty: true };
}

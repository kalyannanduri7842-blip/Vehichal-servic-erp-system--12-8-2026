export interface TechFlatrateBonusSplit {
  technicianPayInr: number;
  shopConsumablesInr: number;
  bayOverheadInr: number;
}

/**
 * Allocates billed labor hours across tech incentive, consumables, and overhead.
 */
export function allocateTechFlatrateBonus(grossAmount: number): TechFlatrateBonusSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const technicianPayInr = Number((grossAmount * (35 / 100)).toFixed(2));
  const shopConsumablesInr = Number((grossAmount * (10 / 100)).toFixed(2));
  const bayOverheadInr = Number(Math.max(0, grossAmount - technicianPayInr - shopConsumablesInr).toFixed(2));
  return { technicianPayInr, shopConsumablesInr, bayOverheadInr };
}

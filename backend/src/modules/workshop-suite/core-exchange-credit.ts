/**
 * Computes net part billing after deducting remanufactured old-core return credit if housing is intact.
 */
export function computeNetPartWithCoreCredit(newUnitPriceInr: number, coreCreditInr: number, oldHousingIntact: boolean): number {
  if (newUnitPriceInr < 0 || coreCreditInr < 0) throw new Error('Invalid core values');
  return oldHousingIntact ? Math.max(0, newUnitPriceInr - coreCreditInr) : newUnitPriceInr;
}

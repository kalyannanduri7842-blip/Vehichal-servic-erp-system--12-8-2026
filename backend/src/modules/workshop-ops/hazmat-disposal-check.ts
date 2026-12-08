export interface HazmatReconciliation {
  compliant: boolean;
  recoveryRatioPct: number;
}

/**
 * Reconciles recovered waste engine oil against fresh oil dispensed (minimum 75% recovery compliance).
 */
export function auditWasteOilManifest(freshOilDispensedLiters: number, wasteOilManifestLiters: number): HazmatReconciliation {
  if (freshOilDispensedLiters <= 0 || wasteOilManifestLiters < 0) {
    throw new Error('Invalid oil volume inputs');
  }
  const recoveryRatioPct = Number(((wasteOilManifestLiters / freshOilDispensedLiters) * 100).toFixed(1));
  return {
    compliant: recoveryRatioPct >= 75,
    recoveryRatioPct,
  };
}

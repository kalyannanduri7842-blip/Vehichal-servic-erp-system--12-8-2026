export interface BodyshopPaintSplitSplit {
  paintMaterialInr: number;
  boothEnergyInr: number;
  painterLaborInr: number;
}

/**
 * Splits bodyshop refinishing charges across paint material, booth gas, and labor.
 */
export function allocateBodyshopPaintSplit(grossAmount: number): BodyshopPaintSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const paintMaterialInr = Number((grossAmount * (38 / 100)).toFixed(2));
  const boothEnergyInr = Number((grossAmount * (17 / 100)).toFixed(2));
  const painterLaborInr = Number(Math.max(0, grossAmount - paintMaterialInr - boothEnergyInr).toFixed(2));
  return { paintMaterialInr, boothEnergyInr, painterLaborInr };
}

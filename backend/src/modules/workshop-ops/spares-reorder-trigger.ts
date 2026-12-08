export interface ReorderEvaluation {
  reorderPointUnits: number;
  needsProcurement: boolean;
  suggestedOrderQty: number;
}

/**
 * Evaluates spare-part SKU stock levels against vendor lead-time consumption and target par stock.
 */
export function evaluateSparesReorder(
  currentStockUnits: number,
  dailyAvgUsage: number,
  vendorLeadDays: number,
  safetyBufferUnits: number,
  targetParUnits: number
): ReorderEvaluation {
  if (currentStockUnits < 0 || dailyAvgUsage < 0 || vendorLeadDays < 0) {
    throw new Error('Stock, usage, and lead time must be non-negative');
  }
  const reorderPointUnits = Math.ceil(dailyAvgUsage * vendorLeadDays + safetyBufferUnits);
  const needsProcurement = currentStockUnits <= reorderPointUnits;
  const suggestedOrderQty = needsProcurement ? Math.max(0, targetParUnits - currentStockUnits) : 0;
  return { reorderPointUnits, needsProcurement, suggestedOrderQty };
}

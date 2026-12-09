/**
 * Computes customer sublet billing applying workshop handling markup capped cleanly at 20%.
 */
export function computeSubletCustomerCharge(vendorCostInr: number, requestedMarkupPct: number): number {
  if (vendorCostInr < 0 || requestedMarkupPct < 0) throw new Error('Invalid sublet figures');
  const effectivePct = Math.min(20, requestedMarkupPct);
  return Number((vendorCostInr * (1 + effectivePct / 100)).toFixed(2));
}

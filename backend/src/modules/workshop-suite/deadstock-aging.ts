/**
 * Classifies warehouse SKU turnover velocity into ACTIVE, SLOW_90D, or DEAD_STOCK_180D.
 */
export function classifySparesAging(daysSinceLastMovement: number): 'ACTIVE' | 'SLOW_90D' | 'DEAD_STOCK_180D' {
  if (daysSinceLastMovement < 0) throw new Error('Days since movement cannot be negative');
  if (daysSinceLastMovement >= 180) return 'DEAD_STOCK_180D';
  if (daysSinceLastMovement >= 90) return 'SLOW_90D';
  return 'ACTIVE';
}

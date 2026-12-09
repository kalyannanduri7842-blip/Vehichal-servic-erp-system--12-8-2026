/**
 * Computes OEM flat-rate labor charge and technician efficiency % relative to actual clock hours.
 */
export function computeFlatRateEfficiency(
  frmStandardHours: number,
  actualClockHours: number,
  hourlyShopRate: number
): { billedLaborInr: number; efficiencyPct: number } {
  if (frmStandardHours <= 0 || actualClockHours <= 0 || hourlyShopRate <= 0) throw new Error('Invalid labor parameters');
  return {
    billedLaborInr: Math.round(frmStandardHours * hourlyShopRate),
    efficiencyPct: Number(((frmStandardHours / actualClockHours) * 100).toFixed(1)),
  };
}

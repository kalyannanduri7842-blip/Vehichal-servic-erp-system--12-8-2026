export interface WindshieldCrackResinBill {
  chips: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills optical glass crack repair past 0 complimentary chips.
 */
export function calculateWindshieldCrackResin(units: number, customRate = 1150): WindshieldCrackResinBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('chips and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(3500, grossCharge);
  return {
    chips: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}

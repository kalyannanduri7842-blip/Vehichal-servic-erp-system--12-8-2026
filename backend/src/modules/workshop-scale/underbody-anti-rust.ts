export interface UnderbodyAntiRustBill {
  litersApplied: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices protective chassis spray beyond 1-liter base coat.
 */
export function calculateUnderbodyAntiRust(units: number, customRate = 950): UnderbodyAntiRustBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('litersApplied and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(6500, grossCharge);
  return {
    litersApplied: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}

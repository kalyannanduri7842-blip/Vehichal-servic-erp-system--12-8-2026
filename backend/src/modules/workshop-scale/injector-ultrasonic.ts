export interface InjectorUltrasonicBill {
  injectors: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices per-injector flow bench cleaning past 0 free nozzles.
 */
export function calculateInjectorUltrasonic(units: number, customRate = 650): InjectorUltrasonicBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('injectors and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(4500, grossCharge);
  return {
    injectors: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}

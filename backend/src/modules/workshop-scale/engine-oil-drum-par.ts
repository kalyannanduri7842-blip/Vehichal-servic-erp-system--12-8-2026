export interface EngineOilDrumParStatus {
  litersInStock: number;
  unit: 'L';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts workshop stores when synthetic drum stock drops critically low.
 */
export function evaluateEngineOilDrumPar(value: number): EngineOilDrumParStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('litersInStock must be a non-negative finite number');
  }
  if (value <= 45) {
    return { litersInStock: value, unit: 'L', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 120) {
    return { litersInStock: value, unit: 'L', severity: 'WARNING', actionRequired: false };
  }
  return { litersInStock: value, unit: 'L', severity: 'NORMAL', actionRequired: false };
}

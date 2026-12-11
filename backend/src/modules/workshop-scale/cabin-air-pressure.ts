export interface CabinAirPressureStatus {
  airflowDeltaPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects clogged cabin HEPA/pollen filters starving evaporator airflow.
 */
export function evaluateCabinAirPressure(value: number): CabinAirPressureStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('airflowDeltaPct must be a non-negative finite number');
  }
  if (value >= 45) {
    return { airflowDeltaPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 25) {
    return { airflowDeltaPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { airflowDeltaPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

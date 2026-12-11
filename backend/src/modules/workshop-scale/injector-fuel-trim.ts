export interface InjectorFuelTrimStatus {
  ltftPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Identifies clogged fuel injectors or vacuum leaks above +/-15% LTFT.
 */
export function evaluateInjectorFuelTrim(value: number): InjectorFuelTrimStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ltftPct must be a non-negative finite number');
  }
  if (value >= 20) {
    return { ltftPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 12) {
    return { ltftPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { ltftPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

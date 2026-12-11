export interface CoolantFreezeGlycolStatus {
  glycolPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects diluted coolant risking overheating or winter block freeze.
 */
export function evaluateCoolantFreezeGlycol(value: number): CoolantFreezeGlycolStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('glycolPct must be a non-negative finite number');
  }
  if (value <= 30) {
    return { glycolPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 38) {
    return { glycolPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { glycolPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

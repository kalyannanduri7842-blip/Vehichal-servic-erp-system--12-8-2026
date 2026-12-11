export interface ShockAbsorberReboundStatus {
  imbalancePct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Measures left-to-right shock damping percentage imbalance.
 */
export function evaluateShockAbsorberRebound(value: number): ShockAbsorberReboundStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('imbalancePct must be a non-negative finite number');
  }
  if (value >= 30) {
    return { imbalancePct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 18) {
    return { imbalancePct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { imbalancePct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

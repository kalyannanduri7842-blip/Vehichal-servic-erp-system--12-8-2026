export interface BrakeFluidMoistureStatus {
  moisturePct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags brake fluid moisture percentages requiring immediate system bleed.
 */
export function evaluateBrakeFluidMoisture(value: number): BrakeFluidMoistureStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('moisturePct must be a non-negative finite number');
  }
  if (value >= 4.0) {
    return { moisturePct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 2.5) {
    return { moisturePct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { moisturePct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

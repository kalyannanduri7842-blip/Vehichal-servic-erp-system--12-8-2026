export interface ClutchPedalFreeplayStatus {
  pedalPlayMm: number;
  unit: 'mm';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags excessive clutch travel indicating hydraulic/plate wear.
 */
export function evaluateClutchPedalFreeplay(value: number): ClutchPedalFreeplayStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('pedalPlayMm must be a non-negative finite number');
  }
  if (value >= 40) {
    return { pedalPlayMm: value, unit: 'mm', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 28) {
    return { pedalPlayMm: value, unit: 'mm', severity: 'WARNING', actionRequired: false };
  }
  return { pedalPlayMm: value, unit: 'mm', severity: 'NORMAL', actionRequired: false };
}

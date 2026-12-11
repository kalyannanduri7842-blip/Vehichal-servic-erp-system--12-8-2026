export interface ClutchHydraulicLeakStatus {
  pressureDropPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors hydraulic clutch pressure hold over 60 seconds on bench.
 */
export function evaluateClutchHydraulicLeak(value: number): ClutchHydraulicLeakStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('pressureDropPct must be a non-negative finite number');
  }
  if (value >= 18) {
    return { pressureDropPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 8) {
    return { pressureDropPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { pressureDropPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}

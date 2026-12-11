export interface EvInsulationMegohmStatus {
  isolationMohm: number;
  unit: 'MOhm';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags HV insulation drops risking vehicle interlock shutdown.
 */
export function evaluateEvInsulationMegohm(value: number): EvInsulationMegohmStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('isolationMohm must be a non-negative finite number');
  }
  if (value <= 50) {
    return { isolationMohm: value, unit: 'MOhm', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 120) {
    return { isolationMohm: value, unit: 'MOhm', severity: 'WARNING', actionRequired: false };
  }
  return { isolationMohm: value, unit: 'MOhm', severity: 'NORMAL', actionRequired: false };
}

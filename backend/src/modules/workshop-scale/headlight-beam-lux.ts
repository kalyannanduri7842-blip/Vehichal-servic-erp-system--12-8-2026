export interface HeadlightBeamLuxStatus {
  beamKlux: number;
  unit: 'klux';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags dim headlamps dropping below highway nighttime visibility norms.
 */
export function evaluateHeadlightBeamLux(value: number): HeadlightBeamLuxStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('beamKlux must be a non-negative finite number');
  }
  if (value <= 14) {
    return { beamKlux: value, unit: 'klux', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 22) {
    return { beamKlux: value, unit: 'klux', severity: 'WARNING', actionRequired: false };
  }
  return { beamKlux: value, unit: 'klux', severity: 'NORMAL', actionRequired: false };
}

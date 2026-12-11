export interface AlternatorBeltCrackStatus {
  cracksPerInch: number;
  unit: 'cracks';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Counts cross-sectional belt cracks per inch to trigger belt replacement.
 */
export function evaluateAlternatorBeltCrack(value: number): AlternatorBeltCrackStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('cracksPerInch must be a non-negative finite number');
  }
  if (value >= 6) {
    return { cracksPerInch: value, unit: 'cracks', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 3) {
    return { cracksPerInch: value, unit: 'cracks', severity: 'WARNING', actionRequired: false };
  }
  return { cracksPerInch: value, unit: 'cracks', severity: 'NORMAL', actionRequired: false };
}

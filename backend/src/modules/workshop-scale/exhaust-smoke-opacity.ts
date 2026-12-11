export interface ExhaustSmokeOpacityStatus {
  opacityHsu: number;
  unit: 'HSU';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Validates tailpipe smoke HSU emissions against statutory PUC limits.
 */
export function evaluateExhaustSmokeOpacity(value: number): ExhaustSmokeOpacityStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('opacityHsu must be a non-negative finite number');
  }
  if (value >= 65) {
    return { opacityHsu: value, unit: 'HSU', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 45) {
    return { opacityHsu: value, unit: 'HSU', severity: 'WARNING', actionRequired: false };
  }
  return { opacityHsu: value, unit: 'HSU', severity: 'NORMAL', actionRequired: false };
}

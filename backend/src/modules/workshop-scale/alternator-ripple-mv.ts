export interface AlternatorRippleMvStatus {
  rippleMv: number;
  unit: 'mV';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects failing alternator rectifiers threatening vehicle ECUs.
 */
export function evaluateAlternatorRippleMv(value: number): AlternatorRippleMvStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rippleMv must be a non-negative finite number');
  }
  if (value >= 250) {
    return { rippleMv: value, unit: 'mV', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 120) {
    return { rippleMv: value, unit: 'mV', severity: 'WARNING', actionRequired: false };
  }
  return { rippleMv: value, unit: 'mV', severity: 'NORMAL', actionRequired: false };
}

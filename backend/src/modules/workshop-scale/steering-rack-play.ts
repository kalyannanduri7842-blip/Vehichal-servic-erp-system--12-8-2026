export interface SteeringRackPlayStatus {
  rackPlayDeg: number;
  unit: 'deg';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags excessive steering wheel dead-zone play on lifts.
 */
export function evaluateSteeringRackPlay(value: number): SteeringRackPlayStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rackPlayDeg must be a non-negative finite number');
  }
  if (value >= 18) {
    return { rackPlayDeg: value, unit: 'deg', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 10) {
    return { rackPlayDeg: value, unit: 'deg', severity: 'WARNING', actionRequired: false };
  }
  return { rackPlayDeg: value, unit: 'deg', severity: 'NORMAL', actionRequired: false };
}

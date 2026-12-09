export interface HvSafetyReadings {
  servicePlugPulled: boolean;
  bleedWaitMins: number;
  measuredBusVolts: number;
  insulatedGlovesVerified: boolean;
}

/**
 * Enforces mandatory EV high-voltage Lockout-Tagout safety checks prior to traction battery work.
 */
export function verifyEvHvSafetyGate(readings: HvSafetyReadings): { clearedToWork: boolean; violations: string[] } {
  const violations: string[] = [];
  if (!readings.servicePlugPulled) violations.push('MSD_PLUG_ENGAGED');
  if (readings.bleedWaitMins < 10) violations.push('CAPACITOR_BLEED_INCOMPLETE');
  if (readings.measuredBusVolts > 5) violations.push('LIVE_HV_BUS_DETECTED');
  if (!readings.insulatedGlovesVerified) violations.push('CLASS0_GLOVES_MISSING');
  return { clearedToWork: violations.length === 0, violations };
}

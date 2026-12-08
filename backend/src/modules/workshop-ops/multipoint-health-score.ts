export interface InspectionTelemetry {
  frontBrakePadMm: number;
  batterySohPct: number;
  tyreMinTreadMm: number;
  coolantFreezeOk: boolean;
}

export interface HealthReport {
  overallBand: 'GREEN' | 'AMBER_WATCH' | 'RED_URGENT';
  urgentAlerts: string[];
}

/**
 * Evaluates multi-point service inspection readings into consumer-friendly safety bands.
 */
export function evaluateMultipointHealth(data: InspectionTelemetry): HealthReport {
  const urgentAlerts: string[] = [];
  if (data.frontBrakePadMm < 3.0) urgentAlerts.push('BRAKE_PADS_LOW');
  if (data.batterySohPct < 65) urgentAlerts.push('BATTERY_REPLACE_SOON');
  if (data.tyreMinTreadMm < 2.0) urgentAlerts.push('TYRES_CRITICAL');
  if (!data.coolantFreezeOk) urgentAlerts.push('COOLANT_FLUSH_REQUIRED');

  if (urgentAlerts.length > 0) return { overallBand: 'RED_URGENT', urgentAlerts };
  const watchNeeded = data.frontBrakePadMm < 5.0 || data.batterySohPct < 80 || data.tyreMinTreadMm < 3.5;
  return { overallBand: watchNeeded ? 'AMBER_WATCH' : 'GREEN', urgentAlerts: [] };
}

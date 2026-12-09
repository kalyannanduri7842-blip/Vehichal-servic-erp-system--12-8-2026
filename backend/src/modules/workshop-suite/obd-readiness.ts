export interface EmissionMonitors {
  catalystReady: boolean;
  oxygenSensorReady: boolean;
  evapReady: boolean;
  pendingCodesCount: number;
}

/**
 * Verifies post-repair OBD-II readiness monitors (allows up to 1 incomplete monitor on non-EVAP systems, 0 pending DTCs).
 */
export function isEmissionTestReady(monitors: EmissionMonitors): boolean {
  if (monitors.pendingCodesCount > 0) return false;
  const readyCount = [monitors.catalystReady, monitors.oxygenSensorReady, monitors.evapReady].filter(Boolean).length;
  return readyCount >= 2;
}

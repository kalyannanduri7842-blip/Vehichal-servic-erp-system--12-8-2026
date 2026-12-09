/**
 * Checks whether measured camber and total toe stay within OEM tolerance thresholds.
 */
export function needsWheelAlignmentCorrection(camberDeg: number, totalToeDeg: number): boolean {
  return Math.abs(camberDeg) > 1.2 || Math.abs(totalToeDeg) > 0.25;
}

export interface AdasRadarRecalInput {
  cameraAligned: boolean;
  radarAngleZeroed: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks delivery after front bumper/glass jobs without ADAS calibration.
 */
export function verifyAdasRadarRecal(input: AdasRadarRecalInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.cameraAligned) blockers.push('ADAS_CAMERA_UNCALIBRATED');
  if (!input.radarAngleZeroed) blockers.push('RADAR_ALIGN_PENDING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

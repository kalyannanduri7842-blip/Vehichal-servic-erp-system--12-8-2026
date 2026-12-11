export interface WheelNutCalibrationInput {
  torqueWrenchSigned: boolean;
  hubCapsSecured: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Requires calibrated torque-wrench check on all removed wheels.
 */
export function verifyWheelNutCalibration(input: WheelNutCalibrationInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.torqueWrenchSigned) blockers.push('LUG_TORQUE_PENDING');
  if (!input.hubCapsSecured) blockers.push('HUB_CAPS_LOOSE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

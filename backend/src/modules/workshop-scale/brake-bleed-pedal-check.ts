export interface BrakeBleedPedalCheckInput {
  pedalFirmnessChecked: boolean;
  absLampCleared: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks delivery until firm brake pedal and zero ABS warning lights pass.
 */
export function verifyBrakeBleedPedalCheck(input: BrakeBleedPedalCheckInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.pedalFirmnessChecked) blockers.push('SOFT_BRAKE_PEDAL');
  if (!input.absLampCleared) blockers.push('ABS_WARNING_ACTIVE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

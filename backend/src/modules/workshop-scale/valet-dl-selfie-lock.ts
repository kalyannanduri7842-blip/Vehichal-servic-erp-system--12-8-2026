export interface ValetDlSelfieLockInput {
  valetDlActive: boolean;
  customerHandoverOtp: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Confirms valid valet driver shift auth and owner handover PIN.
 */
export function verifyValetDlSelfieLock(input: ValetDlSelfieLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.valetDlActive) blockers.push('VALET_DL_INVALID');
  if (!input.customerHandoverOtp) blockers.push('HANDOVER_OTP_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

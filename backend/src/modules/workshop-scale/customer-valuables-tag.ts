export interface CustomerValuablesTagInput {
  valuablesLogged: boolean;
  walkaroundVideoSaved: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Protects workshop liability via signed intake photos and checklist.
 */
export function verifyCustomerValuablesTag(input: CustomerValuablesTagInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.valuablesLogged) blockers.push('VALUABLES_UNLOGGED');
  if (!input.walkaroundVideoSaved) blockers.push('INTAKE_VIDEO_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

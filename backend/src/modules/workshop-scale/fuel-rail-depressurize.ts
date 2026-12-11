export interface FuelRailDepressurizeInput {
  railPressureZero: boolean;
  extinguisherStaged: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces pressure bleed check and fire-extinguisher staging.
 */
export function verifyFuelRailDepressurize(input: FuelRailDepressurizeInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.railPressureZero) blockers.push('HIGH_FUEL_PRESSURE');
  if (!input.extinguisherStaged) blockers.push('FIRE_SAFETY_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

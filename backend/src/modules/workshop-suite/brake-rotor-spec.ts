/**
 * Evaluates brake disc thickness: RESURFACE if >= minSpec + 1.0mm margin, else REPLACE.
 */
export function classifyBrakeRotorService(measuredMm: number, oemMinDiscardMm: number): 'PASS' | 'RESURFACE_OK' | 'REPLACE_UNSAFE' {
  if (measuredMm <= oemMinDiscardMm) return 'REPLACE_UNSAFE';
  if (measuredMm >= oemMinDiscardMm + 1.2) return 'RESURFACE_OK';
  return 'PASS';
}

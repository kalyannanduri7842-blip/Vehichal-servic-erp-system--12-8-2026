/**
 * Parses 4-digit DOT sidewall date code (WWYY) and checks whether tire age exceeds 6 years.
 */
export function evaluateTyreDotAge(dotCode4Digit: string, currentYear: number): { mfgYear: number; ageYears: number; replaceDueToAge: boolean } {
  if (!/^\d{4}$/.test(dotCode4Digit)) throw new Error('Invalid 4-digit DOT code');
  const mfgYear = 2000 + Number(dotCode4Digit.slice(2));
  const ageYears = Math.max(0, currentYear - mfgYear);
  return { mfgYear, ageYears, replaceDueToAge: ageYears >= 6 };
}

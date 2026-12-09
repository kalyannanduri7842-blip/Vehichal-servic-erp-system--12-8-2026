/**
 * Grades 12V battery test state of health relative to OEM rated CCA.
 */
export function gradeStarterBatteryCca(ratedCca: number, measuredCca: number): 'GOOD' | 'RECHARGE_RETEST' | 'REPLACE_IMMEDIATELY' {
  if (ratedCca <= 0 || measuredCca < 0) throw new Error('Invalid CCA measurement');
  const ratio = measuredCca / ratedCca;
  if (ratio >= 0.8) return 'GOOD';
  if (ratio >= 0.65) return 'RECHARGE_RETEST';
  return 'REPLACE_IMMEDIATELY';
}

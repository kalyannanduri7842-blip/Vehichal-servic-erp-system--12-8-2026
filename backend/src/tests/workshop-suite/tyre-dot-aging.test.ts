import { evaluateTyreDotAge } from '../../modules/workshop-suite/tyre-dot-aging';

describe('evaluateTyreDotAge', () => {
  it('flags tyres aged 6+ years from DOT sidewall stamp', () => {
    expect(evaluateTyreDotAge('1819', 2026)).toEqual({ mfgYear: 2019, ageYears: 7, replaceDueToAge: true });
    expect(evaluateTyreDotAge('4223', 2026).replaceDueToAge).toBe(false);
  });
});

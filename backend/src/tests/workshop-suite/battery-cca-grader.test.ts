import { gradeStarterBatteryCca } from '../../modules/workshop-suite/battery-cca-grader';

describe('gradeStarterBatteryCca', () => {
  it('grades healthy, borderline, and failing starter batteries cleanly', () => {
    expect(gradeStarterBatteryCca(500, 440)).toBe('GOOD');
    expect(gradeStarterBatteryCca(500, 350)).toBe('RECHARGE_RETEST');
    expect(gradeStarterBatteryCca(500, 290)).toBe('REPLACE_IMMEDIATELY');
  });
});

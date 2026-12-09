import { computeAdvisorNps } from '../../modules/workshop-suite/advisor-nps';

describe('computeAdvisorNps', () => {
  it('calculates Net Promoter Score accurately', () => {
    expect(computeAdvisorNps([10, 9, 9, 8, 5])).toBe(40);
  });
});

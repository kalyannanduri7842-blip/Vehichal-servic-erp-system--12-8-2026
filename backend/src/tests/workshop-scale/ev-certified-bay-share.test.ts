import { computeEvCertifiedBayShare } from '../../modules/workshop-scale/ev-certified-bay-share';

describe('computeEvCertifiedBayShare', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeEvCertifiedBayShare(94, 100).meetsTarget).toBe(true);
    expect(computeEvCertifiedBayShare(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeEvCertifiedBayShare(10, 0)).toThrow('incomingEvJobs');
  });
});

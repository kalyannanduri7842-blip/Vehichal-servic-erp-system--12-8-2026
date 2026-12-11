import { computeDigitalVideoCitnow } from '../../modules/workshop-scale/digital-video-citnow';

describe('computeDigitalVideoCitnow', () => {
  it('computes ratio KPI against 88% SLA benchmark', () => {
    expect(computeDigitalVideoCitnow(92, 100).meetsTarget).toBe(true);
    expect(computeDigitalVideoCitnow(80, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeDigitalVideoCitnow(10, 0)).toThrow('totalInspections');
  });
});

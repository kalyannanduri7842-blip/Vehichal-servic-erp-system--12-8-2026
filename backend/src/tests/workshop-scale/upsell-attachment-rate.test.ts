import { computeUpsellAttachmentRate } from '../../modules/workshop-scale/upsell-attachment-rate';

describe('computeUpsellAttachmentRate', () => {
  it('computes ratio KPI against 38% SLA benchmark', () => {
    expect(computeUpsellAttachmentRate(42, 100).meetsTarget).toBe(true);
    expect(computeUpsellAttachmentRate(30, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeUpsellAttachmentRate(10, 0)).toThrow('periodicJobs');
  });
});

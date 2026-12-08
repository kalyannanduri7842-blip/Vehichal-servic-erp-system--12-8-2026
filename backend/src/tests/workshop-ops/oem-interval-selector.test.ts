import { recommendOemServiceBundle } from '../../modules/workshop-ops/oem-interval-selector';

describe('recommendOemServiceBundle', () => {
  it('maps 10k, 20k, and 40k mileage milestones to right service scope', () => {
    expect(recommendOemServiceBundle(10200).recommendedTier).toBe('MINOR_10K');
    expect(recommendOemServiceBundle(19500).recommendedTier).toBe('INTERMEDIATE_20K');
    expect(recommendOemServiceBundle(40100).recommendedTier).toBe('MAJOR_40K');
  });
});

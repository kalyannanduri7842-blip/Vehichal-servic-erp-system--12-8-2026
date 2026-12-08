import { canTransitionJobCard } from '../../modules/workshop-ops/jobcard-state-guard';

describe('canTransitionJobCard', () => {
  it('blocks direct repair-to-delivery bypass and allows QC rework loop', () => {
    expect(canTransitionJobCard('IN_REPAIR', 'READY_FOR_DELIVERY')).toBe(false);
    expect(canTransitionJobCard('QUALITY_CHECK', 'IN_REPAIR')).toBe(true);
    expect(canTransitionJobCard('QUALITY_CHECK', 'READY_FOR_DELIVERY')).toBe(true);
  });
});

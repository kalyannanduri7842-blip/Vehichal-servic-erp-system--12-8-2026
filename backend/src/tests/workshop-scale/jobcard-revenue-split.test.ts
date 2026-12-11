import { allocateJobcardRevenueSplit } from '../../modules/workshop-scale/jobcard-revenue-split';

describe('allocateJobcardRevenueSplit', () => {
  it('allocates 48%/22% and residual cleanly with penny-exact sum', () => {
    expect(allocateJobcardRevenueSplit(1000)).toEqual({
      partsWholesaleInr: 480.0,
      techLaborPoolInr: 220.0,
      workshopMarginInr: 300.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateJobcardRevenueSplit(-1)).toThrow('grossAmount');
  });
});

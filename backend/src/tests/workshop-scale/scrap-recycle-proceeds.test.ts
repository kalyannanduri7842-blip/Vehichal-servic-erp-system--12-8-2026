import { allocateScrapRecycleProceeds } from '../../modules/workshop-scale/scrap-recycle-proceeds';

describe('allocateScrapRecycleProceeds', () => {
  it('allocates 40%/25% and residual cleanly with penny-exact sum', () => {
    expect(allocateScrapRecycleProceeds(1000)).toEqual({
      shopToolFundInr: 400.0,
      safetyGearFundInr: 250.0,
      netMiscIncomeInr: 350.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateScrapRecycleProceeds(-1)).toThrow('grossAmount');
  });
});

import { allocateAmcDeferredRevenue } from '../../modules/workshop-scale/amc-deferred-revenue';

describe('allocateAmcDeferredRevenue', () => {
  it('allocates 60%/15% and residual cleanly with penny-exact sum', () => {
    expect(allocateAmcDeferredRevenue(1000)).toEqual({
      serviceVisitReserveInr: 600.0,
      rsaCoveragePoolInr: 150.0,
      deferredMarginInr: 250.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateAmcDeferredRevenue(-1)).toThrow('grossAmount');
  });
});

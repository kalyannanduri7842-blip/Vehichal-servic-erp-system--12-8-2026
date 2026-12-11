import { allocateSubletDispatchSplit } from '../../modules/workshop-scale/sublet-dispatch-split';

describe('allocateSubletDispatchSplit', () => {
  it('allocates 80%/5% and residual cleanly with penny-exact sum', () => {
    expect(allocateSubletDispatchSplit(1000)).toEqual({
      vendorInvoiceInr: 800.0,
      courierLogisticsInr: 50.0,
      handlingMarginInr: 150.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateSubletDispatchSplit(-1)).toThrow('grossAmount');
  });
});

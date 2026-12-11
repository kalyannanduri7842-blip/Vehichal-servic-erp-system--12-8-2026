import { allocateWarrantyPoolSplit } from '../../modules/workshop-scale/warranty-pool-split';

describe('allocateWarrantyPoolSplit', () => {
  it('allocates 75%/15% and residual cleanly with penny-exact sum', () => {
    expect(allocateWarrantyPoolSplit(1000)).toEqual({
      oemRecoverableInr: 750.0,
      vendorPartCreditInr: 150.0,
      dealerAbsorptionInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateWarrantyPoolSplit(-1)).toThrow('grossAmount');
  });
});

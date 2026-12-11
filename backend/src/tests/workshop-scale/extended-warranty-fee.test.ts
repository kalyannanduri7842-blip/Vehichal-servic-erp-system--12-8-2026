import { allocateExtendedWarrantyFee } from '../../modules/workshop-scale/extended-warranty-fee';

describe('allocateExtendedWarrantyFee', () => {
  it('allocates 68%/14% and residual cleanly with penny-exact sum', () => {
    expect(allocateExtendedWarrantyFee(1000)).toEqual({
      underwriterPremiumInr: 680.0,
      dealerCommissionInr: 140.0,
      gstRemittanceInr: 180.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateExtendedWarrantyFee(-1)).toThrow('grossAmount');
  });
});

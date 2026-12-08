import { splitInsuranceRepairInvoice } from '../../modules/workshop-ops/insurance-copay-split';

describe('splitInsuranceRepairInvoice', () => {
  it('allocates plastic depreciation and compulsory excess to customer copay', () => {
    expect(splitInsuranceRepairInvoice(20000, 10000, 0.5, 1000)).toEqual({
      insurerPayableInr: 24000,
      customerCopayInr: 6000,
    });
  });
});

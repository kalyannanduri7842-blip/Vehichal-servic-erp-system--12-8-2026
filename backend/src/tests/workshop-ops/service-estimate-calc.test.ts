import { computeServiceEstimate } from '../../modules/workshop-ops/service-estimate-calc';

describe('computeServiceEstimate', () => {
  it('computes net taxable total and 18% GST cleanly', () => {
    expect(computeServiceEstimate(2500, 5000, 500, 1000)).toEqual({
      grossSubtotal: 8000,
      taxableAmount: 7000,
      gst18TaxAmount: 1260,
      grandTotalInr: 8260,
    });
  });
});

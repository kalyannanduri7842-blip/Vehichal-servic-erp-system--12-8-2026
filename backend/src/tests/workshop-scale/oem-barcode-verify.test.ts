import { verifyOemBarcodeVerify } from '../../modules/workshop-scale/oem-barcode-verify';

describe('verifyOemBarcodeVerify', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyOemBarcodeVerify({ vinFitmentMatched: false, batchExpiryValid: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['PART_VIN_MISMATCH']);

    expect(verifyOemBarcodeVerify({ vinFitmentMatched: true, batchExpiryValid: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyOemBarcodeVerify({ vinFitmentMatched: false, batchExpiryValid: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

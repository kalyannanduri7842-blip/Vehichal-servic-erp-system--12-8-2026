export interface OemBarcodeVerifyInput {
  vinFitmentMatched: boolean;
  batchExpiryValid: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks counter issue unless scanned OEM part matches VIN fitment.
 */
export function verifyOemBarcodeVerify(input: OemBarcodeVerifyInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.vinFitmentMatched) blockers.push('PART_VIN_MISMATCH');
  if (!input.batchExpiryValid) blockers.push('SHELF_LIFE_EXPIRED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}

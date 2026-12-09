/**
 * Evaluates customer eligibility for a complimentary courtesy loaner during >=24h warranty stays.
 */
export function isCourtesyLoanerApproved(estimatedStayHours: number, isWarrantyOrRecall: boolean, fleetAvailable: number): boolean {
  return isWarrantyOrRecall && estimatedStayHours >= 24 && fleetAvailable > 0;
}

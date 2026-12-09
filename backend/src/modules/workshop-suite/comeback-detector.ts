/**
 * Identifies warranty comeback revisits reporting the same system code inside 15 days.
 */
export function evaluateComebackRisk(
  daysSinceLastDelivery: number,
  previousSystemCode: string,
  currentSystemCode: string
): { isComeback: boolean; waiveDiagnosticFee: boolean } {
  const sameSystem = previousSystemCode.trim().toUpperCase() === currentSystemCode.trim().toUpperCase();
  const isComeback = daysSinceLastDelivery >= 0 && daysSinceLastDelivery <= 15 && sameSystem;
  return { isComeback, waiveDiagnosticFee: isComeback };
}

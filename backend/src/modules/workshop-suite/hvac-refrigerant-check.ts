/**
 * Evaluates recovered AC refrigerant weight and triggers leak check if loss exceeds 40%.
 */
export function evaluateAcRecovery(specGrams: number, recoveredGrams: number): { gramsNeeded: number; requireLeakTest: boolean } {
  if (specGrams <= 0 || recoveredGrams < 0) throw new Error('Invalid refrigerant weights');
  const missing = Math.max(0, specGrams - recoveredGrams);
  return {
    gramsNeeded: missing,
    requireLeakTest: missing / specGrams > 0.4,
  };
}

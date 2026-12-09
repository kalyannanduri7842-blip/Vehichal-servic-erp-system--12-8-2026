/**
 * Computes fleet account labor (15%) and parts (8%) contract discounts for accounts with >= 10 enrolled vehicles.
 */
export function applyFleetContractDiscount(
  laborInr: number,
  partsInr: number,
  enrolledVehicles: number
): { discountedTotalInr: number; savingsInr: number } {
  const qualified = enrolledVehicles >= 10;
  const laborDisc = qualified ? laborInr * 0.15 : 0;
  const partsDisc = qualified ? partsInr * 0.08 : 0;
  const savingsInr = Number((laborDisc + partsDisc).toFixed(2));
  return {
    discountedTotalInr: Number((laborInr + partsInr - savingsInr).toFixed(2)),
    savingsInr,
  };
}

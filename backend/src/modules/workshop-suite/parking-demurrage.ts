/**
 * Bills INR 250/day workshop parking demurrage past 3 complimentary days after job completion.
 */
export function calculateUnclaimedStorageFee(daysSinceReady: number, graceDays = 3): number {
  if (daysSinceReady < 0) throw new Error('daysSinceReady cannot be negative');
  const chargeableDays = Math.max(0, daysSinceReady - graceDays);
  return chargeableDays * 250;
}

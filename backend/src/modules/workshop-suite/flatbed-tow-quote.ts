/**
 * Calculates flatbed recovery tow cost: INR 1800 base (includes 10 km) + INR 65/extra km + INR 500 night shift.
 */
export function quoteFlatbedRecovery(distanceKm: number, isNightShift: boolean): number {
  if (distanceKm < 0) throw new Error('distanceKm cannot be negative');
  const extraKm = Math.max(0, distanceKm - 10);
  return Math.round(1800 + extraKm * 65 + (isNightShift ? 500 : 0));
}

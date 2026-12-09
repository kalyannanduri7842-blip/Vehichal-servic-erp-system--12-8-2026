/**
 * Evaluates whether a booked job qualifies for 60-minute express turnaround guarantee.
 */
export function qualifiesForExpressBay(taskCodes: string[], dualTechAvailable: boolean): boolean {
  const expressTasks = new Set(['OIL_CHANGE', 'OIL_FILTER', 'AIR_FILTER', 'WASHER_TOPOFF', 'TIRE_ROTATION']);
  if (!dualTechAvailable || taskCodes.length === 0) return false;
  return taskCodes.every((t) => expressTasks.has(t));
}

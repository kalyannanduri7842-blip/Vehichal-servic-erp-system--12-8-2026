export interface OnTimeDeliveryPromiseKpi {
  onTimeHandovers: number;
  totalHandovers: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures vehicles handed over at or before advisor promise time.
 */
export function computeOnTimeDeliveryPromise(onTimeHandovers: number, totalHandovers: number): OnTimeDeliveryPromiseKpi {
  if (onTimeHandovers < 0 || totalHandovers <= 0) {
    throw new Error('onTimeHandovers must be non-negative and totalHandovers strictly positive');
  }
  const ratePct = Number(((onTimeHandovers / totalHandovers) * 100).toFixed(2));
  return {
    onTimeHandovers,
    totalHandovers,
    ratePct,
    meetsTarget: ratePct >= 89,
  };
}

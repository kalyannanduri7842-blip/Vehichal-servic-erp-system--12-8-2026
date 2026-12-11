export interface ValetSlaPunctualityKpi {
  punctualPickups: number;
  totalValetTrips: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures valet runs arriving inside customer booked time slot.
 */
export function computeValetSlaPunctuality(punctualPickups: number, totalValetTrips: number): ValetSlaPunctualityKpi {
  if (punctualPickups < 0 || totalValetTrips <= 0) {
    throw new Error('punctualPickups must be non-negative and totalValetTrips strictly positive');
  }
  const ratePct = Number(((punctualPickups / totalValetTrips) * 100).toFixed(2));
  return {
    punctualPickups,
    totalValetTrips,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}

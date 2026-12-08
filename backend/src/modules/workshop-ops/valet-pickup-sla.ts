export interface ValetDispatchQuote {
  serviceable: boolean;
  valetFeeInr: number;
  estimatedTransitMins: number;
}

/**
 * Computes workshop valet pickup quote: free <= 5km, INR 25/km beyond 5km, max radius 25km.
 */
export function evaluateValetPickup(distanceKm: number): ValetDispatchQuote {
  if (distanceKm < 0) throw new Error('distanceKm cannot be negative');
  if (distanceKm > 25) {
    return { serviceable: false, valetFeeInr: 0, estimatedTransitMins: 0 };
  }
  const billableKm = Math.max(0, distanceKm - 5);
  return {
    serviceable: true,
    valetFeeInr: Math.round(billableKm * 25),
    estimatedTransitMins: Math.ceil((distanceKm / 24) * 60 + 10),
  };
}

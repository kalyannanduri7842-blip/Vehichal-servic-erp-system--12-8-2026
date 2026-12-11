export interface DigitalVideoCitnowKpi {
  videosDispatched: number;
  totalInspections: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks percentage of multi-point checkups sent with inspection video.
 */
export function computeDigitalVideoCitnow(videosDispatched: number, totalInspections: number): DigitalVideoCitnowKpi {
  if (videosDispatched < 0 || totalInspections <= 0) {
    throw new Error('videosDispatched must be non-negative and totalInspections strictly positive');
  }
  const ratePct = Number(((videosDispatched / totalInspections) * 100).toFixed(2));
  return {
    videosDispatched,
    totalInspections,
    ratePct,
    meetsTarget: ratePct >= 88,
  };
}

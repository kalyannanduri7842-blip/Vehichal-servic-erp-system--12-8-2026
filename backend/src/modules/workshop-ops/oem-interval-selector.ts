export type ServiceBundleTier = 'MINOR_10K' | 'INTERMEDIATE_20K' | 'MAJOR_40K';

export interface BundleRecommendation {
  recommendedTier: ServiceBundleTier;
  includedTasks: string[];
}

/**
 * Recommends OEM periodic maintenance package tier using nearest 10k odometer milestone.
 */
export function recommendOemServiceBundle(odometerKm: number): BundleRecommendation {
  if (odometerKm < 0) throw new Error('odometerKm cannot be negative');
  const milestone = Math.max(10000, Math.round(odometerKm / 10000) * 10000);
  if (milestone % 40000 === 0) {
    return { recommendedTier: 'MAJOR_40K', includedTasks: ['ENGINE_OIL', 'OIL_FILTER', 'AIR_FILTER', 'BRAKE_FLUID', 'SPARK_PLUGS'] };
  }
  if (milestone % 20000 === 0) {
    return { recommendedTier: 'INTERMEDIATE_20K', includedTasks: ['ENGINE_OIL', 'OIL_FILTER', 'CABIN_FILTER', 'WHEEL_ALIGNMENT'] };
  }
  return { recommendedTier: 'MINOR_10K', includedTasks: ['ENGINE_OIL', 'OIL_FILTER', 'MULTIPOINT_CHECK'] };
}

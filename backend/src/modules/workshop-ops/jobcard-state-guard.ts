export type JobCardStage =
  | 'VEHICLE_RECEIVED'
  | 'INITIAL_INSPECTION'
  | 'IN_REPAIR'
  | 'QUALITY_CHECK'
  | 'READY_FOR_DELIVERY'
  | 'DELIVERED';

const ALLOWED_NEXT: Record<JobCardStage, JobCardStage[]> = {
  VEHICLE_RECEIVED: ['INITIAL_INSPECTION'],
  INITIAL_INSPECTION: ['IN_REPAIR'],
  IN_REPAIR: ['QUALITY_CHECK'],
  QUALITY_CHECK: ['IN_REPAIR', 'READY_FOR_DELIVERY'],
  READY_FOR_DELIVERY: ['DELIVERED'],
  DELIVERED: [],
};

/**
 * Validates state machine progression for workshop job cards.
 */
export function canTransitionJobCard(fromStage: JobCardStage, toStage: JobCardStage): boolean {
  return ALLOWED_NEXT[fromStage].includes(toStage);
}

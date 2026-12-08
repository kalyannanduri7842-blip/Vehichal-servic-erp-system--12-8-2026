export interface WorkshopTurnaroundKpi {
  sameDayDeliveryPct: number;
  avgCycleHours: number;
  efficiencyGrade: 'A' | 'B' | 'NEEDS_ATTENTION';
}

/**
 * Computes workshop bay turnaround KPIs from closed job-card totals.
 */
export function computeBayTurnaroundKpi(
  closedJobCards: number,
  sameDayClosed: number,
  totalBayHoursSpent: number
): WorkshopTurnaroundKpi {
  if (closedJobCards <= 0 || sameDayClosed < 0 || sameDayClosed > closedJobCards || totalBayHoursSpent < 0) {
    throw new Error('Invalid job card turnaround counts');
  }
  const sameDayDeliveryPct = Number(((sameDayClosed / closedJobCards) * 100).toFixed(1));
  const avgCycleHours = Number((totalBayHoursSpent / closedJobCards).toFixed(2));
  const efficiencyGrade: WorkshopTurnaroundKpi['efficiencyGrade'] =
    sameDayDeliveryPct >= 85 && avgCycleHours <= 5 ? 'A' : sameDayDeliveryPct >= 70 ? 'B' : 'NEEDS_ATTENTION';

  return { sameDayDeliveryPct, avgCycleHours, efficiencyGrade };
}

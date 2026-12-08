import { computeBayTurnaroundKpi } from '../../modules/workshop-ops/bay-turnaround-kpi';

describe('computeBayTurnaroundKpi', () => {
  it('grades high same-day delivery and fast turnaround as A', () => {
    expect(computeBayTurnaroundKpi(40, 36, 160)).toEqual({
      sameDayDeliveryPct: 90,
      avgCycleHours: 4,
      efficiencyGrade: 'A',
    });
  });
});

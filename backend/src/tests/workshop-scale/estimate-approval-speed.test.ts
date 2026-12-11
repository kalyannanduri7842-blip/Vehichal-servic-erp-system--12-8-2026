import { computeEstimateApprovalSpeed } from '../../modules/workshop-scale/estimate-approval-speed';

describe('computeEstimateApprovalSpeed', () => {
  it('computes ratio KPI against 78% SLA benchmark', () => {
    expect(computeEstimateApprovalSpeed(82, 100).meetsTarget).toBe(true);
    expect(computeEstimateApprovalSpeed(70, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeEstimateApprovalSpeed(10, 0)).toThrow('sentEstimates');
  });
});

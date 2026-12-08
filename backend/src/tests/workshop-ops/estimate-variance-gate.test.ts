import { evaluateEstimateOverrun } from '../../modules/workshop-ops/estimate-variance-gate';

describe('evaluateEstimateOverrun', () => {
  it('requires fresh approval when supplementary repairs exceed 10% or INR 1500', () => {
    expect(evaluateEstimateOverrun(10000, 10800).requiresCustomerReapproval).toBe(false);
    expect(evaluateEstimateOverrun(10000, 11800).requiresCustomerReapproval).toBe(true);
    expect(evaluateEstimateOverrun(30000, 32000).requiresCustomerReapproval).toBe(true);
  });
});

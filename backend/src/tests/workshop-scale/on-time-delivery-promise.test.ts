import { computeOnTimeDeliveryPromise } from '../../modules/workshop-scale/on-time-delivery-promise';

describe('computeOnTimeDeliveryPromise', () => {
  it('computes ratio KPI against 89% SLA benchmark', () => {
    expect(computeOnTimeDeliveryPromise(93, 100).meetsTarget).toBe(true);
    expect(computeOnTimeDeliveryPromise(81, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeOnTimeDeliveryPromise(10, 0)).toThrow('totalHandovers');
  });
});

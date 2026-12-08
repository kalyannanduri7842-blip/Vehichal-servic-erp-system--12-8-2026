import { evaluateValetPickup } from '../../modules/workshop-ops/valet-pickup-sla';

describe('evaluateValetPickup', () => {
  it('grants free pickup within 5km and rejects beyond 25km', () => {
    expect(evaluateValetPickup(4).valetFeeInr).toBe(0);
    expect(evaluateValetPickup(11).valetFeeInr).toBe(150);
    expect(evaluateValetPickup(28).serviceable).toBe(false);
  });
});

import { applyFleetContractDiscount } from '../../modules/workshop-suite/b2b-fleet-rebate';

describe('applyFleetContractDiscount', () => {
  it('applies 15% labor and 8% spares rebates for >= 10 enrolled vehicles', () => {
    expect(applyFleetContractDiscount(4000, 10000, 12)).toEqual({
      discountedTotalInr: 12600,
      savingsInr: 1400,
    });
  });
});

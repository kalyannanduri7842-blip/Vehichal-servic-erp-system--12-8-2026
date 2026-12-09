import { computeNetPartWithCoreCredit } from '../../modules/workshop-suite/core-exchange-credit';

describe('computeNetPartWithCoreCredit', () => {
  it('credits remanufacturable core value only when returned casting is uncracked', () => {
    expect(computeNetPartWithCoreCredit(14500, 2500, true)).toBe(12000);
    expect(computeNetPartWithCoreCredit(14500, 2500, false)).toBe(14500);
  });
});

import { calculateUnclaimedStorageFee } from '../../modules/workshop-suite/parking-demurrage';

describe('calculateUnclaimedStorageFee', () => {
  it('allows 3 grace days before billing daily storage fee', () => {
    expect(calculateUnclaimedStorageFee(3)).toBe(0);
    expect(calculateUnclaimedStorageFee(7)).toBe(1000);
  });
});

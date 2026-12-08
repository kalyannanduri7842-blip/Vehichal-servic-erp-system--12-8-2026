import { redeemAmcServiceVisit } from '../../modules/workshop-ops/amc-balance-tracker';

describe('redeemAmcServiceVisit', () => {
  it('decrements balance for valid active AMC visits and blocks expired contracts', () => {
    expect(redeemAmcServiceVisit({ active: true, remainingFreeServices: 2, expiresAtIso: '2027-06-01T00:00:00Z' }, '2026-12-08T10:00:00Z')).toEqual({
      covered: true,
      updatedRemainingVisits: 1,
    });
    expect(redeemAmcServiceVisit({ active: true, remainingFreeServices: 2, expiresAtIso: '2026-11-01T00:00:00Z' }, '2026-12-08T10:00:00Z').covered).toBe(false);
  });
});

import { checkServiceBayCapacity } from '../../modules/workshop-ops/bay-slot-validator';

describe('checkServiceBayCapacity', () => {
  it('reserves walk-in emergency bay before confirming online slots', () => {
    expect(checkServiceBayCapacity(8, 6, 1)).toEqual({
      slotAvailable: true,
      remainingBays: 1,
      suggestedAction: 'CONFIRM',
    });
    expect(checkServiceBayCapacity(8, 7, 1).slotAvailable).toBe(false);
  });
});

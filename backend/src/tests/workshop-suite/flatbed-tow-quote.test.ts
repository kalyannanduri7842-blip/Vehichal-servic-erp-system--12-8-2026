import { quoteFlatbedRecovery } from '../../modules/workshop-suite/flatbed-tow-quote';

describe('quoteFlatbedRecovery', () => {
  it('computes base hook-up, extra distance past 10km, and night surcharge', () => {
    expect(quoteFlatbedRecovery(8, false)).toBe(1800);
    expect(quoteFlatbedRecovery(20, true)).toBe(2950);
  });
});

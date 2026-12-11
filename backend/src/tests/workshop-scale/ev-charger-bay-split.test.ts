import { allocateEvChargerBaySplit } from '../../modules/workshop-scale/ev-charger-bay-split';

describe('allocateEvChargerBaySplit', () => {
  it('allocates 65%/15% and residual cleanly with penny-exact sum', () => {
    expect(allocateEvChargerBaySplit(1000)).toEqual({
      utilityPowerInr: 650.0,
      chargerAmortInr: 150.0,
      serviceBayMarginInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateEvChargerBaySplit(-1)).toThrow('grossAmount');
  });
});

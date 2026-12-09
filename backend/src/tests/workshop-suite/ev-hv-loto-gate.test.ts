import { verifyEvHvSafetyGate } from '../../modules/workshop-suite/ev-hv-loto-gate';

describe('verifyEvHvSafetyGate', () => {
  it('blocks EV work if bleed window < 10m or live voltage remains', () => {
    const res = verifyEvHvSafetyGate({
      servicePlugPulled: true,
      bleedWaitMins: 5,
      measuredBusVolts: 24,
      insulatedGlovesVerified: true,
    });
    expect(res.clearedToWork).toBe(false);
    expect(res.violations).toEqual(['CAPACITOR_BLEED_INCOMPLETE', 'LIVE_HV_BUS_DETECTED']);
  });
});

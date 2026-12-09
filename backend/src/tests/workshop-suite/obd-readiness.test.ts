import { isEmissionTestReady } from '../../modules/workshop-suite/obd-readiness';

describe('isEmissionTestReady', () => {
  it('requires zero pending DTCs and at least 2 completed monitors', () => {
    expect(isEmissionTestReady({ catalystReady: true, oxygenSensorReady: true, evapReady: false, pendingCodesCount: 0 })).toBe(true);
    expect(isEmissionTestReady({ catalystReady: true, oxygenSensorReady: true, evapReady: true, pendingCodesCount: 1 })).toBe(false);
  });
});

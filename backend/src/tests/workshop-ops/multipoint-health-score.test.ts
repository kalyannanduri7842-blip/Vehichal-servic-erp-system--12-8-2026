import { evaluateMultipointHealth } from '../../modules/workshop-ops/multipoint-health-score';

describe('evaluateMultipointHealth', () => {
  it('flags RED_URGENT on worn brakes or low battery SoH', () => {
    const res = evaluateMultipointHealth({ frontBrakePadMm: 2.4, batterySohPct: 58, tyreMinTreadMm: 4.5, coolantFreezeOk: true });
    expect(res.overallBand).toBe('RED_URGENT');
    expect(res.urgentAlerts).toEqual(['BRAKE_PADS_LOW', 'BATTERY_REPLACE_SOON']);
  });
});

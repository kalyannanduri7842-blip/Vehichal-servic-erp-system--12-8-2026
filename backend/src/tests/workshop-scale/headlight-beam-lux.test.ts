import { evaluateHeadlightBeamLux } from '../../modules/workshop-scale/headlight-beam-lux';

describe('evaluateHeadlightBeamLux', () => {
  it('classifies NORMAL, WARNING (<= 22), and CRITICAL (<= 14) klux', () => {
    expect(evaluateHeadlightBeamLux(30.8).severity).toBe('NORMAL');
    expect(evaluateHeadlightBeamLux(18.0).severity).toBe('WARNING');
    const crit = evaluateHeadlightBeamLux(9.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateHeadlightBeamLux(-1)).toThrow('beamKlux');
  });
});

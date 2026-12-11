import { evaluateAlternatorRippleMv } from '../../modules/workshop-scale/alternator-ripple-mv';

describe('evaluateAlternatorRippleMv', () => {
  it('classifies NORMAL, WARNING (>= 120), and CRITICAL (>= 250) mV', () => {
    expect(evaluateAlternatorRippleMv(72.0).severity).toBe('NORMAL');
    expect(evaluateAlternatorRippleMv(185.0).severity).toBe('WARNING');
    const crit = evaluateAlternatorRippleMv(300.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateAlternatorRippleMv(-1)).toThrow('rippleMv');
  });
});

import { evaluateTimingBeltKmAge } from '../../modules/workshop-scale/timing-belt-km-age';

describe('evaluateTimingBeltKmAge', () => {
  it('classifies NORMAL, WARNING (>= 85), and CRITICAL (>= 100) %', () => {
    expect(evaluateTimingBeltKmAge(51.0).severity).toBe('NORMAL');
    expect(evaluateTimingBeltKmAge(92.5).severity).toBe('WARNING');
    const crit = evaluateTimingBeltKmAge(120.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateTimingBeltKmAge(-1)).toThrow('intervalPctUsed');
  });
});

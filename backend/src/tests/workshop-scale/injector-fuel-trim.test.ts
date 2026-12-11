import { evaluateInjectorFuelTrim } from '../../modules/workshop-scale/injector-fuel-trim';

describe('evaluateInjectorFuelTrim', () => {
  it('classifies NORMAL, WARNING (>= 12), and CRITICAL (>= 20) %', () => {
    expect(evaluateInjectorFuelTrim(7.2).severity).toBe('NORMAL');
    expect(evaluateInjectorFuelTrim(16.0).severity).toBe('WARNING');
    const crit = evaluateInjectorFuelTrim(24.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateInjectorFuelTrim(-1)).toThrow('ltftPct');
  });
});

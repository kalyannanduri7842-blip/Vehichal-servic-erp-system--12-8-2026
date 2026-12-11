import { evaluateShockAbsorberRebound } from '../../modules/workshop-scale/shock-absorber-rebound';

describe('evaluateShockAbsorberRebound', () => {
  it('classifies NORMAL, WARNING (>= 18), and CRITICAL (>= 30) %', () => {
    expect(evaluateShockAbsorberRebound(10.8).severity).toBe('NORMAL');
    expect(evaluateShockAbsorberRebound(24.0).severity).toBe('WARNING');
    const crit = evaluateShockAbsorberRebound(36.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateShockAbsorberRebound(-1)).toThrow('imbalancePct');
  });
});

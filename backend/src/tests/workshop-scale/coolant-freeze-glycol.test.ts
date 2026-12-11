import { evaluateCoolantFreezeGlycol } from '../../modules/workshop-scale/coolant-freeze-glycol';

describe('evaluateCoolantFreezeGlycol', () => {
  it('classifies NORMAL, WARNING (<= 38), and CRITICAL (<= 30) %', () => {
    expect(evaluateCoolantFreezeGlycol(53.2).severity).toBe('NORMAL');
    expect(evaluateCoolantFreezeGlycol(34.0).severity).toBe('WARNING');
    const crit = evaluateCoolantFreezeGlycol(21.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateCoolantFreezeGlycol(-1)).toThrow('glycolPct');
  });
});

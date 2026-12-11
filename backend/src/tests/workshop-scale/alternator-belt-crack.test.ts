import { evaluateAlternatorBeltCrack } from '../../modules/workshop-scale/alternator-belt-crack';

describe('evaluateAlternatorBeltCrack', () => {
  it('classifies NORMAL, WARNING (>= 3), and CRITICAL (>= 6) cracks', () => {
    expect(evaluateAlternatorBeltCrack(1.8).severity).toBe('NORMAL');
    expect(evaluateAlternatorBeltCrack(4.5).severity).toBe('WARNING');
    const crit = evaluateAlternatorBeltCrack(7.2);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateAlternatorBeltCrack(-1)).toThrow('cracksPerInch');
  });
});

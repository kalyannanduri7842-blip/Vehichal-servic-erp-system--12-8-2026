import { evaluateExhaustSmokeOpacity } from '../../modules/workshop-scale/exhaust-smoke-opacity';

describe('evaluateExhaustSmokeOpacity', () => {
  it('classifies NORMAL, WARNING (>= 45), and CRITICAL (>= 65) HSU', () => {
    expect(evaluateExhaustSmokeOpacity(27.0).severity).toBe('NORMAL');
    expect(evaluateExhaustSmokeOpacity(55.0).severity).toBe('WARNING');
    const crit = evaluateExhaustSmokeOpacity(78.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateExhaustSmokeOpacity(-1)).toThrow('opacityHsu');
  });
});

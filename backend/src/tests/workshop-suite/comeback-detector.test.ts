import { evaluateComebackRisk } from '../../modules/workshop-suite/comeback-detector';

describe('evaluateComebackRisk', () => {
  it('waives diagnostic fee on same-system returns inside 15 days', () => {
    expect(evaluateComebackRisk(9, 'BRAKE_NOISE', 'brake_noise')).toEqual({ isComeback: true, waiveDiagnosticFee: true });
    expect(evaluateComebackRisk(9, 'AC_COOLING', 'BRAKE_NOISE').isComeback).toBe(false);
  });
});

import { evaluateEvInsulationMegohm } from '../../modules/workshop-scale/ev-insulation-megohm';

describe('evaluateEvInsulationMegohm', () => {
  it('classifies NORMAL, WARNING (<= 120), and CRITICAL (<= 50) MOhm', () => {
    expect(evaluateEvInsulationMegohm(168.0).severity).toBe('NORMAL');
    expect(evaluateEvInsulationMegohm(85.0).severity).toBe('WARNING');
    const crit = evaluateEvInsulationMegohm(35.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateEvInsulationMegohm(-1)).toThrow('isolationMohm');
  });
});

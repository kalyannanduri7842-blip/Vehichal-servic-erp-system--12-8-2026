import { evaluateEngineOilDrumPar } from '../../modules/workshop-scale/engine-oil-drum-par';

describe('evaluateEngineOilDrumPar', () => {
  it('classifies NORMAL, WARNING (<= 120), and CRITICAL (<= 45) L', () => {
    expect(evaluateEngineOilDrumPar(168.0).severity).toBe('NORMAL');
    expect(evaluateEngineOilDrumPar(82.5).severity).toBe('WARNING');
    const crit = evaluateEngineOilDrumPar(31.5);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateEngineOilDrumPar(-1)).toThrow('litersInStock');
  });
});

import { evaluateCabinAirPressure } from '../../modules/workshop-scale/cabin-air-pressure';

describe('evaluateCabinAirPressure', () => {
  it('classifies NORMAL, WARNING (>= 25), and CRITICAL (>= 45) %', () => {
    expect(evaluateCabinAirPressure(15.0).severity).toBe('NORMAL');
    expect(evaluateCabinAirPressure(35.0).severity).toBe('WARNING');
    const crit = evaluateCabinAirPressure(54.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateCabinAirPressure(-1)).toThrow('airflowDeltaPct');
  });
});

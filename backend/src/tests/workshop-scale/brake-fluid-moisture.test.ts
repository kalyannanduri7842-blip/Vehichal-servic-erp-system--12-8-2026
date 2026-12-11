import { evaluateBrakeFluidMoisture } from '../../modules/workshop-scale/brake-fluid-moisture';

describe('evaluateBrakeFluidMoisture', () => {
  it('classifies NORMAL, WARNING (>= 2.5), and CRITICAL (>= 4.0) %', () => {
    expect(evaluateBrakeFluidMoisture(1.5).severity).toBe('NORMAL');
    expect(evaluateBrakeFluidMoisture(3.25).severity).toBe('WARNING');
    const crit = evaluateBrakeFluidMoisture(4.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateBrakeFluidMoisture(-1)).toThrow('moisturePct');
  });
});

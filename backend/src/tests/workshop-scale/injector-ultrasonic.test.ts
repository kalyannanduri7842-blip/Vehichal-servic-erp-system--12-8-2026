import { calculateInjectorUltrasonic } from '../../modules/workshop-scale/injector-ultrasonic';

describe('calculateInjectorUltrasonic', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateInjectorUltrasonic(0).netPayable).toBe(0);
    const billed = calculateInjectorUltrasonic(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(4500);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateInjectorUltrasonic(-5)).toThrow('injectors');
  });
});

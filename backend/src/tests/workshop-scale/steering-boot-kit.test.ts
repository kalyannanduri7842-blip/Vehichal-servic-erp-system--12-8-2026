import { calculateSteeringBootKit } from '../../modules/workshop-scale/steering-boot-kit';

describe('calculateSteeringBootKit', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateSteeringBootKit(0).netPayable).toBe(0);
    const billed = calculateSteeringBootKit(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(2400);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateSteeringBootKit(-5)).toThrow('boots');
  });
});

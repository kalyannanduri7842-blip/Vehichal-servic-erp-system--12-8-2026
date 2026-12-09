import { computeSubletCustomerCharge } from '../../modules/workshop-suite/sublet-markup-cap';

describe('computeSubletCustomerCharge', () => {
  it('clamps sublet markup ceiling at 20%', () => {
    expect(computeSubletCustomerCharge(5000, 35)).toBe(6000);
    expect(computeSubletCustomerCharge(5000, 12)).toBe(5600);
  });
});

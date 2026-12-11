import { allocateFleetRebateAccrual } from '../../modules/workshop-scale/fleet-rebate-accrual';

describe('allocateFleetRebateAccrual', () => {
  it('allocates 8%/4% and residual cleanly with penny-exact sum', () => {
    expect(allocateFleetRebateAccrual(1000)).toEqual({
      annualRebatePoolInr: 80.0,
      advisorSpiffInr: 40.0,
      netAccountRevInr: 880.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateFleetRebateAccrual(-1)).toThrow('grossAmount');
  });
});

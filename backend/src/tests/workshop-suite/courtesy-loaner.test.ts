import { isCourtesyLoanerApproved } from '../../modules/workshop-suite/courtesy-loaner';

describe('isCourtesyLoanerApproved', () => {
  it('approves courtesy car only for >=24h warranty jobs with available fleet', () => {
    expect(isCourtesyLoanerApproved(36, true, 2)).toBe(true);
    expect(isCourtesyLoanerApproved(8, true, 2)).toBe(false);
  });
});

import { verifyCustomerValuablesTag } from '../../modules/workshop-scale/customer-valuables-tag';

describe('verifyCustomerValuablesTag', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyCustomerValuablesTag({ valuablesLogged: false, walkaroundVideoSaved: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['VALUABLES_UNLOGGED']);

    expect(verifyCustomerValuablesTag({ valuablesLogged: true, walkaroundVideoSaved: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyCustomerValuablesTag({ valuablesLogged: false, walkaroundVideoSaved: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});

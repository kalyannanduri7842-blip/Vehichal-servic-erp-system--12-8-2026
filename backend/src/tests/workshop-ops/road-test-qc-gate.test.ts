import { checkQualityReleaseGate } from '../../modules/workshop-ops/road-test-qc-gate';

describe('checkQualityReleaseGate', () => {
  it('blocks release when OBD fault codes or torque signoff fail', () => {
    const res = checkQualityReleaseGate({
      activeObdFaultCodes: 1,
      roadTestSignedByLead: true,
      wheelLugTorqueVerified: false,
      washCompleted: true,
    });
    expect(res.passed).toBe(false);
    expect(res.blockers).toEqual(['ACTIVE_DTC_CODES', 'WHEEL_TORQUE_CHECK']);
  });
});

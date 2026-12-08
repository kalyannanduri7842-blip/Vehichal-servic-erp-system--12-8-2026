export interface QualityReleaseChecklist {
  activeObdFaultCodes: number;
  roadTestSignedByLead: boolean;
  wheelLugTorqueVerified: boolean;
  washCompleted: boolean;
}

/**
 * Blocks job-card release to READY_FOR_DELIVERY if safety DTC or road-test checks are incomplete.
 */
export function checkQualityReleaseGate(qc: QualityReleaseChecklist): { passed: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (qc.activeObdFaultCodes > 0) blockers.push('ACTIVE_DTC_CODES');
  if (!qc.roadTestSignedByLead) blockers.push('ROAD_TEST_SIGNOFF');
  if (!qc.wheelLugTorqueVerified) blockers.push('WHEEL_TORQUE_CHECK');
  if (!qc.washCompleted) blockers.push('FINAL_WASH');
  return { passed: blockers.length === 0, blockers };
}

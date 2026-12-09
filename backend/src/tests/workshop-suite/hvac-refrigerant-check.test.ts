import { evaluateAcRecovery } from '../../modules/workshop-suite/hvac-refrigerant-check';

describe('evaluateAcRecovery', () => {
  it('triggers UV leak check when refrigerant loss exceeds 40%', () => {
    expect(evaluateAcRecovery(500, 220)).toEqual({ gramsNeeded: 280, requireLeakTest: true });
    expect(evaluateAcRecovery(500, 420)).toEqual({ gramsNeeded: 80, requireLeakTest: false });
  });
});

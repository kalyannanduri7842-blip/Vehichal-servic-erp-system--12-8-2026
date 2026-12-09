import { classifyBrakeRotorService } from '../../modules/workshop-suite/brake-rotor-spec';

describe('classifyBrakeRotorService', () => {
  it('blocks resurfacing near or below OEM discard thickness', () => {
    expect(classifyBrakeRotorService(21.8, 22.0)).toBe('REPLACE_UNSAFE');
    expect(classifyBrakeRotorService(24.0, 22.0)).toBe('RESURFACE_OK');
  });
});

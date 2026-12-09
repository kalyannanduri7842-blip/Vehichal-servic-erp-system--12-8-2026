import { needsWheelAlignmentCorrection } from '../../modules/workshop-suite/alignment-tolerance';

describe('needsWheelAlignmentCorrection', () => {
  it('flags camber > 1.2 deg or total toe > 0.25 deg', () => {
    expect(needsWheelAlignmentCorrection(-0.5, 0.1)).toBe(false);
    expect(needsWheelAlignmentCorrection(-1.5, 0.1)).toBe(true);
  });
});

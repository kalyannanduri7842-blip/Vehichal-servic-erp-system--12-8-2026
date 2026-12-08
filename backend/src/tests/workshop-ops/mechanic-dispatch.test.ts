import { selectBestMechanic } from '../../modules/workshop-ops/mechanic-dispatch';

describe('selectBestMechanic', () => {
  it('assigns certified active technician with lightest queue', () => {
    const chosen = selectBestMechanic(
      [
        { mechanicId: 'M1', certifications: ['EV_HV'], activeJobCards: 3, shiftActive: true },
        { mechanicId: 'M2', certifications: ['GENERAL'], activeJobCards: 0, shiftActive: true },
        { mechanicId: 'M3', certifications: ['EV_HV', 'AC_HVAC'], activeJobCards: 1, shiftActive: true },
      ],
      'EV_HV'
    );
    expect(chosen?.mechanicId).toBe('M3');
  });
});

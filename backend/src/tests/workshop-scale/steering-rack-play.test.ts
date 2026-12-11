import { evaluateSteeringRackPlay } from '../../modules/workshop-scale/steering-rack-play';

describe('evaluateSteeringRackPlay', () => {
  it('classifies NORMAL, WARNING (>= 10), and CRITICAL (>= 18) deg', () => {
    expect(evaluateSteeringRackPlay(6.0).severity).toBe('NORMAL');
    expect(evaluateSteeringRackPlay(14.0).severity).toBe('WARNING');
    const crit = evaluateSteeringRackPlay(21.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSteeringRackPlay(-1)).toThrow('rackPlayDeg');
  });
});

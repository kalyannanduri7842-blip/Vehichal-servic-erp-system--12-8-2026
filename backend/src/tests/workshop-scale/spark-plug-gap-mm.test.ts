import { evaluateSparkPlugGapMm } from '../../modules/workshop-scale/spark-plug-gap-mm';

describe('evaluateSparkPlugGapMm', () => {
  it('classifies NORMAL, WARNING (>= 1.15), and CRITICAL (>= 1.35) mm', () => {
    expect(evaluateSparkPlugGapMm(0.69).severity).toBe('NORMAL');
    expect(evaluateSparkPlugGapMm(1.25).severity).toBe('WARNING');
    const crit = evaluateSparkPlugGapMm(1.62);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSparkPlugGapMm(-1)).toThrow('gapMm');
  });
});

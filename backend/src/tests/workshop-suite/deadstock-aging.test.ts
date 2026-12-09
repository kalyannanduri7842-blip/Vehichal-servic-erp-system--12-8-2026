import { classifySparesAging } from '../../modules/workshop-suite/deadstock-aging';

describe('classifySparesAging', () => {
  it('flags slow-moving and dead stock SKUs accurately', () => {
    expect(classifySparesAging(45)).toBe('ACTIVE');
    expect(classifySparesAging(120)).toBe('SLOW_90D');
    expect(classifySparesAging(210)).toBe('DEAD_STOCK_180D');
  });
});

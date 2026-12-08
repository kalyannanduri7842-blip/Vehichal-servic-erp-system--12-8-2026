import { evaluateSparesReorder } from '../../modules/workshop-ops/spares-reorder-trigger';

describe('evaluateSparesReorder', () => {
  it('triggers procurement PO quantity up to target par when below reorder point', () => {
    expect(evaluateSparesReorder(12, 3, 4, 5, 40)).toEqual({
      reorderPointUnits: 17,
      needsProcurement: true,
      suggestedOrderQty: 28,
    });
  });

  it('skips PO when stock exceeds reorder threshold', () => {
    expect(evaluateSparesReorder(25, 3, 4, 5, 40).needsProcurement).toBe(false);
  });
});

import { allocateBodyshopPaintSplit } from '../../modules/workshop-scale/bodyshop-paint-split';

describe('allocateBodyshopPaintSplit', () => {
  it('allocates 38%/17% and residual cleanly with penny-exact sum', () => {
    expect(allocateBodyshopPaintSplit(1000)).toEqual({
      paintMaterialInr: 380.0,
      boothEnergyInr: 170.0,
      painterLaborInr: 450.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateBodyshopPaintSplit(-1)).toThrow('grossAmount');
  });
});

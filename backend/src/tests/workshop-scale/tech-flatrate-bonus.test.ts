import { allocateTechFlatrateBonus } from '../../modules/workshop-scale/tech-flatrate-bonus';

describe('allocateTechFlatrateBonus', () => {
  it('allocates 35%/10% and residual cleanly with penny-exact sum', () => {
    expect(allocateTechFlatrateBonus(1000)).toEqual({
      technicianPayInr: 350.0,
      shopConsumablesInr: 100.0,
      bayOverheadInr: 550.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateTechFlatrateBonus(-1)).toThrow('grossAmount');
  });
});

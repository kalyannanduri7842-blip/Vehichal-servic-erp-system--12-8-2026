import { quoteBodyShopRepaint } from '../../modules/workshop-suite/bodyshop-paint-quote';

describe('quoteBodyShopRepaint', () => {
  it('applies metallic finish uplift and 10% multi-panel discount', () => {
    expect(quoteBodyShopRepaint(4, true, 4000)).toBe(16560);
    expect(quoteBodyShopRepaint(1, false, 4000)).toBe(4000);
  });
});

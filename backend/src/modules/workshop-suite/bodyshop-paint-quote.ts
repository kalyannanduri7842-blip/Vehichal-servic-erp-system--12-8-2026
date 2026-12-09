/**
 * Computes collision repaint quote applying 15% metallic uplift and 10% bundle discount on >=3 panels.
 */
export function quoteBodyShopRepaint(panelCount: number, isMetallicFinish: boolean, basePanelRate = 4500): number {
  if (!Number.isInteger(panelCount) || panelCount <= 0) throw new Error('panelCount must be positive integer');
  const finishMult = isMetallicFinish ? 1.15 : 1.0;
  const bundleMult = panelCount >= 3 ? 0.9 : 1.0;
  return Math.round(panelCount * basePanelRate * finishMult * bundleMult);
}

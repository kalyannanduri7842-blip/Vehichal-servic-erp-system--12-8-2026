/**
 * Computes workshop Net Promoter Score (-100 to +100) from 0-10 survey scores.
 */
export function computeAdvisorNps(ratings: number[]): number {
  if (ratings.length === 0) throw new Error('At least one rating required');
  let promoters = 0;
  let detractors = 0;
  for (const r of ratings) {
    if (r < 0 || r > 10) throw new Error('Ratings must be in [0, 10]');
    if (r >= 9) promoters += 1;
    else if (r <= 6) detractors += 1;
  }
  return Math.round(((promoters - detractors) / ratings.length) * 100);
}

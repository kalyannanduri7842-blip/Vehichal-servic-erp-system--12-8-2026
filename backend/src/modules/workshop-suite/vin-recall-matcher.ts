export interface RecallCampaign {
  campaignId: string;
  modelCode: string;
  minYear: number;
  maxYear: number;
  severity: 'SAFETY_CRITICAL' | 'SERVICE_BULLETIN';
}

/**
 * Matches a checked-in vehicle against active OEM safety recall campaigns.
 */
export function findApplicableRecalls(modelCode: string, modelYear: number, campaigns: RecallCampaign[]): RecallCampaign[] {
  return campaigns.filter(
    (c) => c.modelCode === modelCode && modelYear >= c.minYear && modelYear <= c.maxYear
  );
}

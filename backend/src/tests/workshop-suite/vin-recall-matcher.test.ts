import { findApplicableRecalls } from '../../modules/workshop-suite/vin-recall-matcher';

describe('findApplicableRecalls', () => {
  it('identifies active recall campaigns by model code and manufacturing year window', () => {
    const matches = findApplicableRecalls('HARRIER-XZ', 2024, [
      { campaignId: 'RC-24-01', modelCode: 'HARRIER-XZ', minYear: 2023, maxYear: 2025, severity: 'SAFETY_CRITICAL' },
      { campaignId: 'RC-21-09', modelCode: 'HARRIER-XZ', minYear: 2019, maxYear: 2021, severity: 'SERVICE_BULLETIN' },
    ]);
    expect(matches.map((m) => m.campaignId)).toEqual(['RC-24-01']);
  });
});

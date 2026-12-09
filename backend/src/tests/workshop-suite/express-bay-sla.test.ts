import { qualifiesForExpressBay } from '../../modules/workshop-suite/express-bay-sla';

describe('qualifiesForExpressBay', () => {
  it('grants express SLA only for quick preventive tasks when twin techs are ready', () => {
    expect(qualifiesForExpressBay(['OIL_CHANGE', 'OIL_FILTER'], true)).toBe(true);
    expect(qualifiesForExpressBay(['OIL_CHANGE', 'CLUTCH_OVERHAUL'], true)).toBe(false);
  });
});

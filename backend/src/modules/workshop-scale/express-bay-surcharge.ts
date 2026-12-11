export interface ExpressBaySurchargeBill {
  bookings: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills optional expedited express bay reservation fee.
 */
export function calculateExpressBaySurcharge(units: number, customRate = 350): ExpressBaySurchargeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('bookings and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    bookings: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}

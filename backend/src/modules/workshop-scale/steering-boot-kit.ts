export interface SteeringBootKitBill {
  boots: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills steering boot kit replacement past 0 covered consumables.
 */
export function calculateSteeringBootKit(units: number, customRate = 950): SteeringBootKitBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('boots and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(2400, grossCharge);
  return {
    boots: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}

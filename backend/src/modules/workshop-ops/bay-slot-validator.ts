export interface BayAvailabilityResult {
  slotAvailable: boolean;
  remainingBays: number;
  suggestedAction: 'CONFIRM' | 'WAITLIST_OR_RESCHEDULE';
}

/**
 * Checks whether active workshop service bays can absorb another appointment without exceeding stall count.
 */
export function checkServiceBayCapacity(totalBays: number, bookedInSlot: number, reservedWalkinBays = 1): BayAvailabilityResult {
  if (totalBays <= 0 || bookedInSlot < 0 || reservedWalkinBays < 0) {
    throw new Error('Invalid service bay counts');
  }
  const bookableCap = Math.max(0, totalBays - reservedWalkinBays);
  const remainingBays = Math.max(0, bookableCap - bookedInSlot);
  const slotAvailable = remainingBays > 0;
  return {
    slotAvailable,
    remainingBays,
    suggestedAction: slotAvailable ? 'CONFIRM' : 'WAITLIST_OR_RESCHEDULE',
  };
}

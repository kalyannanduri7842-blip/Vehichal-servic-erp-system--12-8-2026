export interface MechanicProfile {
  mechanicId: string;
  certifications: string[];
  activeJobCards: number;
  shiftActive: boolean;
}

/**
 * Picks the least-loaded active technician holding the required specialization certificate.
 */
export function selectBestMechanic(mechanics: MechanicProfile[], requiredSkill: string): MechanicProfile | null {
  const candidates = mechanics
    .filter((m) => m.shiftActive && m.certifications.includes(requiredSkill))
    .sort((a, b) => a.activeJobCards - b.activeJobCards);
  return candidates.length > 0 ? candidates[0] : null;
}

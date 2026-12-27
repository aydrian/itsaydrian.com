import type { UgcClip } from './ugc-portfolio';

// ===== TECH UGC PAGE (/ugc/tech/) =====

// Software clips for the tech page. When this is empty, the page shows the
// sample storyboard plus on-camera clips from UGC_CLIPS (TECH_FALLBACK_CLIPS).
// Add a row here (same fields as UGC_CLIPS) and the tech clips show first.
export const TECH_CLIPS: UgcClip[] = [];

// On-camera clips borrowed from the main portfolio, by slug.
export const TECH_FALLBACK_CLIPS = ['travel-problems', 'oddfresh-haul', 'graniph-collab'];

// Limited offer shown under the hero. It hides itself after `bookBy` ends.
// Set to null to remove it. Dates are YYYY-MM-DD.
export const TECH_OFFER: { spots: number; bookBy: string; deliverBy: string } | null = {
  spots: 6,
  bookBy: '2027-01-13',
  deliverBy: '2027-01-29',
};

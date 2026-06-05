/**
 * Centralized, reusable WebP image mappings for The Azure Sands Resort & Spa.
 * Optimizes performance by serving WebP format (fm=webp), compression (q=65),
 * and exact responsive dimensions from Unsplash CDN. Consolidates duplicate assets.
 */
export const IMAGES = {
  // Beach scenery (Hero, Offers family, Gallery beach, Map backdrop)
  beachScenery: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=65&fm=webp',
  
  // Sunset hammock (About sunset, Offers honeymoon, Gallery dinner)
  sunsetHammock: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=65&fm=webp',
  
  // Ocean pool (About pool, Rooms oceanfront villa, Gallery resort)
  oceanPoolVilla: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=65&fm=webp',
  
  // Garden cottage (Rooms garden cottage, Gallery villas)
  gardenCottage: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=65&fm=webp',
  
  // Jacuzzi suite (Rooms jacuzzi suite, Gallery jacuzzi)
  jacuzziSuite: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=65&fm=webp',
  
  // Scuba adventure (Offers scuba, Gallery diving)
  scubaAdventure: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=65&fm=webp',
  
  // Wellness retreat (Offers wellness package)
  wellnessRetreat: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=65&fm=webp',

  // Room details high-resolution gallery items
  villaDetail1: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=65&fm=webp',
  villaDetail2: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=65&fm=webp',
  villaDetail3: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=65&fm=webp',
};
export default IMAGES;

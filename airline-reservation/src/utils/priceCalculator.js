/**
 * Fare discount percentages by type
 */
export const FARE_TYPES = {
  Regular: 0,
  Student: 10,
  'Senior Citizen': 15,
  'Armed Forces': 20,
  'Doctor & Nurses': 12,
};

/**
 * Calculate discounted price based on fare type
 * @param {number} basePrice
 * @param {string} fareType
 * @returns {{ originalPrice: number, discountedPrice: number, discountPercent: number }}
 */
export function calculatePrice(basePrice, fareType = 'Regular') {
  const discountPercent = FARE_TYPES[fareType] ?? 0;
  const discountedPrice = Math.round(basePrice * (1 - discountPercent / 100));
  return { originalPrice: basePrice, discountedPrice, discountPercent };
}

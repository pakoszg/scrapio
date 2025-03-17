/**
 * Calculates a value score based on product score and price
 * Higher values indicate better value for money
 * Formula: (score * 10) / price * 100
 * This normalizes to a 0-10 scale where higher is better value
 */
export const calculateValueScore = (score: number, price: number): number => {
  // Avoid division by zero
  if (price <= 0) return 0;

  // Calculate value score - normalized to approximate 0-10 scale
  const value = ((score * 10) / price) * 100;

  // Round to 1 decimal place
  return Math.round(value * 10) / 10;
};

/**
 * Returns a class string for value score background colors
 */
export const getValueScoreColorClass = (value: number): string => {
  if (value >= 7)
    return 'bg-gradient-to-br from-green-500 to-green-700 text-white';
  if (value >= 5)
    return 'bg-gradient-to-br from-blue-500 to-blue-700 text-white';
  if (value >= 3)
    return 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white';
  return 'bg-gradient-to-br from-red-500 to-red-700 text-white';
};

/**
 * Returns a label for value score
 */
export const getValueLabel = (value: number): string => {
  if (value >= 7) return 'Excellent Value';
  if (value >= 5) return 'Good Value';
  if (value >= 3) return 'Fair Value';
  return 'Poor Value';
};

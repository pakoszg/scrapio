/**
 * Formats a price value without a currency symbol
 * @param price - The price value to format
 * @param locale - The locale to use for formatting (default: 'en-US')
 * @returns Formatted price string without currency symbol
 */
export const formatPrice = (amount: number): string => {
  return Intl.NumberFormat('hu-HU', {
    style: 'currency',
    currency: 'HUF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

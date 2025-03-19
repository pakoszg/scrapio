export const beautifyProductType = (productType: string) => {
  return productType
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

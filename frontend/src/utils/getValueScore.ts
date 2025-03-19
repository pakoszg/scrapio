import { Product } from '@/data/dummyData';
import Decimal from 'decimal.js';

export const getValueScore = (product: Product) => {
  return new Decimal(product?.product_score || 0)
    .div(product.price)
    .mul(100)
    .toDecimalPlaces(2)
    .toNumber();
};

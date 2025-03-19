import { Product } from '@/data/dummyData';
import Decimal from 'decimal.js';

export const getValueScore = (product: Product) => {
  return new Decimal(product.specs.product_score)
    .div(product.price)
    .mul(100)
    .toDecimalPlaces(2)
    .toNumber();
};

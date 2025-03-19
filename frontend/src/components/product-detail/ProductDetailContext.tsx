import React, { createContext, useContext } from 'react';
import { dummyProducts } from '../../data/dummyData';
import {
  getValueScoreColorClass,
  getValueLabel,
} from '../../utils/productUtils';
import { ProductDetailContextProps } from './types';
import { getValueScore } from '@/utils/getValueScore';

// Create the context
const ProductDetailContext = createContext<
  ProductDetailContextProps | undefined
>(undefined);

// Provider props
interface ProductDetailProviderProps {
  children: React.ReactNode;
  productId: string;
}

export const ProductDetailProvider: React.FC<ProductDetailProviderProps> = ({
  children,
  productId,
}) => {
  // Find the product
  const product = dummyProducts.find((p) => p.id === productId);

  // Calculate paths and derived values
  const categoryPath = product
    ? product.product_type === 'macbook_pro'
      ? '/macbook-pro'
      : '/macbook-air'
    : '/';

  if (!product) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <h1 className='text-2xl font-bold'>Error! Product not found.</h1>
      </div>
    );
  }

  // Get value score directly from product specs
  const valueScore = getValueScore(product);
  const valueColorClass = getValueScoreColorClass(valueScore);
  const valueLabel = getValueLabel(valueScore);

  const value = {
    product,
    categoryPath,
    valueScore,
    valueColorClass,
    valueLabel,
  };

  return (
    <ProductDetailContext.Provider value={value}>
      {children}
    </ProductDetailContext.Provider>
  );
};

// Hook to use the context
export const useProductDetail = (): ProductDetailContextProps => {
  const context = useContext(ProductDetailContext);
  if (context === undefined) {
    throw new Error(
      'useProductDetail must be used within a ProductDetailProvider'
    );
  }
  return context;
};

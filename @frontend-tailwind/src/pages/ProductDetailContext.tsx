import React, { createContext, useContext, useState } from 'react';
import { dummyProducts } from '../data/dummyData';
import {
  calculateValueScore,
  getValueScoreColorClass,
  getValueLabel,
} from '../utils/productUtils';

// Define the state interface
interface ProductDetailState {
  addedToWishlist: boolean;
}

// Context props interface
interface ProductDetailContextProps {
  // Product data
  product: (typeof dummyProducts)[0] | undefined;
  categoryPath: string;
  valueScore: number;
  valueColorClass: string;
  valueLabel: string;

  // State
  state: ProductDetailState;

  // Actions
  toggleWishlist: () => void;
}

// Create the context
const ProductDetailContext = createContext<
  ProductDetailContextProps | undefined
>(undefined);

// Provider props
interface ProductDetailProviderProps {
  children: React.ReactNode;
  productId: number;
}

export const ProductDetailProvider: React.FC<ProductDetailProviderProps> = ({
  children,
  productId,
}) => {
  // Find the product
  const product = dummyProducts.find((p) => p.id === productId);

  // Calculate paths and derived values
  const categoryPath = product
    ? product.category === 'MacBook Pro'
      ? '/macbook-pro'
      : '/macbook-air'
    : '/';

  // Calculate value score
  const valueScore = product
    ? calculateValueScore(product.score, product.price)
    : 0;
  const valueColorClass = getValueScoreColorClass(valueScore);
  const valueLabel = getValueLabel(valueScore);

  // Use a single state object
  const [state, setState] = useState<ProductDetailState>({
    addedToWishlist: false,
  });

  // Action to toggle wishlist
  const toggleWishlist = () => {
    setState((prev) => ({
      ...prev,
      addedToWishlist: !prev.addedToWishlist,
    }));
  };

  const value = {
    product,
    categoryPath,
    valueScore,
    valueColorClass,
    valueLabel,
    state,
    toggleWishlist,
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

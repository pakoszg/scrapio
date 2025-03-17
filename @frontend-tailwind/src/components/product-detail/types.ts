import { ReactNode } from 'react';
import { dummyProducts } from '../../data/dummyData';

export interface ProductDetailPageProps {
  productId: number;
}

export interface ProductNotFoundProps {
  message?: string;
}

export interface BackNavigationProps {
  category?: string;
  categoryPath: string;
}

export interface ProductImageProps {
  image_url?: string;
  title?: string;
}

export interface ProductHeaderProps {
  title: string;
  status: string;
  price: number;
}

export interface ScoreSectionProps {
  qualityScore: number;
  valueScore: number;
  valueLabel: string;
  valueColorClass: string;
}

export interface ActionButtonsProps {
  addedToWishlist: boolean;
  toggleWishlist: () => void;
  website_url: string;
}

export interface SpecificationsListProps {
  specs: (typeof dummyProducts)[0]['specs'];
  condition: string;
}

export interface ScoringSystemProps {
  children?: ReactNode;
}

// For context
export interface ProductDetailState {
  addedToWishlist: boolean;
}

export interface ProductDetailContextProps {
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

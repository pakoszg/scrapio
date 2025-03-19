import { Product } from '../../data/dummyData';

export interface ProductListPageProps {
  title: string;
  description: string;
  product_type?: 'macbook_pro' | 'macbook_air';
  searchPlaceholder?: string;
}

export interface ProductCardProps {
  product: Product;
  product_type?: string;
}

export interface FilterPanelProps {
  product_type?: string;
  showFilters: boolean;
  activeFilterCount: number;
  categoryFilter: string;
  processorFilter: string;
  ramFilter: string;
  storageFilter: string;
  screenSizeFilter: string;
  statusFilter: string;
  scoreFilter: string;
  valueFilter: string;
  itemsPerPage: number;
  processors: string[];
  ramOptions: string[];
  storageOptions: string[];
  screenSizes: string[];
  setCategoryFilter: (value: string) => void;
  setProcessorFilter: (value: string) => void;
  setRamFilter: (value: string) => void;
  setStorageFilter: (value: string) => void;
  setScreenSizeFilter: (value: string) => void;
  setStatusFilter: (value: string) => void;
  setScoreFilter: (value: string) => void;
  setValueFilter: (value: string) => void;
  setItemsPerPage: (value: number) => void;
  clearFilters: () => void;
}

export interface SearchBarProps {
  searchPlaceholder: string;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isSearchFocused: boolean;
  setIsSearchFocused: (value: boolean) => void;
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
  activeFilterCount: number;
}

export interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  indexOfFirstItem: number;
  indexOfLastItem: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  activeFilterCount: number;
  clearFilters: () => void;
}

export interface EmptyStateProps {
  product_type?: string;
  clearFilters: () => void;
}

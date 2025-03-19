import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { dummyProducts, Product } from '../../data/dummyData';
import { getValueScore } from '@/utils/getValueScore';
import { useGetList } from '@/api/getList';

interface ProductListContextProps {
  // General
  title: string;
  description: string;
  product_type?: 'macbook_pro' | 'macbook_air';
  searchPlaceholder: string;

  // Search state
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isSearchFocused: boolean;
  setIsSearchFocused: (value: boolean) => void;

  // Filter state
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
  categoryFilter: string;
  setCategoryFilter: (value: string) => void;
  processorFilter: string;
  setProcessorFilter: (value: string) => void;
  ramFilter: string;
  setRamFilter: (value: string) => void;
  storageFilter: string;
  setStorageFilter: (value: string) => void;
  screenSizeFilter: string;
  setScreenSizeFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  scoreFilter: string;
  setScoreFilter: (value: string) => void;
  valueFilter: string;
  setValueFilter: (value: string) => void;
  activeFilterCount: number;
  clearFilters: () => void;

  // Filter options
  processors: string[];
  ramOptions: string[];
  storageOptions: string[];
  screenSizes: string[];

  // Pagination state
  currentPage: number;
  setCurrentPage: (value: number) => void;
  itemsPerPage: number;
  setItemsPerPage: (value: number) => void;
  totalPages: number;
  indexOfFirstItem: number;
  indexOfLastItem: number;
  handlePageChange: (page: number) => void;

  // Products
  filteredProducts: typeof dummyProducts;
  currentItems: typeof dummyProducts;
}

const ProductListContext = createContext<ProductListContextProps | undefined>(
  undefined
);

interface ProductListProviderProps {
  children: ReactNode;
  title: string;
  description: string;
  product_type?: 'macbook_pro' | 'macbook_air';
  searchPlaceholder?: string;
}

export const ProductListProvider: React.FC<ProductListProviderProps> = ({
  children,
  title,
  description,
  product_type,
  searchPlaceholder = 'Search products...',
}) => {
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Filter visibility
  const [showFilters, setShowFilters] = useState(false);

  // Filter state
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [processorFilter, setProcessorFilter] = useState('all');
  const [ramFilter, setRamFilter] = useState('all');
  const [storageFilter, setStorageFilter] = useState('all');
  const [screenSizeFilter, setScreenSizeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [valueFilter, setValueFilter] = useState('all');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filter options
  const [processors, setProcessors] = useState<string[]>([]);
  const [ramOptions, setRamOptions] = useState<string[]>([]);
  const [storageOptions, setStorageOptions] = useState<string[]>([]);
  const [screenSizes, setScreenSizes] = useState<string[]>([]);

  const [data, setData] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await useGetList();
      setData(data);
    };
    fetchData();
  }, []);
  // Filter products by product_type if specified
  const filteredByCategory = product_type
    ? data.filter((product) => product.product_type === product_type)
    : data;

  useEffect(() => {
    // Extract unique values for filters from the product_type-filtered products
    setProcessors([
      'all',
      ...new Set(
        filteredByCategory
          .map((product) => product.specs.processor)
          .filter((processor) => processor !== null)
      ),
    ]);
    setRamOptions([
      'all',
      ...new Set(
        filteredByCategory
          .map((product) => product.specs.ram)
          .filter((ram) => ram !== null)
      ),
    ]);
    setStorageOptions([
      'all',
      ...new Set(
        filteredByCategory
          .map((product) => product.specs.storage)
          .filter((storage) => storage !== null)
      ),
    ]);
    setScreenSizes([
      'all',
      ...new Set(
        filteredByCategory
          .map((product) => product.specs.screen_size)
          .filter((screenSize) => screenSize !== null)
      ),
    ]);
  }, [product_type]);

  // Count active filters
  const activeFilterCount = [
    categoryFilter !== 'all' && !product_type,
    processorFilter !== 'all',
    ramFilter !== 'all',
    storageFilter !== 'all',
    screenSizeFilter !== 'all',
    statusFilter !== 'all',
    scoreFilter !== 'all',
    valueFilter !== 'all',
  ].filter(Boolean).length;

  const filteredProducts = filteredByCategory.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'all' || product.product_type === categoryFilter;

    const matchesProcessor =
      processorFilter === 'all' || product.specs.processor === processorFilter;

    const matchesRam = ramFilter === 'all' || product.specs.ram === ramFilter;

    const matchesStorage =
      storageFilter === 'all' || product.specs.storage === storageFilter;

    const matchesScreenSize =
      screenSizeFilter === 'all' ||
      product.specs.screen_size === screenSizeFilter;

    const matchesStatus =
      statusFilter === 'all' || product.status === statusFilter;

    const matchesScore =
      scoreFilter === 'all' ||
      (product?.product_score || 0) >= Number(scoreFilter);

    const productValueScore = getValueScore(product);
    const matchesValue =
      valueFilter === 'all' || productValueScore >= Number(valueFilter);

    return (
      matchesSearch &&
      (product_type || matchesCategory) && // Only apply product_type filter if no product_type prop is provided
      matchesProcessor &&
      matchesRam &&
      matchesStorage &&
      matchesScreenSize &&
      matchesStatus &&
      matchesScore &&
      matchesValue
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    categoryFilter,
    processorFilter,
    ramFilter,
    storageFilter,
    screenSizeFilter,
    statusFilter,
    scoreFilter,
    valueFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm('');
    if (!product_type) setCategoryFilter('all');
    setProcessorFilter('all');
    setRamFilter('all');
    setStorageFilter('all');
    setScreenSizeFilter('all');
    setStatusFilter('all');
    setScoreFilter('all');
    setValueFilter('all');
  };

  // Pagination handler
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of product list
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const value = {
    // General
    title,
    description,
    product_type,
    searchPlaceholder,

    // Search state
    searchTerm,
    setSearchTerm,
    isSearchFocused,
    setIsSearchFocused,

    // Filter state
    showFilters,
    setShowFilters,
    categoryFilter,
    setCategoryFilter,
    processorFilter,
    setProcessorFilter,
    ramFilter,
    setRamFilter,
    storageFilter,
    setStorageFilter,
    screenSizeFilter,
    setScreenSizeFilter,
    statusFilter,
    setStatusFilter,
    scoreFilter,
    setScoreFilter,
    valueFilter,
    setValueFilter,
    activeFilterCount,
    clearFilters,

    // Filter options
    processors,
    ramOptions,
    storageOptions,
    screenSizes,

    // Pagination state
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPages,
    indexOfFirstItem,
    indexOfLastItem,
    handlePageChange,

    // Products
    filteredProducts,
    currentItems,
  };

  return (
    <ProductListContext.Provider value={value}>
      {children}
    </ProductListContext.Provider>
  );
};

export const useProductList = (): ProductListContextProps => {
  const context = useContext(ProductListContext);
  if (context === undefined) {
    throw new Error('useProductList must be used within a ProductListProvider');
  }
  return context;
};

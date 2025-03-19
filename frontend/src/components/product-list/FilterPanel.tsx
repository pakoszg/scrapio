import FilterSelect from '../ui/FilterSelect';
import Button from '../ui/Button';
import { classNames } from '../../utils/classNames';
import { useProductList } from './ProductListContext';

const FilterPanel = () => {
  const {
    product_type,
    showFilters,
    categoryFilter,
    processorFilter,
    ramFilter,
    storageFilter,
    screenSizeFilter,
    statusFilter,
    scoreFilter,
    valueFilter,
    itemsPerPage,
    processors,
    ramOptions,
    storageOptions,
    screenSizes,
    setCategoryFilter,
    setProcessorFilter,
    setRamFilter,
    setStorageFilter,
    setScreenSizeFilter,
    setStatusFilter,
    setScoreFilter,
    setValueFilter,
    setItemsPerPage,
    clearFilters,
  } = useProductList();

  return (
    <div
      id='filter-panel'
      className={classNames(
        'transition-all duration-300 overflow-hidden',
        showFilters
          ? 'max-h-[1000px] opacity-100 translate-y-0 mt-4'
          : 'max-h-0 opacity-0 -translate-y-4'
      )}
      aria-hidden={!showFilters}
    >
      <div className='rounded-lg border border-gray-300 dark:border-dark-700 bg-white dark:bg-dark-850/50 backdrop-blur-sm p-4 shadow-sm dark:shadow-none'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
          {/* Category filter - only show if no product_type is specified */}
          {!product_type && (
            <FilterSelect
              label='Category'
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'macbook_pro', label: 'macbook_pro' },
                { value: 'macbook_air', label: 'macbook_air' },
              ]}
            />
          )}

          {/* Processor filter */}
          <FilterSelect
            label='Processor'
            value={processorFilter}
            onChange={setProcessorFilter}
            options={processors.map((processor) => ({
              value: processor,
              label: processor === 'all' ? 'All Processors' : processor,
            }))}
          />

          {/* RAM filter */}
          <FilterSelect
            label='RAM'
            value={ramFilter}
            onChange={setRamFilter}
            options={ramOptions.map((ram) => ({
              value: ram,
              label: ram === 'all' ? 'All RAM' : ram,
            }))}
          />

          {/* Storage filter */}
          <FilterSelect
            label='Storage'
            value={storageFilter}
            onChange={setStorageFilter}
            options={storageOptions.map((storage) => ({
              value: storage,
              label: storage === 'all' ? 'All Storage' : storage,
            }))}
          />

          {/* Screen size filter */}
          <FilterSelect
            label='Screen Size'
            value={screenSizeFilter}
            onChange={setScreenSizeFilter}
            options={screenSizes.map((size) => ({
              value: size,
              label: size === 'all' ? 'All Screen Sizes' : size,
            }))}
          />

          {/* Status filter */}
          <FilterSelect
            label='Status'
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
          />

          {/* Quality score filter */}
          <FilterSelect
            label='Quality Rating (vs Latest Models)'
            value={scoreFilter}
            onChange={setScoreFilter}
            options={[
              { value: 'all', label: 'Any Quality' },
              { value: '9', label: '9+ (Excellent)' },
              { value: '8', label: '8+ (Very Good)' },
              { value: '7', label: '7+ (Good)' },
              { value: '6', label: '6+ (Average)' },
            ]}
          />

          {/* Value score filter */}
          <FilterSelect
            label='Minimum Value'
            value={valueFilter}
            onChange={setValueFilter}
            options={[
              { value: 'all', label: 'Any Value' },
              { value: '7', label: '7+ (Excellent Value)' },
              { value: '5', label: '5+ (Good Value)' },
              { value: '3', label: '3+ (Fair Value)' },
            ]}
          />

          {/* Items per page filter */}
          <FilterSelect
            label='Items per page'
            value={itemsPerPage.toString()}
            onChange={(value) => setItemsPerPage(Number(value))}
            options={[
              { value: '5', label: '5 items' },
              { value: '10', label: '10 items' },
              { value: '15', label: '15 items' },
              { value: '20', label: '20 items' },
            ]}
          />
        </div>

        {/* Clear filters button */}
        <div className='mt-4 flex justify-end'>
          <Button
            variant='secondary'
            size='sm'
            onClick={clearFilters}
            aria-label='Clear all filters'
            className='border border-gray-300 dark:border-transparent dark:shadow-none'
          >
            Clear All Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;

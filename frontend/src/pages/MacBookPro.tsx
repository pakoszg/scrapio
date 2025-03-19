import ProductListPage from '@/components/product-list/ProductListPage';

const MacBookPro = () => {
  return (
    <ProductListPage
      title='MacBook Pro'
      description='Pro-level performance for demanding workflows'
      product_type='macbook_pro'
      searchPlaceholder='Search MacBook Pro...'
    />
  );
};

export default MacBookPro;

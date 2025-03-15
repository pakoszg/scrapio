import ProductListPage from '@/components/product-list/ProductListPage';
const Dashboard = () => {
  return (
    <ProductListPage
      title='All MacBooks'
      description='Browse our selection of MacBook Pro and MacBook Air models'
      searchPlaceholder='Search MacBooks...'
    />
  );
};

export default Dashboard;

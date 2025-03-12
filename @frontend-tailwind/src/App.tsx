import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MacBookPro from './pages/MacBookPro';
import MacBookAir from './pages/MacBookAir';
import ProductDetail from './pages/ProductDetail';
import DashboardLayout from './layouts/DashboardLayout';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path='/' element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='macbook-pro' element={<MacBookPro />} />
          <Route path='macbook-air' element={<MacBookAir />} />
          <Route path='product/:id' element={<ProductDetail />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
